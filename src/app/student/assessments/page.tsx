import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function AssessmentsPage() {
  // Mock fetching Aarav's assessments
  const student = await prisma.student.findFirst({
    include: {
      user: true,
      submissions: {
        include: {
          assessment: true
        }
      }
    }
  })

  // Get all assessments in class 7 math
  const allAssessments = await prisma.assessment.findMany({
    where: { classId: student?.classId }
  })

  // Find pending assessments (those without a submission from this student)
  const submittedIds = student?.submissions.map(s => s.assessmentId) || []
  const pendingAssessments = allAssessments.filter(a => !submittedIds.includes(a.id))

  return (
    <div className="w-full space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">My Assessments</h1>
          <p className="text-zinc-500 mt-1">Complete pending quizzes and review past scores.</p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Pending Assessments</h2>
        
        {pendingAssessments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingAssessments.map(assessment => (
              <div key={assessment.id} className="glass-card p-6 flex flex-col hover:shadow-lg transition-all border-l-4 border-l-orange-500">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">{assessment.title}</h3>
                <p className="text-sm text-zinc-500 mb-6 flex-1">
                  {assessment.subject} • {assessment.topic}
                </p>
                <Link 
                  href={`/student/assessment/${assessment.id}`}
                  className="w-full py-2.5 rounded-lg border border-orange-500/20 text-orange-600 font-bold text-center hover:bg-orange-500 hover:text-white transition-all shadow-sm bg-orange-500/5"
                >
                  Start Assessment
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 text-center text-zinc-500">
            You have no pending assessments! Great job staying caught up.
          </div>
        )}
      </div>

      <div className="space-y-6 pt-8 border-t border-border">
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Completed Assessments</h2>
        
        {student?.submissions && student.submissions.length > 0 ? (
          <div className="bg-white dark:bg-zinc-900 border border-border rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold text-zinc-500 uppercase">Assessment</th>
                  <th className="px-6 py-4 font-semibold text-zinc-500 uppercase">Topic</th>
                  <th className="px-6 py-4 font-semibold text-zinc-500 uppercase">Score</th>
                  <th className="px-6 py-4 font-semibold text-zinc-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {student.submissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-zinc-900 dark:text-zinc-100">
                      {sub.assessment.title}
                    </td>
                    <td className="px-6 py-4 text-zinc-500">{sub.assessment.topic}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${sub.score < 50 ? 'text-orange-500' : 'text-green-500'}`}>
                        {sub.score}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-full text-xs font-bold">
                        Graded by AI
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="glass-card p-8 text-center text-zinc-500">
            No completed assessments yet.
          </div>
        )}
      </div>
    </div>
  )
}
