import { getCurriculum } from '@/app/actions/student'
import Link from 'next/link'

export default async function CurriculumPage() {
  const curriculum = await getCurriculum()

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">My Learning Path</h1>
          <p className="text-zinc-500 mt-2">Explore all your subjects and chapters</p>
        </div>
      </div>

      <div className="space-y-12">
        {curriculum.map(subject => (
          <div key={subject.id} className="space-y-6">
            <div className="flex items-center gap-4 border-b border-border pb-4">
              <h2 className="text-2xl font-bold text-primary">{subject.name}</h2>
              <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-xs font-bold rounded-full text-zinc-500">
                {subject.topics.length} Chapters
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subject.topics.map((topic, idx) => (
                <div key={topic.id} className="glass-card p-6 flex flex-col hover:shadow-lg transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">{topic.name}</h3>
                  <p className="text-sm text-zinc-500 mb-6 flex-1">
                    Master the concepts of {topic.name} with your AI tutor.
                  </p>
                  <Link 
                    href={`/student/lesson/${topic.id}`}
                    className="w-full py-2.5 rounded-lg border border-primary/20 text-primary font-semibold text-center hover:bg-primary hover:text-white transition-all"
                  >
                    Start Chapter
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
