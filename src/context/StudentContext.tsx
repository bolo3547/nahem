'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Student = {
  id: string
  studentId: string
  firstName: string
  lastName: string
  grade: string
  class: string
  dateOfBirth: string
  gender: string
  parentName: string
  parentPhone: string
  admissionDate: string
  profilePhoto?: string
}

export type Result = {
  id: string
  term: string
  year: string
  subject: string
  score: number
  grade: string
  remarks: string
  position?: number
  classAverage?: number
}

export type FeeRecord = {
  id: string
  term: string
  year: string
  description: string
  amount: number
  paid: number
  balance: number
  dueDate: string
  status: 'paid' | 'partial' | 'unpaid'
}

export type Announcement = {
  id: string
  title: string
  message: string
  date: string
  type: 'info' | 'warning' | 'important'
}

type StudentContextType = {
  student: Student | null
  results: Result[]
  fees: FeeRecord[]
  announcements: Announcement[]
  isLoading: boolean
  isAuthenticated: boolean
  login: (studentId: string, password: string) => Promise<boolean>
  logout: () => void
}

const StudentContext = createContext<StudentContextType | undefined>(undefined)

// Mock student data
const mockStudents: { [key: string]: { student: Student; password: string } } = {
  'NAH2026001': {
    password: '123456',
    student: {
      id: '1',
      studentId: 'NAH2026001',
      firstName: 'Chanda',
      lastName: 'Mwansa',
      grade: 'Grade 7',
      class: '7A',
      dateOfBirth: '2012-05-15',
      gender: 'Female',
      parentName: 'Mrs. Grace Mwansa',
      parentPhone: '+260 977 123 456',
      admissionDate: '2020-01-13',
    }
  },
  'NAH2026002': {
    password: '123456',
    student: {
      id: '2',
      studentId: 'NAH2026002',
      firstName: 'Peter',
      lastName: 'Phiri',
      grade: 'Grade 5',
      class: '5B',
      dateOfBirth: '2014-08-22',
      gender: 'Male',
      parentName: 'Mr. David Phiri',
      parentPhone: '+260 966 789 012',
      admissionDate: '2021-01-11',
    }
  },
}

// Mock results data
const mockResults: { [key: string]: Result[] } = {
  'NAH2026001': [
    { id: '1', term: 'Term 1', year: '2025', subject: 'English', score: 85, grade: 'A', remarks: 'Excellent', position: 2, classAverage: 72 },
    { id: '2', term: 'Term 1', year: '2025', subject: 'Mathematics', score: 78, grade: 'B+', remarks: 'Very Good', position: 5, classAverage: 68 },
    { id: '3', term: 'Term 1', year: '2025', subject: 'Science', score: 92, grade: 'A+', remarks: 'Outstanding', position: 1, classAverage: 70 },
    { id: '4', term: 'Term 1', year: '2025', subject: 'Social Studies', score: 75, grade: 'B', remarks: 'Good', position: 8, classAverage: 71 },
    { id: '5', term: 'Term 1', year: '2025', subject: 'Zambian Languages', score: 88, grade: 'A', remarks: 'Excellent', position: 3, classAverage: 74 },
    { id: '6', term: 'Term 1', year: '2025', subject: 'Creative Arts', score: 90, grade: 'A+', remarks: 'Outstanding', position: 1, classAverage: 76 },
    { id: '7', term: 'Term 1', year: '2025', subject: 'Technology', score: 82, grade: 'A', remarks: 'Excellent', position: 4, classAverage: 69 },
  ],
  'NAH2026002': [
    { id: '1', term: 'Term 1', year: '2025', subject: 'English', score: 72, grade: 'B', remarks: 'Good', position: 10, classAverage: 68 },
    { id: '2', term: 'Term 1', year: '2025', subject: 'Mathematics', score: 88, grade: 'A', remarks: 'Excellent', position: 2, classAverage: 65 },
    { id: '3', term: 'Term 1', year: '2025', subject: 'Science', score: 76, grade: 'B+', remarks: 'Very Good', position: 6, classAverage: 67 },
    { id: '4', term: 'Term 1', year: '2025', subject: 'Social Studies', score: 70, grade: 'B', remarks: 'Good', position: 12, classAverage: 69 },
    { id: '5', term: 'Term 1', year: '2025', subject: 'Zambian Languages', score: 78, grade: 'B+', remarks: 'Very Good', position: 5, classAverage: 72 },
  ],
}

// Mock fees data
const mockFees: { [key: string]: FeeRecord[] } = {
  'NAH2026001': [
    { id: '1', term: 'Term 1', year: '2026', description: 'Tuition Fee', amount: 1700, paid: 1700, balance: 0, dueDate: '2026-01-13', status: 'paid' },
    { id: '2', term: 'Term 1', year: '2026', description: 'Books & Materials', amount: 250, paid: 250, balance: 0, dueDate: '2026-01-13', status: 'paid' },
    { id: '3', term: 'Term 2', year: '2026', description: 'Tuition Fee', amount: 1700, paid: 0, balance: 1700, dueDate: '2026-05-02', status: 'unpaid' },
    { id: '4', term: 'Term 2', year: '2026', description: 'Books & Materials', amount: 250, paid: 0, balance: 250, dueDate: '2026-05-02', status: 'unpaid' },
  ],
  'NAH2026002': [
    { id: '1', term: 'Term 1', year: '2026', description: 'Tuition Fee', amount: 1500, paid: 1000, balance: 500, dueDate: '2026-01-13', status: 'partial' },
    { id: '2', term: 'Term 1', year: '2026', description: 'Books & Materials', amount: 250, paid: 0, balance: 250, dueDate: '2026-01-13', status: 'unpaid' },
  ],
}

// Mock announcements
const mockAnnouncements: Announcement[] = [
  { id: '1', title: 'Term 1 Begins', message: 'Welcome back! Term 1 classes begin on Monday, 13th January 2026. All students should report by 7:00 AM.', date: '2026-01-10', type: 'important' },
  { id: '2', title: 'Sports Day', message: 'Annual Sports Day will be held on Friday, 7th February 2026. All students are encouraged to participate.', date: '2026-01-12', type: 'info' },
  { id: '3', title: 'Fee Payment Reminder', message: 'Please ensure all outstanding fees are paid by 31st January 2026 to avoid interruption of studies.', date: '2026-01-14', type: 'warning' },
]

export function StudentProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null)
  const [results, setResults] = useState<Result[]>([])
  const [fees, setFees] = useState<FeeRecord[]>([])
  const [announcements] = useState<Announcement[]>(mockAnnouncements)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if student is already logged in
    const savedStudent = localStorage.getItem('nahemStudent')
    if (savedStudent) {
      const parsed = JSON.parse(savedStudent)
      setStudent(parsed)
      setResults(mockResults[parsed.studentId] || [])
      setFees(mockFees[parsed.studentId] || [])
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (studentId: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockData = mockStudents[studentId.toUpperCase()]
    
    if (mockData && mockData.password === password) {
      setStudent(mockData.student)
      setResults(mockResults[studentId.toUpperCase()] || [])
      setFees(mockFees[studentId.toUpperCase()] || [])
      setIsAuthenticated(true)
      localStorage.setItem('nahemStudent', JSON.stringify(mockData.student))
      setIsLoading(false)
      return true
    }
    
    setIsLoading(false)
    return false
  }

  const logout = () => {
    setStudent(null)
    setResults([])
    setFees([])
    setIsAuthenticated(false)
    localStorage.removeItem('nahemStudent')
  }

  return (
    <StudentContext.Provider value={{
      student,
      results,
      fees,
      announcements,
      isLoading,
      isAuthenticated,
      login,
      logout,
    }}>
      {children}
    </StudentContext.Provider>
  )
}

export function useStudent() {
  const context = useContext(StudentContext)
  if (context === undefined) {
    throw new Error('useStudent must be used within a StudentProvider')
  }
  return context
}
