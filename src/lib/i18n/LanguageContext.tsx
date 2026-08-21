'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'en' | 'gu'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<string, Record<Language, string>> = {
  "My Path": { en: "My Path", gu: "મારો રસ્તો" },
  "Tutor": { en: "Tutor", gu: "શિક્ષક" },
  "Assessments": { en: "Assessments", gu: "મૂલ્યાંકન" },
  "Hello": { en: "Hello", gu: "નમસ્તે" },
  "Ready to learn today?": { en: "Ready to learn today?", gu: "આજે શીખવા માટે તૈયાર છો?" },
  "Your AI tutor has prepared a personalized lesson just for you based on your recent performance.": { 
    en: "Your AI tutor has prepared a personalized lesson just for you based on your recent performance.", 
    gu: "તમારા AI શિક્ષકે તમારા તાજેતરના પ્રદર્શનના આધારે તમારા માટે એક વ્યક્તિગત પાઠ તૈયાર કર્યો છે." 
  },
  "Up Next (AI Recommended)": { en: "Up Next (AI Recommended)", gu: "આગળ (AI ભલામણ કરેલ)" },
  "View All Chapters →": { en: "View All Chapters →", gu: "બધા પ્રકરણો જુઓ →" },
  "Start Lesson": { en: "Start Lesson", gu: "પાઠ શરૂ કરો" },
  "Your Learning Profile": { en: "Your Learning Profile", gu: "તમારી શીખવાની પ્રોફાઇલ" },
  "Strengths": { en: "Strengths", gu: "શક્તિઓ" },
  "Needs Review": { en: "Needs Review", gu: "સમીક્ષાની જરૂર છે" },
  "AI Selected": { en: "AI Selected", gu: "AI પસંદ કરેલ" },
  "Loading Student Portal...": { en: "Loading Student Portal...", gu: "વિદ્યાર્થી પોર્ટલ લોડ થઈ રહ્યું છે..." },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
