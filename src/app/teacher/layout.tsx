'use client'

import { useAuth } from '@/lib/auth/auth-context'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'TEACHER')) {
      router.push('/')
    }
  }, [user, isLoading, router])

  if (isLoading || !user) return <div className="p-8 flex items-center justify-center min-h-screen text-primary">Loading Teacher Portal...</div>

  const navItems = [
    { name: 'Dashboard', path: '/teacher', icon: '📊' },
    { name: 'Students', path: '/teacher/students', icon: '👩‍🎓' },
    { name: 'Lesson Plans', path: '/teacher/lesson-plans', icon: '📝' },
  ]

  return (
    <div className="min-h-screen flex w-full bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-white dark:bg-zinc-900 hidden md:flex flex-col shadow-sm">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link href="/teacher" className="text-xl font-bold text-primary hover:opacity-80 transition-opacity">
            ShikshaAI
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => {
            const isActive = pathname === item.path
            return (
              <Link 
                key={item.path}
                href={item.path} 
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-border bg-zinc-50 dark:bg-zinc-900/50">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg shadow-inner">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-zinc-900 dark:text-zinc-100">{user.name}</p>
              <p className="text-xs text-zinc-500 truncate">Teacher</p>
            </div>
          </div>
          <button 
            onClick={() => { logout(); router.push('/'); }}
            className="w-full py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors border border-transparent hover:border-destructive/20"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 flex-shrink-0 flex items-center px-8 border-b border-border bg-white/50 backdrop-blur-md dark:bg-zinc-900/50 sticky top-0 z-10 shadow-sm">
          <h1 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">Teacher Portal</h1>
        </header>
        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
