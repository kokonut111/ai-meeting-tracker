export interface Task {
    id: string
    title: string
    description: string | null
    assignee: string
    dueDate: string | null
    priority: 'low' | 'medium' | 'high' | 'urgent'
    status: 'todo' | 'in_progress' | 'done' | 'overdue'
    meetingId: string
    createdAt: string
    updatedAt: string
  }
  
  export interface Meeting {
    id: string
    title: string
    rawText: string
    source: string
    tasks: Task[]
    createdAt: string
    updatedAt: string
  }