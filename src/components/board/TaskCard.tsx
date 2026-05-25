'use client'

import { useDraggable } from '@dnd-kit/core'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { CalendarDays, User } from 'lucide-react'
import { format, isPast, isToday } from 'date-fns'
import type { Task } from '@/types'

const priorityConfig = {
  urgent: { label: '紧急', class: 'bg-red-500 text-white' },
  high: { label: '高', class: 'bg-orange-500 text-white' },
  medium: { label: '中', class: 'bg-yellow-500 text-white' },
  low: { label: '低', class: 'bg-slate-400 text-white' },
}

interface Props {
  task: Task
  isDragging?: boolean
}

export default function TaskCard({ task, isDragging }: Props) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  })

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined

  const isOverdue =
    task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'done'
  const isDueToday = task.dueDate && isToday(new Date(task.dueDate))

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`p-3 cursor-grab active:cursor-grabbing transition-shadow
        ${isDragging ? 'shadow-xl opacity-80 rotate-2' : 'hover:shadow-md'}
        ${isOverdue ? 'border-red-300 bg-red-50/50' : ''}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium leading-tight flex-1">
          {task.title}
        </p>
        <Badge className={`shrink-0 text-xs ${priorityConfig[task.priority].class}`}>
          {priorityConfig[task.priority].label}
        </Badge>
      </div>

      {task.description && (
        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <User className="h-3 w-3" />
          {task.assignee}
        </span>
        {task.dueDate && (
          <span
            className={`flex items-center gap-1
            ${isOverdue ? 'text-red-500 font-medium' : ''}
            ${isDueToday ? 'text-orange-500 font-medium' : ''}`}
          >
            <CalendarDays className="h-3 w-3" />
            {format(new Date(task.dueDate), 'MM/dd')}
          </span>
        )}
      </div>
    </Card>
  )
}