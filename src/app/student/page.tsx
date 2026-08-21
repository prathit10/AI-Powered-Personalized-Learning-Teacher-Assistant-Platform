'use client'

import { useAuth } from '@/lib/auth/auth-context'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { useEffect, useState } from 'react'
import { getStudentDashboardData } from '@/app/actions/student'
import Link from 'next/link'

export default function StudentDashboard() {
  const { user, isLoading } = useAuth()
  const { t } = useLanguage()
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    if (user) {
      getStudentDashboardData(user.id).then(setData)
    }
  }, [user])

  if (isLoading || !data) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Welcome Banner */}
      <div className="glass-card bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-100 dark:border-orange-900/30 p-8 sm:p-10 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t('Hello')}, {user?.name.split(' ')[0]}! <span className="inline-block animate-wave origin-bottom-right">👋</span>
          </h1>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed font-medium">
            {t('Ready to learn today?')} <br className="hidden sm:block"/>
            {t('Your AI tutor has prepared a personalized lesson just for you based on your recent performance.')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Recommended Lesson */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <span>🎯</span> {t('Up Next (AI Recommended)')}
            </h2>
            <Link href="/student/curriculum" className="text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors">
              {t('View All Chapters →')}
            </Link>
          </div>
          
          {data.recommendations.map((rec: any, idx: number) => (
            <div key={idx} className="glass-card p-6 sm:p-8 hover:shadow-xl transition-all border-l-4 border-l-orange-500 group">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 transition-colors">{rec.topic}</h3>
                <span className="px-3 py-1 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-500/20 dark:to-amber-500/20 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full flex items-center gap-1 shadow-sm">
                  ✨ {t('AI Selected')}
                </span>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 font-medium">
                {rec.reason}
              </p>
              <Link 
                href={`/student/lesson/${rec.id}`}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>🚀</span> {t('Start Lesson')}
              </Link>
            </div>
          ))}
        </div>

        {/* Learning Profile */}
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
            <span>📈</span> {t('Your Learning Profile')}
          </h2>
          
          <div className="glass-card p-6 sm:p-8 flex flex-col h-full">
            <div className="space-y-6 flex-1">
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3 uppercase tracking-wider">{t('Strengths')}</h4>
                <div className="flex flex-wrap gap-2">
                  {JSON.parse(data.learningProfile.strengths).map((s: string) => (
                    <span key={s} className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-lg text-sm font-bold border border-emerald-200/50 dark:border-emerald-500/20 shadow-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3 uppercase tracking-wider">{t('Needs Review')}</h4>
                <div className="flex flex-wrap gap-2">
                  {JSON.parse(data.learningProfile.weaknesses).map((w: string) => (
                    <span key={w} className="px-3 py-1.5 bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 rounded-lg text-sm font-bold border border-orange-200/50 dark:border-orange-500/20 shadow-sm">
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-border/50">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 italic font-medium leading-relaxed">
                "{data.learningProfile.recommendation}"
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
