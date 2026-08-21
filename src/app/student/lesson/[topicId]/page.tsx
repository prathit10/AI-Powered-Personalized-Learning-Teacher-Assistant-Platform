import { getTopicDetails } from '@/app/actions/student'
import TutorChat from '@/components/student/TutorChat'
import Link from 'next/link'

export default async function LessonPage({ params }: { params: Promise<{ topicId: string }> }) {
  const resolvedParams = await params
  const topic = await getTopicDetails(resolvedParams.topicId)

  if (!topic) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <h2 className="text-2xl font-bold">Topic Not Found</h2>
        <Link href="/student/curriculum" className="text-orange-500 hover:underline">
          Return to Curriculum
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full">
      <Link href="/student/curriculum" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-orange-500 mb-6 transition-colors">
        <span>←</span>
        <span className="ml-1">Back to Curriculum</span>
      </Link>
      
      <TutorChat topicName={topic.name} subjectName={topic.subject.name} />
    </div>
  )
}
