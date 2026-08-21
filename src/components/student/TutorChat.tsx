'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/lib/i18n/LanguageContext'

interface TutorChatProps {
  topicName: string
  subjectName: string
}

type TutorState = 'IDLE' | 'SOLVING_STEP_1' | 'SOLVING_STEP_2' | 'SOLVING_FINAL'

export default function TutorChat({ topicName, subjectName }: TutorChatProps) {
  const { t } = useLanguage()
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hello! I'm your AI Tutor. Today we are focusing on **${topicName}** in ${subjectName}. Try asking me to explain a concept or solve an equation like **2x + 5 = 15**!` }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  
  const [tutorState, setTutorState] = useState<TutorState>('IDLE')
  const [currentEq, setCurrentEq] = useState<any>(null)

  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const parseEquation = (text: string) => {
    const noSpace = text.replace(/\s+/g, '').toLowerCase()
    const matchFull = noSpace.match(/(-?\d*)x([+-]\d+)=(-?\d+)/)
    if (matchFull) {
      return {
        a: matchFull[1] === '' ? 1 : matchFull[1] === '-' ? -1 : parseInt(matchFull[1]),
        b: parseInt(matchFull[2]),
        c: parseInt(matchFull[3]),
        type: 'FULL'
      }
    }
    const matchSimple = noSpace.match(/(-?\d*)x=(-?\d+)/)
    if (matchSimple) {
      return {
        a: matchSimple[1] === '' ? 1 : matchSimple[1] === '-' ? -1 : parseInt(matchSimple[1]),
        b: 0,
        c: parseInt(matchSimple[2]),
        type: 'SIMPLE'
      }
    }
    return null
  }

  const handleSend = () => {
    if (!input.trim()) return
    
    const userMessage = input
    const newMessages = [...messages, { role: 'user', content: userMessage }]
    setMessages(newMessages)
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      let response = ''
      const lowerInput = userMessage.toLowerCase().trim()
      const noSpaceInput = lowerInput.replace(/\s+/g, '')
      
      const parsedEq = parseEquation(lowerInput)
      if (parsedEq && lowerInput.includes('solve') || parsedEq && lowerInput.includes('find x') || parsedEq && tutorState === 'IDLE') {
        setCurrentEq(parsedEq)
        if (parsedEq.type === 'FULL') {
          setTutorState('SOLVING_STEP_1')
          const op = parsedEq.b > 0 ? 'subtract' : 'add'
          const val = Math.abs(parsedEq.b)
          response = `I see you want to solve **${parsedEq.a === 1 ? '' : parsedEq.a}x ${parsedEq.b > 0 ? '+' : '-'} ${val} = ${parsedEq.c}**. \n\nFirst, we need to isolate the x term. What should we do to both sides to remove the ${parsedEq.b > 0 ? '+' : '-'} ${val}?`
        } else {
          setTutorState('SOLVING_STEP_2')
          response = `Let's solve **${parsedEq.a}x = ${parsedEq.c}**. \n\nSince x is multiplied by ${parsedEq.a}, what should we do to both sides to get x by itself?`
        }
      } 
      else if (tutorState === 'SOLVING_STEP_1') {
        const val = Math.abs(currentEq.b)
        const op = currentEq.b > 0 ? 'subtract' : 'add'
        const opWord = currentEq.b > 0 ? 'minus' : 'plus'
        
        if (lowerInput.includes(op) || lowerInput.includes(val.toString()) || lowerInput.includes(opWord) || lowerInput.includes('-')) {
          const newC = currentEq.c - currentEq.b
          currentEq.c = newC
          currentEq.b = 0
          
          if (currentEq.a === 1) {
            setTutorState('IDLE')
            response = `Exactly! When we ${op} ${val} from both sides, we get **x = ${newC}**. You solved it! ⭐ Ready for another one?`
          } else {
            setTutorState('SOLVING_STEP_2')
            response = `Correct! When we ${op} ${val} from both sides, we are left with **${currentEq.a}x = ${newC}**. \n\nNow, how do we get x completely by itself?`
          }
        } else {
          response = `Not quite! Remember, we want to do the *opposite* of what's happening to the x term. Since we have a ${currentEq.b > 0 ? '+' : '-'} ${val}, we should **${op}** ${val} from both sides. What does the equation look like after we do that?`
        }
      }
      else if (tutorState === 'SOLVING_STEP_2') {
        if (lowerInput.includes('divide') || lowerInput.includes('/') || lowerInput.includes(currentEq.a.toString())) {
          const finalAns = currentEq.c / currentEq.a
          setTutorState('SOLVING_FINAL')
          response = `Spot on! We divide both sides by ${currentEq.a}. \n\nSo, what is ${currentEq.c} ÷ ${currentEq.a}? (What does x equal?)`
        } else {
          response = `Since x is being *multiplied* by ${currentEq.a}, we need to do the opposite operation. Try **dividing** both sides by ${currentEq.a}!`
        }
      }
      else if (tutorState === 'SOLVING_FINAL') {
        const finalAns = currentEq.c / currentEq.a
        if (lowerInput.includes(finalAns.toString())) {
          setTutorState('IDLE')
          response = `**Correct! x = ${finalAns}.** 🎉 Excellent work!\n\nYou can ask me to explain a concept, or give me another equation to solve!`
        } else {
          response = `Close, but let's check the math. What is ${currentEq.c} divided by ${currentEq.a}?`
        }
      }
      else {
        if (lowerInput.match(/^(hi|hello|hey|greetings)/)) {
          response = `Hello! How can I help you with ${topicName} today? Give me an equation to solve, or ask me a question!`
        }
        else if (lowerInput.includes('explain') || lowerInput.includes('mean') || lowerInput.includes('what is') || lowerInput.includes('how')) {
          response = `**Concept Explanation:**\nThink of an equation like a balanced scale ⚖️. The equals sign (=) means both sides weigh exactly the same.\n\nWhatever operation you do to one side (like adding, subtracting, multiplying, or dividing), you **MUST** do the exact same thing to the other side to keep the scale balanced. The goal is always to get the variable (like 'x') completely by itself on one side!`
        }
        else if (lowerInput.includes('stuck') || lowerInput.includes('help')) {
          response = `Don't worry, ${topicName} can be tricky at first! Let's break it down step-by-step. Give me a specific equation you are stuck on (e.g. 3x + 2 = 11) and I will guide you through it.`
        }
        else {
          response = `That's an interesting question! As your AI Tutor, I'm best at guiding you step-by-step through math problems. Try giving me an equation to solve like **4x - 2 = 10**, or ask me to **explain** how equations work.`
        }
      }

      setMessages([...newMessages, { role: 'assistant', content: response }])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto glass-card overflow-hidden shadow-lg border border-border">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border bg-white/50 dark:bg-zinc-900/50 flex items-center justify-between backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span>🧠</span> {topicName}
          </h2>
          <p className="text-sm text-zinc-500">{subjectName} • Smart AI Tutor</p>
        </div>
        <div className="flex gap-2">
          <Link href="/student/assessments" className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
            {t('Assessments')}
          </Link>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-zinc-50/30 dark:bg-zinc-950/30">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-5 py-4 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-orange-500 text-white rounded-br-none' 
                : 'bg-white dark:bg-zinc-800 border border-border text-zinc-800 dark:text-zinc-200 rounded-bl-none'
            }`}>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-sm">🤖</div>
                  <span className="text-xs font-bold text-orange-500 tracking-wider">SHIKSHA AI</span>
                </div>
              )}
              <div 
                className={`leading-relaxed whitespace-pre-wrap ${msg.role === 'user' ? 'text-white' : ''}`}
                dangerouslySetInnerHTML={{ 
                  __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                }}
              />
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-zinc-800 border border-border rounded-2xl rounded-bl-none px-5 py-4 shadow-sm flex gap-1.5 items-center h-12">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/50 dark:bg-zinc-900/50 border-t border-border backdrop-blur-md">
        <div className="relative flex items-center max-w-3xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your answer, or ask me to solve an equation..."
            className="w-full pl-5 pr-14 py-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-orange-500/50 shadow-inner transition-shadow"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 w-11 h-11 flex items-center justify-center bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:hover:bg-orange-500 transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
