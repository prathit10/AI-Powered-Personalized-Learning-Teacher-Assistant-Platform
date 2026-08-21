'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitAssessment } from '@/app/actions/assessment'
import { useAuth } from '@/lib/auth/auth-context'

export default function AssessmentQuiz({ assessment }: { assessment: any }) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{score: number} | null>(null)
  const router = useRouter()
  const { user } = useAuth()
  
  const questions = JSON.parse(assessment.questions)

  const handleSelect = (questionId: string, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }))
  }

  const handleSubmit = async () => {
    if (!user) return
    setIsSubmitting(true)
    
    try {
      // Find the student ID for this user
      // We pass the user id here, but the backend action expects studentId
      // Let's assume we fetch it or pass it. For hackathon MVP, we can just pass the user's student profile ID.
      // Wait, let's just make the server action use the user ID to find the student ID.
      
      const res = await submitAssessment(assessment.id, user.id, answers)
      setResult({ score: res.score })
    } catch (error) {
      console.error(error)
      setIsSubmitting(false)
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto mt-12 glass-card p-12 text-center space-y-6">
        <div className="text-6xl mb-4">{result.score >= 70 ? '🎉' : '📚'}</div>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Assessment Complete!</h2>
        <div className="py-6">
          <div className="text-7xl font-black text-orange-500 mb-2">{result.score.toFixed(0)}%</div>
          <p className="text-zinc-500 font-medium">
            {result.score >= 70 
              ? "Great job! You've mastered this topic." 
              : "Keep practicing! ShikshaAI has updated your learning path to help you master these concepts."}
          </p>
        </div>
        <button 
          onClick={() => router.push('/student/assessments')}
          className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-bold hover:opacity-90 transition-opacity"
        >
          Back to Assessments
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">{assessment.title}</h1>
        <p className="text-zinc-500 mt-1">{assessment.subject} • {assessment.topic}</p>
      </div>

      <div className="space-y-8">
        {questions.map((q: any, idx: number) => (
          <div key={q.id} className="glass-card p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              <span className="text-orange-500 mr-2">{idx + 1}.</span> 
              {q.text}
            </h3>
            <div className="space-y-3">
              {q.options.map((opt: string) => {
                const isSelected = answers[q.id] === opt
                return (
                  <button
                    key={opt}
                    onClick={() => handleSelect(q.id, opt)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
                      isSelected 
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-500/10 text-orange-900 dark:text-orange-100 font-bold' 
                        : 'border-border bg-white dark:bg-zinc-900 hover:border-orange-500/30'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-8 flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={Object.keys(answers).length < questions.length || isSubmitting}
          className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl font-bold shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Assessment'}
        </button>
      </div>
    </div>
  )
}
