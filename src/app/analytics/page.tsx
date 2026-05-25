'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import type { Task } from '@/types'

export default function AnalyticsPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/tasks')
      .then((r) => r.json())
      .then((data) => {
        setTasks(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div className="p-6 text-gray-400">加载中...</div>
  }

  const byAssignee: Record<string, { total: number; done: number }> = {}
  for (const t of tasks) {
    if (!byAssignee[t.assignee]) {
      byAssignee[t.assignee] = { total: 0, done: 0 }
    }
    byAssignee[t.assignee].total++
    if (t.status === 'done') byAssignee[t.assignee].done++
  }

  const byPriority = {
    urgent: tasks.filter((t) => t.priority === 'urgent').length,
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  }

  const priorityLabel: Record<string, string> = {
    urgent: '🔴 紧急', high: '🟠 高', medium: '🟡 中', low: '⚪ 低',
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">数据统计</h1>
        <p className="text-gray-500 mt-1">任务完成情况总览</p>
      </div>
      <Card className="p-5">
        <h3 className="font-semibold mb-4">按负责人统计</h3>
        <div className="space-y-3">
          {Object.entries(byAssignee).map(([name, { total, done }]) => {
            const rate = Math.round((done / total) * 100)
            return (
              <div key={name} className="flex items-center gap-4">
                <span className="w-20 text-sm font-medium truncate">{name}</span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${rate}%` }} />
                </div>
                <span className="text-sm text-gray-500 w-24 text-right">{done}/{total} ({rate}%)</span>
              </div>
            )
          })}
        </div>
      </Card>
      <Card className="p-5">
        <h3 className="font-semibold mb-4">按优先级分布</h3>
        <div className="grid grid-cols-4 gap-4">
          {Object.entries(byPriority).map(([key, count]) => (
            <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-sm text-gray-500 mt-1">{priorityLabel[key]}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}