'use client'

import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Loader2, Upload, Sparkles } from 'lucide-react'

export default function MeetingInput() {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError('请输入会议纪要内容')
      return
    }
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, text }),
      })
      if (!res.ok) throw new Error('提取失败')
      const meeting = await res.json()
      setResult(meeting)
    } catch (err) {
      setError('AI 提取失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (event) => {
        setText(event.target?.result as string)
        if (!title) setTitle(file.name.replace(/\.[^.]+$/, ''))
      }
      reader.readAsText(file)
    },
    [title]
  )

  const priorityLabel: Record<string, string> = {
    urgent: '🔴 紧急',
    high: '🟠 高',
    medium: '🟡 中',
    low: '⚪ 低',
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Meeting Action Tracker</h1>
        <p className="text-gray-500 mt-1">粘贴会议纪要，AI 自动提取待办任务</p>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">
              会议标题（选填）
            </label>
            <Input
              placeholder="例如：Q3 产品规划周会"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">
              会议纪要内容
            </label>
            <Textarea
              placeholder="粘贴会议纪要文本..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={12}
              className="font-mono text-sm"
            />
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  AI 提取中...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  提取 Action Items
                </>
              )}
            </Button>

            <label className="cursor-pointer">
              <input
                type="file"
                accept=".txt,.md"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-gray-50 transition-colors">
                <Upload className="h-4 w-4" />
                上传文件
              </div>
            </label>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
      </Card>

      {result && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">
            提取到 {result.tasks.length} 个任务
          </h2>
          <div className="space-y-3">
            {result.tasks.map((task: any) => (
              <div
                key={task.id}
                className="flex items-start justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium">{task.title}</p>
                  {task.description && (
                    <p className="text-sm text-gray-500 mt-1">
                      {task.description}
                    </p>
                  )}
                  <div className="flex gap-4 mt-2 text-xs text-gray-500">
                    <span>👤 {task.assignee}</span>
                    {task.dueDate && (
                      <span>📅 {new Date(task.dueDate).toLocaleDateString('zh-CN')}</span>
                    )}
                  </div>
                </div>
                <span className="text-sm shrink-0 ml-3">
                  {priorityLabel[task.priority] || task.priority}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}