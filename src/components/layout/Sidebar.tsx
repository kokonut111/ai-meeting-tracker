'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Kanban,
  BarChart3,
  Plus,
} from 'lucide-react'

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/meetings/new', icon: FileText, label: '新建会议' },
  { href: '/board', icon: Kanban, label: '任务看板' },
  { href: '/analytics', icon: BarChart3, label: '数据统计' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 border-r bg-gray-50/50 p-4 flex flex-col gap-1 h-screen sticky top-0">
      <div className="flex items-center gap-2 px-3 py-4 mb-4">
        <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center">
          <Kanban className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold text-lg">ActionTracker</span>
      </div>

      {navItems.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors
              ${isActive
                ? 'bg-black text-white font-medium'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        )
      })}
    </aside>
  )
}