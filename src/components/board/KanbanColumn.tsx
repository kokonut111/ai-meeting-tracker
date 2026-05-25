'use client'

import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'
import type { Task } from '@/types'

interface Props {
  id: string
  title: string
  color: string
  accent: string
  tasks: Task[]
}

export default function KanbanColumn({ id, title, color, accent, tasks }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl ${color} border-t-4 ${accent} p-3 flex flex-col
        ${isOver ? 'ring-2 ring-blue-400 ring-offset-2' : ''}`}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-sm">{title}</h3>
        <span className="text-xs text-muted-foreground bg-white rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}