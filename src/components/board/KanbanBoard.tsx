'use client'

import { useEffect, useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { useTaskStore } from '@/store/taskStore'
import KanbanColumn from './KanbanColumn'
import TaskCard from './TaskCard'
import type { Task } from '@/types'

const COLUMNS = [
  { id: 'todo', title: '待办', color: 'bg-slate-100', accent: 'border-slate-300' },
  { id: 'in_progress', title: '进行中', color: 'bg-blue-50', accent: 'border-blue-300' },
  { id: 'done', title: '已完成', color: 'bg-green-50', accent: 'border-green-300' },
  { id: 'overdue', title: '已逾期', color: 'bg-red-50', accent: 'border-red-300' },
] as const

export default function KanbanBoard() {
  const { tasks, setTasks, updateTaskStatus } = useTaskStore()
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  useEffect(() => {
    fetch('/api/tasks')
      .then((r) => r.json())
      .then((data) => setTasks(data))
  }, [setTasks])

  const handleDragStart = (event: any) => {
    const task = tasks.find((t) => t.id === event.active.id)
    setActiveTask(task || null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null)
    const { active, over } = event
    if (!over) return

    const taskId = active.id as string
    const newStatus = over.id as Task['status']
    const task = tasks.find((t) => t.id === taskId)

    if (task && task.status !== newStatus) {
      updateTaskStatus(taskId, newStatus)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-4 gap-4 h-[calc(100vh-8rem)] p-6">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            title={col.title}
            color={col.color}
            accent={col.accent}
            tasks={tasks.filter((t) => t.status === col.id)}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
      </DragOverlay>
    </DndContext>
  )
}