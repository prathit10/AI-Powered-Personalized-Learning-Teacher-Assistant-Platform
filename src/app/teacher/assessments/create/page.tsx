'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { generateAssessment } from '@/app/actions/teacher'

export default function CreateAssessmentPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [topic, setTopic] = useState('')
  const [grade, setGrade] = useState('10')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)
    setError('')

    try {
      await generateAssessment(title, topic, subject, grade)
      // Once created, redirect back to teacher portal or to an assessment view page
      router.push('/teacher')
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'Failed to generate assessment.')
      setIsGenerating(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 mt-12">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-sm border border-border">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">Create New Assessment</h2>
        <p className="text-zinc-500 dark:text-zinc-400">
          Use ShikshaAI to automatically generate grade-appropriate questions for your students.
        </p>

        {error && (
          <div className="mt-4 p-4 rounded-lg bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleGenerate} className="mt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Assessment Title</label>
              <input 
                type="text" 
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Chapter 1 Quiz" 
                className="w-full px-4 py-2 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Subject</label>
              <input 
                type="text" 
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Science" 
                className="w-full px-4 py-2 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Topic</label>
              <input 
                type="text" 
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Chemical Equations" 
                className="w-full px-4 py-2 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Grade Level</label>
              <select 
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-border bg-transparent focus:ring-2 focus:ring-primary outline-none transition-all"
              >
                {[...Array(12)].map((_, i) => (
                  <option key={i+1} value={String(i+1)}>Class {i+1}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="submit"
              disabled={isGenerating}
              className="px-6 py-3 bg-primary text-white font-medium rounded-xl shadow-md hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating with AI...
                </>
              ) : (
                <>
                  <span>✨</span> Generate Assessment
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
