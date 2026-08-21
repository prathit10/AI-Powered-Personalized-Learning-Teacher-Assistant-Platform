'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type UserRole = 'TEACHER' | 'STUDENT'

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  language: string
}

interface AuthContextType {
  user: User | null
  loginAs: (role: UserRole) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check local storage for saved session
    const saved = localStorage.getItem('shiksha_demo_user')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch (e) {
        console.error(e)
      }
    }
    setIsLoading(false)
  }, [])

  const loginAs = (role: UserRole) => {
    let mockUser: User
    if (role === 'TEACHER') {
      mockUser = {
        id: 'teacher-1', // In a real app we'd fetch from API
        name: 'Pooja Sharma',
        email: 'teacher@shikshaai.demo',
        role: 'TEACHER',
        language: 'en'
      }
    } else {
      mockUser = {
        id: 'student-1',
        name: 'Aarav Patel',
        email: 'aarav@shikshaai.demo',
        role: 'STUDENT',
        language: 'en'
      }
    }
    setUser(mockUser)
    localStorage.setItem('shiksha_demo_user', JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('shiksha_demo_user')
  }

  return (
    <AuthContext.Provider value={{ user, loginAs, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
