'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  ListTodo,
} from 'lucide-react'
import type { Task } from '@/types'

export default function Dashboard() {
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

  const total = tasks.length
  const done = tasks.filter((t) => t.status === 'done').length
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length
  const overdue = tasks.filter((t) => t.status === 'overdue').length
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0

  const stats = [
    { label: '总任务数', value: total, icon: ListTodo, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: '已完成', value: done, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: '进行中', value: inProgress, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: '已逾期', value: overdue, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
  ]

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-screen">
        <p className="text-gray-400">加载中...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500 mt-1">团队任务完成率 {completionRate}%</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg ${s.bg} flex items-center justify-center`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h3 className="text-sm font-medium mb-3">整体完成率</h3>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <p className="text-right text-sm text-gray-500 mt-1">{completionRate}%</p>
      </Card>
    </div>
  )
}