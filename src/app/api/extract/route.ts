import { NextRequest, NextResponse } from 'next/server'
import { extractActionItems } from '@/lib/ai'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const { title, text } = await req.json()

    if (!text || text.trim().length < 10) {
      return NextResponse.json(
        { error: '会议纪要内容太短' },
        { status: 400 }
      )
    }

    const extractedTasks = await extractActionItems(text)

    const meeting = await prisma.meeting.create({
      data: {
        title: title || `会议 ${new Date().toLocaleDateString('zh-CN')}`,
        rawText: text,
        tasks: {
          create: extractedTasks.map((task) => ({
            title: task.title,
            description: task.description || '',
            assignee: task.assignee,
            dueDate: task.dueDate ? new Date(task.dueDate) : null,
            priority: task.priority,
            status: 'todo',
          })),
        },
      },
      include: { tasks: true },
    })

    return NextResponse.json(meeting)
  } catch (error) {
    console.error('Extract error:', error)
    return NextResponse.json(
      { error: '提取失败，请重试' },
      { status: 500 }
    )
  }
}