'use client'

import { useAuth } from '@/lib/auth/auth-context'
import { LanguageProvider, useLanguage } from '@/lib/i18n/LanguageContext'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

// We need an inner component to use the context
function StudentLayoutInner({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'STUDENT')) {
      router.push('/')
    }
  }, [user, isLoading, router])

  if (isLoading || !user) return <div className="p-8 flex items-center justify-center min-h-screen text-orange-500">{t('Loading Student Portal...')}</div>

  const navItems = [
    { name: 'My Path', path: '/student' },
    { name: 'Tutor', path: '/student/tutor' },
    { name: 'Assessments', path: '/student/assessments' },
  ]

  return (
    <div className="min-h-screen flex flex-col w-full bg-zinc-50 dark:bg-zinc-950">
      {/* Top Navbar */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-border bg-white dark:bg-zinc-900 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => router.push('/student')}>
          <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-xl shadow-inner">
            🎓
          </div>
          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 hidden sm:inline-block">
            ShikshaAI
          </span>
        </div>
        
        <div className="flex items-center space-x-2 md:space-x-6">
          <nav className="hidden md:flex items-center space-x-1 mr-4">
            {navItems.map(item => {
              const isActive = item.path === '/student' 
                ? pathname === '/student' || pathname.startsWith('/student/curriculum') || pathname.startsWith('/student/lesson')
                : pathname.startsWith(item.path)
                
              return (
                <Link 
                  key={item.path}
                  href={item.path} 
                  className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                    isActive
                      ? 'bg-orange-500/10 text-orange-600'
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
                  }`}
                >
                  {t(item.name)}
                </Link>
              )
            })}
          </nav>
          
          <div className="flex items-center space-x-4 border-l border-border pl-4 md:pl-6">
            {/* Language Toggle */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full p-1">
              <button 
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'en' ? 'bg-white dark:bg-zinc-700 shadow-sm text-orange-600' : 'text-zinc-500 hover:text-zinc-700'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('gu')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'gu' ? 'bg-white dark:bg-zinc-700 shadow-sm text-orange-600' : 'text-zinc-500 hover:text-zinc-700'}`}
              >
                ગુજરાતી
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">{user.name}</p>
                <p className="text-xs text-zinc-500">Class 7</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold shadow-md cursor-pointer hover:opacity-90 transition-opacity">
                {user.name.charAt(0)}
              </div>
            </div>
            <button 
              onClick={() => { logout(); router.push('/'); }}
              className="p-2 text-zinc-400 hover:text-destructive hover:bg-destructive/10 rounded-full transition-all"
              title="Sign out"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  )
}

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <LanguageProvider>
      <StudentLayoutInner>{children}</StudentLayoutInner>
    </LanguageProvider>
  )
}
