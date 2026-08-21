'use client'

import { useState } from 'react'
import { generateLessonPlan } from '@/app/actions/teacher'

export default function LessonPlansPage() {
  const [topic, setTopic] = useState('')
  const [grade, setGrade] = useState('7')
  const [duration, setDuration] = useState('45 mins')
  const [focus, setFocus] = useState('Standard')
  const [loading, setLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState(0)
  const [plan, setPlan] = useState<any>(null)
  const [assigning, setAssigning] = useState(false)
  const [assigned, setAssigned] = useState(false)

  const handleGenerate = async () => {
    if (!topic.trim()) return
    setLoading(true)
    setPlan(null)
    
    // Simulate multi-step AI thinking
    setLoadingStep(1)
    setTimeout(() => setLoadingStep(2), 1000)
    setTimeout(() => setLoadingStep(3), 2000)
    
    const result = await generateLessonPlan(topic, grade, duration, focus)
    setPlan(result)
    setLoading(false)
    setLoadingStep(0)
  }

  const handleAssign = () => {
    setAssigning(true)
    setTimeout(() => {
      setAssigning(false)
      setAssigned(true)
      setTimeout(() => setAssigned(false), 3000)
    }, 1500)
  }

  const steps = [
    "Analyzing syllabus requirements...",
    "Reviewing student learning profiles...",
    "Generating differentiated activities..."
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Advanced AI Lesson Planner</h1>
        <p className="text-zinc-500 mt-1">Powered by IBM Granite. Generate highly customized, differentiated lesson plans aligned with your students' real-time analytics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 space-y-4">
            <h3 className="font-bold text-lg border-b border-border pb-2">Configuration</h3>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Topic</label>
              <input 
                type="text" 
                placeholder="e.g. Linear Equations"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Grade Level</label>
              <select 
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Duration</label>
              <select 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="30 mins">30 mins</option>
                <option value="45 mins">45 mins</option>
                <option value="60 mins">60 mins</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Class Focus</label>
              <select 
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="Standard">Standard Pace</option>
                <option value="Remedial">Remedial Focus (Many Struggling)</option>
                <option value="Enrichment">Enrichment (Advanced)</option>
              </select>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className="w-full mt-4 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="animate-spin">⏳</span>
              ) : (
                <span className="text-lg">✨</span>
              )}
              {loading ? 'Generating...' : 'Generate Plan'}
            </button>
          </div>
        </div>

        {/* Output Area */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="glass-card p-12 flex flex-col items-center justify-center h-full space-y-6 min-h-[400px]">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-2xl">✨</div>
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold text-primary animate-pulse">IBM Granite is thinking...</h3>
                <p className="text-zinc-500 font-medium h-6 transition-all">{steps[loadingStep - 1]}</p>
              </div>
            </div>
          ) : plan ? (
            <div className="glass-card p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Header */}
              <div className="border-b border-border pb-6 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2 flex items-center gap-2">
                    <span>🤖</span> {plan.title}
                  </h2>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-xs font-bold rounded-md">Class {plan.metadata.grade}</span>
                    <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-xs font-bold rounded-md">{plan.metadata.duration}</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-600 text-xs font-bold rounded-md">{plan.metadata.focus}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-border rounded-lg text-zinc-500 hover:bg-zinc-50 transition-colors" title="Export to PDF">
                    📥
                  </button>
                </div>
              </div>

              {/* Grid Layout for Objectives & Materials */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2"><span>🎯</span> Objectives</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {plan.objectives.map((obj: string, i: number) => <li key={i}>{obj}</li>)}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2"><span>📦</span> Materials Needed</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {plan.materials.map((mat: string, i: number) => <li key={i}>{mat}</li>)}
                  </ul>
                </div>
              </div>

              {/* Agenda */}
              <div className="space-y-4">
                <h3 className="font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2"><span>⏱️</span> Lesson Agenda</h3>
                <div className="space-y-3 border-l-2 border-primary/20 pl-4 ml-2">
                  {plan.agenda.map((step: any, i: number) => (
                    <div key={i} className="relative">
                      <div className="absolute w-3 h-3 bg-primary rounded-full -left-[23px] top-1.5 ring-4 ring-white dark:ring-zinc-900" />
                      <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="font-bold text-primary text-sm">{step.phase}</h4>
                          <span className="text-xs font-bold text-zinc-400">{step.time}</span>
                        </div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Differentiation */}
              <div className="space-y-4 p-5 bg-orange-500/5 border border-orange-500/20 rounded-xl">
                <h3 className="font-bold text-orange-600 flex items-center gap-2"><span>💡</span> ShikshaAI Differentiation Strategies</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase mb-1">For Struggling Students</h4>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{plan.differentiation.struggling}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase mb-1">For Advanced Students</h4>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{plan.differentiation.advanced}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  onClick={handleAssign}
                  disabled={assigning || assigned}
                  className={`px-5 py-2.5 rounded-lg text-sm font-bold shadow-md transition-all flex items-center gap-2 ${
                    assigned ? 'bg-green-500 text-white' : 'bg-primary text-white hover:bg-primary/90'
                  }`}
                >
                  {assigning ? (
                    <><span className="animate-spin">⏳</span> Assigning...</>
                  ) : assigned ? (
                    <><span>✅</span> Assigned to Class!</>
                  ) : (
                    "Assign Activities to Class"
                  )}
                </button>
              </div>

            </div>
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center h-full min-h-[400px] text-zinc-400 border-dashed">
              <div className="text-6xl mb-4 opacity-50">🤖</div>
              <p className="font-medium text-lg">Ready to assist you.</p>
              <p className="text-sm">Configure the parameters on the left and generate a plan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
