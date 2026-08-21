import TutorChat from '@/components/student/TutorChat'

export default function GeneralTutorPage() {
  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">General AI Tutor</h1>
        <p className="text-zinc-500 mt-1">Ask me anything about your subjects.</p>
      </div>
      
      {/* We reuse the TutorChat component but pass generic props */}
      <TutorChat topicName="General Questions" subjectName="All Subjects" />
    </div>
  )
}
