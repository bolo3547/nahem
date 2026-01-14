// Admin Types

export interface Student {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  grade: string
  previousSchool: string
  parentFirstName: string
  parentLastName: string
  parentPhone: string
  parentEmail: string
  parentAddress: string
  parentOccupation: string
  relationship: string
  emergencyName: string
  emergencyPhone: string
  emergencyRelationship: string
  medicalConditions: string
  specialNeeds: string
  howHeard: string
  additionalNotes: string
  status: 'pending' | 'approved' | 'rejected' | 'waitlist'
  applicationDate: string
  applicationId: string
}

export interface Inquiry {
  id: string
  name: string
  phone: string
  email: string
  subject: string
  message: string
  status: 'new' | 'read' | 'replied' | 'resolved'
  createdAt: string
  replies: InquiryReply[]
}

export interface InquiryReply {
  id: string
  message: string
  createdAt: string
  isAdmin: boolean
}

export interface StudentResult {
  id: string
  studentId: string
  studentName: string
  grade: string
  term: string
  year: string
  subjects: SubjectResult[]
  totalMarks: number
  averagePercentage: number
  position: number
  totalStudents: number
  teacherComment: string
  principalComment: string
  createdAt: string
  updatedAt: string
}

export interface SubjectResult {
  name: string
  marks: number
  maxMarks: number
  grade: string
  teacherRemarks: string
}

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  message: string
  timestamp: string
  isAdmin: boolean
  isRead: boolean
}

export interface ChatConversation {
  id: string
  visitorId: string
  visitorName: string
  visitorEmail?: string
  messages: ChatMessage[]
  status: 'active' | 'closed'
  startedAt: string
  lastMessageAt: string
}

export interface AdminUser {
  id: string
  username: string
  name: string
  role: 'admin' | 'superadmin'
  email: string
}

export interface DashboardStats {
  totalEnrollments: number
  pendingEnrollments: number
  newInquiries: number
  activeChats: number
  totalStudents: number
  totalPhotos: number
}

export interface GalleryPhoto {
  id: string
  title: string
  description: string
  category: string
  imageUrl: string // Base64 data URL for demo, would be cloud URL in production
  uploadedAt: string
  uploadedBy: string
}
