import { getTeacherStudents } from '@/app/actions/teacher'

export default async function StudentsPage() {
  const students = await getTeacherStudents()

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">My Students</h1>
          <p className="text-zinc-500 mt-1">Class 7 Mathematics Overview</p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-border">
            <tr>
              <th className="px-6 py-4 font-semibold text-zinc-500 uppercase tracking-wider">Student Name</th>
              <th className="px-6 py-4 font-semibold text-zinc-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 font-semibold text-zinc-500 uppercase tracking-wider">Learning Level</th>
              <th className="px-6 py-4 font-semibold text-zinc-500 uppercase tracking-wider">AI Recommendation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    {student.user.name.charAt(0)}
                  </div>
                  {student.user.name}
                </td>
                <td className="px-6 py-4 text-zinc-500">{student.user.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    student.learningLevel === 'STRUGGLING' ? 'bg-orange-500/10 text-orange-600' :
                    student.learningLevel === 'ADVANCED' ? 'bg-green-500/10 text-green-600' :
                    'bg-blue-500/10 text-blue-600'
                  }`}>
                    {student.learningLevel}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400 max-w-xs truncate">
                  {student.learningProfile?.recommendation || 'No insights available yet.'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
