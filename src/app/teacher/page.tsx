import { getTeacherDashboardData } from '@/app/actions/teacher'
import Link from 'next/link'

export default async function TeacherDashboard() {
  const data = await getTeacherDashboardData()

  if (!data) return <div>Teacher data not found.</div>

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-sm border border-border">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">Welcome back, Pooja! ✨</h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          Here is an overview of your classes and AI-generated insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/teacher/students" className="glass-card p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow cursor-pointer block group">
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">{data.className}</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-bold text-primary group-hover:scale-105 transition-transform origin-left">{data.totalStudents}</p>
          </div>
          <p className="text-sm text-zinc-500 mt-2">Total Students Enrolled</p>
        </Link>
        
        <Link href="/teacher/students?filter=struggling" className="glass-card p-6 border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow cursor-pointer block group">
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">Needs Attention</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-bold text-orange-500 group-hover:scale-105 transition-transform origin-left">{data.needsAttention}</p>
          </div>
          <p className="text-sm text-zinc-500 mt-2">Students struggling this week</p>
        </Link>
        
        <div className="glass-card p-6 border-l-4 border-l-indigo-500 hover:shadow-lg transition-shadow cursor-pointer group">
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">Pending Assessments</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-bold text-indigo-500 group-hover:scale-105 transition-transform origin-left">{data.pendingAssessments}</p>
          </div>
          <p className="text-sm text-zinc-500 mt-2">Ready for AI Grading</p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <Link 
            href="/teacher/lesson-plans"
            className="px-6 py-3 bg-primary text-white font-medium rounded-xl shadow-md hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-2"
          >
            <span>✨</span> Generate AI Lesson Plan
          </Link>
          <Link 
            href="/teacher/assessments/create"
            className="px-6 py-3 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium rounded-xl border border-border shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all active:scale-95 flex items-center gap-2"
          >
            <span>📝</span> Create Assessment
          </Link>
        </div>
      </div>
    </div>
  )
}
