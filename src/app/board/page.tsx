'use client'

import KanbanBoard from '@/components/board/KanbanBoard'

export default function BoardPage() {
  return (
    <div>
      <div className="px-6 pt-6">
        <h1 className="text-2xl font-bold">任务看板</h1>
        <p className="text-gray-500 mt-1">拖拽任务卡片来更新状态</p>
      </div>
      <KanbanBoard />
    </div>
  )
}