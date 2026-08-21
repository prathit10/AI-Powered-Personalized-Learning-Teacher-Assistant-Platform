'use client'

import { useAuth } from '@/lib/auth/auth-context'
import { useRouter } from 'next/navigation'

export default function Home() {
  const { loginAs, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) {
    return <div className="flex h-screen w-full items-center justify-center bg-background text-primary">Loading...</div>
  }

  const handleLogin = (role: 'TEACHER' | 'STUDENT') => {
    loginAs(role)
    if (role === 'TEACHER') {
      router.push('/teacher')
    } else {
      router.push('/student')
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-indigo-950 p-4">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-purple-500/20 blur-[120px]" />
      </div>

      <main className="z-10 flex flex-col items-center w-full max-w-4xl space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium tracking-wide">
            IBM Hackathon 2026 • Challenge 20
          </div>
          <h1 className="text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 md:text-7xl">
            Welcome to <span className="text-gradient">ShikshaAI</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
            The AI-powered Personalized Learning & Teacher Assistant Platform bridging the education gap with intelligent workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          {/* Teacher Card */}
          <div className="glass-card p-8 flex flex-col items-center text-center space-y-6 transition-transform hover:scale-[1.02] duration-300">
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-2xl shadow-inner">
              👨‍🏫
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Teacher Portal</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                Access your dashboard to generate lesson plans, monitor student performance, and view AI recommendations.
              </p>
            </div>
            <button 
              onClick={() => handleLogin('TEACHER')}
              className="mt-auto w-full py-3 px-6 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95"
            >
              Enter as Teacher
            </button>
          </div>

          {/* Student Card */}
          <div className="glass-card p-8 flex flex-col items-center text-center space-y-6 transition-transform hover:scale-[1.02] duration-300">
            <div className="h-16 w-16 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 text-2xl shadow-inner">
              👨‍🎓
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Student Portal</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                Access your personalized learning path, interact with the AI tutor, and complete your assigned assessments.
              </p>
            </div>
            <button 
              onClick={() => handleLogin('STUDENT')}
              className="mt-auto w-full py-3 px-6 rounded-xl bg-orange-500 text-white font-semibold shadow-lg shadow-orange-500/30 hover:bg-orange-600 transition-all active:scale-95"
            >
              Enter as Student
            </button>
          </div>
        </div>
      </main>

      <footer className="z-10 mt-20 text-zinc-400 text-sm font-medium">
        Powered by IBM Granite & Next.js
      </footer>
    </div>
  )
}
