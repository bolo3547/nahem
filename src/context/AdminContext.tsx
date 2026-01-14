'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { 
  Student, 
  Inquiry, 
  StudentResult, 
  ChatConversation, 
  AdminUser,
  DashboardStats,
  GalleryPhoto
} from '@/types/admin'

interface AdminContextType {
  // Auth
  admin: AdminUser | null
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  
  // Enrollments
  enrollments: Student[]
  addEnrollment: (student: Student) => void
  updateEnrollmentStatus: (id: string, status: Student['status']) => void
  deleteEnrollment: (id: string) => void
  
  // Inquiries
  inquiries: Inquiry[]
  addInquiry: (inquiry: Inquiry) => void
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void
  addInquiryReply: (inquiryId: string, message: string, isAdmin: boolean) => void
  
  // Results
  results: StudentResult[]
  addResult: (result: StudentResult) => void
  updateResult: (id: string, result: StudentResult) => void
  deleteResult: (id: string) => void
  getStudentResults: (studentId: string) => StudentResult[]
  
  // Chat
  conversations: ChatConversation[]
  addConversation: (conversation: ChatConversation) => void
  addChatMessage: (conversationId: string, message: string, isAdmin: boolean, senderName: string) => void
  closeConversation: (conversationId: string) => void
  
  // Gallery
  photos: GalleryPhoto[]
  addPhoto: (photo: GalleryPhoto) => void
  updatePhoto: (id: string, photo: GalleryPhoto) => void
  deletePhoto: (id: string) => void
  
  // Stats
  stats: DashboardStats
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

// Demo data for testing
const demoEnrollments: Student[] = [
  {
    id: '1',
    applicationId: 'NAH-2026-0001',
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: '2018-05-15',
    gender: 'male',
    grade: 'grade-2',
    previousSchool: 'ABC Primary School',
    parentFirstName: 'James',
    parentLastName: 'Doe',
    parentPhone: '+254712345678',
    parentEmail: 'james.doe@email.com',
    parentAddress: 'Nairobi, Kenya',
    parentOccupation: 'Engineer',
    relationship: 'father',
    emergencyName: 'Mary Doe',
    emergencyPhone: '+254723456789',
    emergencyRelationship: 'mother',
    medicalConditions: 'None',
    specialNeeds: 'None',
    howHeard: 'social-media',
    additionalNotes: '',
    status: 'pending',
    applicationDate: '2026-01-10',
  },
  {
    id: '2',
    applicationId: 'NAH-2026-0002',
    firstName: 'Sarah',
    lastName: 'Smith',
    dateOfBirth: '2019-08-22',
    gender: 'female',
    grade: 'ece-reception',
    previousSchool: 'Little Stars Kindergarten',
    parentFirstName: 'Michael',
    parentLastName: 'Smith',
    parentPhone: '+254734567890',
    parentEmail: 'michael.smith@email.com',
    parentAddress: 'Mombasa, Kenya',
    parentOccupation: 'Doctor',
    relationship: 'father',
    emergencyName: 'Emily Smith',
    emergencyPhone: '+254745678901',
    emergencyRelationship: 'mother',
    medicalConditions: 'Mild asthma',
    specialNeeds: 'None',
    howHeard: 'referral',
    additionalNotes: 'Sibling at the school',
    status: 'approved',
    applicationDate: '2026-01-08',
  },
]

const demoInquiries: Inquiry[] = [
  {
    id: '1',
    name: 'Grace Wanjiku',
    phone: '+254756789012',
    email: 'grace.w@email.com',
    subject: 'admission',
    message: 'Hello, I would like to know the admission requirements for Grade 3. What documents do I need to bring for my child?',
    status: 'new',
    createdAt: '2026-01-13T10:30:00Z',
    replies: [],
  },
  {
    id: '2',
    name: 'Peter Omondi',
    phone: '+254767890123',
    email: 'peter.o@email.com',
    subject: 'fees',
    message: 'What is the fee structure for Form 1? Are there any scholarships available?',
    status: 'replied',
    createdAt: '2026-01-12T14:20:00Z',
    replies: [
      {
        id: 'r1',
        message: 'Dear Peter, thank you for your inquiry. Our Form 1 fees are KES 85,000 per term. We do offer scholarships for exceptional students. Please visit our school for more details.',
        createdAt: '2026-01-12T16:00:00Z',
        isAdmin: true,
      },
    ],
  },
]

const demoResults: StudentResult[] = [
  {
    id: '1',
    studentId: 'STU001',
    studentName: 'John Doe',
    grade: 'Grade 2',
    term: 'Term 1',
    year: '2026',
    subjects: [
      { name: 'Mathematics', marks: 85, maxMarks: 100, grade: 'A', teacherRemarks: 'Excellent work!' },
      { name: 'English', marks: 78, maxMarks: 100, grade: 'B+', teacherRemarks: 'Good improvement' },
      { name: 'Science', marks: 92, maxMarks: 100, grade: 'A', teacherRemarks: 'Outstanding' },
      { name: 'Social Studies', marks: 75, maxMarks: 100, grade: 'B', teacherRemarks: 'Keep it up' },
      { name: 'Kiswahili', marks: 70, maxMarks: 100, grade: 'B', teacherRemarks: 'Good effort' },
    ],
    totalMarks: 400,
    averagePercentage: 80,
    position: 3,
    totalStudents: 35,
    teacherComment: 'John is a hardworking student with great potential.',
    principalComment: 'Keep up the excellent work!',
    createdAt: '2026-01-10',
    updatedAt: '2026-01-10',
  },
]

const demoConversations: ChatConversation[] = [
  {
    id: '1',
    visitorId: 'visitor-001',
    visitorName: 'Anne Wambui',
    visitorEmail: 'anne@email.com',
    messages: [
      {
        id: 'm1',
        senderId: 'visitor-001',
        senderName: 'Anne Wambui',
        message: 'Hello, I have a question about the school bus service',
        timestamp: '2026-01-14T09:00:00Z',
        isAdmin: false,
        isRead: true,
      },
      {
        id: 'm2',
        senderId: 'admin-001',
        senderName: 'Admin',
        message: 'Hi Anne! Yes, we do have school bus service. Which area do you live in?',
        timestamp: '2026-01-14T09:05:00Z',
        isAdmin: true,
        isRead: true,
      },
    ],
    status: 'active',
    startedAt: '2026-01-14T09:00:00Z',
    lastMessageAt: '2026-01-14T09:05:00Z',
  },
]

const demoPhotos: GalleryPhoto[] = []

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [enrollments, setEnrollments] = useState<Student[]>([])
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [results, setResults] = useState<StudentResult[]>([])
  const [conversations, setConversations] = useState<ChatConversation[]>([])
  const [photos, setPhotos] = useState<GalleryPhoto[]>([])

  // Load data from localStorage on mount
  useEffect(() => {
    const savedAdmin = localStorage.getItem('nahem_admin')
    const savedEnrollments = localStorage.getItem('nahem_enrollments')
    const savedInquiries = localStorage.getItem('nahem_inquiries')
    const savedResults = localStorage.getItem('nahem_results')
    const savedConversations = localStorage.getItem('nahem_conversations')
    const savedPhotos = localStorage.getItem('nahem_photos')

    if (savedAdmin) setAdmin(JSON.parse(savedAdmin))
    setEnrollments(savedEnrollments ? JSON.parse(savedEnrollments) : demoEnrollments)
    setInquiries(savedInquiries ? JSON.parse(savedInquiries) : demoInquiries)
    setResults(savedResults ? JSON.parse(savedResults) : demoResults)
    setConversations(savedConversations ? JSON.parse(savedConversations) : demoConversations)
    setPhotos(savedPhotos ? JSON.parse(savedPhotos) : demoPhotos)
  }, [])

  // Save data to localStorage
  useEffect(() => {
    if (enrollments.length > 0) localStorage.setItem('nahem_enrollments', JSON.stringify(enrollments))
    if (inquiries.length > 0) localStorage.setItem('nahem_inquiries', JSON.stringify(inquiries))
    if (results.length > 0) localStorage.setItem('nahem_results', JSON.stringify(results))
    if (conversations.length > 0) localStorage.setItem('nahem_conversations', JSON.stringify(conversations))
    localStorage.setItem('nahem_photos', JSON.stringify(photos))
  }, [enrollments, inquiries, results, conversations, photos])

  const login = async (username: string, password: string): Promise<boolean> => {
    // Demo authentication - in production, this would call an API
    if ((username === 'admin' && password === 'admin123') || 
        (username === 'nahem' && password === 'nahem2026')) {
      const adminUser: AdminUser = {
        id: '1',
        username,
        name: username === 'admin' ? 'Administrator' : 'Nahem Admin',
        role: username === 'admin' ? 'superadmin' : 'admin',
        email: `${username}@nahemacademy.com`,
      }
      setAdmin(adminUser)
      localStorage.setItem('nahem_admin', JSON.stringify(adminUser))
      return true
    }
    return false
  }

  const logout = () => {
    setAdmin(null)
    localStorage.removeItem('nahem_admin')
  }

  const addEnrollment = (student: Student) => {
    setEnrollments(prev => [student, ...prev])
  }

  const updateEnrollmentStatus = (id: string, status: Student['status']) => {
    setEnrollments(prev => 
      prev.map(s => s.id === id ? { ...s, status } : s)
    )
  }

  const deleteEnrollment = (id: string) => {
    setEnrollments(prev => prev.filter(s => s.id !== id))
  }

  const addInquiry = (inquiry: Inquiry) => {
    setInquiries(prev => [inquiry, ...prev])
  }

  const updateInquiryStatus = (id: string, status: Inquiry['status']) => {
    setInquiries(prev => 
      prev.map(i => i.id === id ? { ...i, status } : i)
    )
  }

  const addInquiryReply = (inquiryId: string, message: string, isAdmin: boolean) => {
    setInquiries(prev => 
      prev.map(i => {
        if (i.id === inquiryId) {
          return {
            ...i,
            status: isAdmin ? 'replied' : i.status,
            replies: [
              ...i.replies,
              {
                id: `r${Date.now()}`,
                message,
                createdAt: new Date().toISOString(),
                isAdmin,
              },
            ],
          }
        }
        return i
      })
    )
  }

  const addResult = (result: StudentResult) => {
    setResults(prev => [result, ...prev])
  }

  const updateResult = (id: string, result: StudentResult) => {
    setResults(prev => 
      prev.map(r => r.id === id ? result : r)
    )
  }

  const deleteResult = (id: string) => {
    setResults(prev => prev.filter(r => r.id !== id))
  }

  const getStudentResults = (studentId: string) => {
    return results.filter(r => r.studentId === studentId)
  }

  const addConversation = (conversation: ChatConversation) => {
    setConversations(prev => [conversation, ...prev])
  }

  const addChatMessage = (conversationId: string, message: string, isAdmin: boolean, senderName: string) => {
    setConversations(prev => 
      prev.map(c => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessageAt: new Date().toISOString(),
            messages: [
              ...c.messages,
              {
                id: `m${Date.now()}`,
                senderId: isAdmin ? 'admin-001' : c.visitorId,
                senderName,
                message,
                timestamp: new Date().toISOString(),
                isAdmin,
                isRead: false,
              },
            ],
          }
        }
        return c
      })
    )
  }

  const closeConversation = (conversationId: string) => {
    setConversations(prev => 
      prev.map(c => c.id === conversationId ? { ...c, status: 'closed' } : c)
    )
  }

  const addPhoto = (photo: GalleryPhoto) => {
    setPhotos(prev => [photo, ...prev])
  }

  const updatePhoto = (id: string, photo: GalleryPhoto) => {
    setPhotos(prev => prev.map(p => p.id === id ? photo : p))
  }

  const deletePhoto = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id))
  }

  const stats: DashboardStats = {
    totalEnrollments: enrollments.length,
    pendingEnrollments: enrollments.filter(e => e.status === 'pending').length,
    newInquiries: inquiries.filter(i => i.status === 'new').length,
    activeChats: conversations.filter(c => c.status === 'active').length,
    totalStudents: enrollments.filter(e => e.status === 'approved').length,
    totalPhotos: photos.length,
  }

  return (
    <AdminContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        login,
        logout,
        enrollments,
        addEnrollment,
        updateEnrollmentStatus,
        deleteEnrollment,
        inquiries,
        addInquiry,
        updateInquiryStatus,
        addInquiryReply,
        results,
        addResult,
        updateResult,
        deleteResult,
        getStudentResults,
        conversations,
        addConversation,
        addChatMessage,
        closeConversation,
        photos,
        addPhoto,
        updatePhoto,
        deletePhoto,
        stats,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}
