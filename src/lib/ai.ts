import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export interface ExtractedTask {
  title: string
  description: string
  assignee: string
  dueDate: string | null
  priority: 'low' | 'medium' | 'high' | 'urgent'
}

export async function extractActionItems(
  meetingText: string
): Promise<ExtractedTask[]> {
  const today = new Date().toISOString().split('T')[0]

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 2000,
    messages: [
      {
        role: 'user',
        content: `你是一个专业的会议纪要分析助手。请从以下会议纪要中提取所有 action items（待办任务）。

## 提取规则：
1. 只提取明确的待办事项，忽略讨论内容和背景信息
2. 每个任务必须有明确的标题（简洁、可执行的动词开头）
3. 如果纪要中提到了负责人，填写 assignee；否则填 "待分配"
4. 如果提到了截止日期，转换为 ISO 格式；如果说"本周"则按本周五算，"下周"按下周五算，今天是 ${today}
5. 根据上下文判断优先级：urgent（影响线上/客户/紧急）> high（本周必须完成）> medium（常规）> low（nice to have）

## 输出格式：
只返回 JSON 数组，不要任何其他文本。
[
  {
    "title": "动词开头的任务标题",
    "description": "补充说明（如有）",
    "assignee": "负责人姓名",
    "dueDate": "2025-01-15" 或 null,
    "priority": "high"
  }
]

## 会议纪要：
${meetingText}`,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') {
    throw new Error('Unexpected response type')
  }

  let jsonStr = content.text.trim()
  const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (jsonMatch) {
    jsonStr = jsonMatch[1].trim()
  }

  const tasks: ExtractedTask[] = JSON.parse(jsonStr)
  return tasks
}