import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  // 自动检测逾期任务
  await prisma.task.updateMany({
    where: {
      status: { in: ['todo', 'in_progress'] },
      dueDate: { lt: new Date() },
    },
    data: { status: 'overdue' },
  })

  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(tasks)
}