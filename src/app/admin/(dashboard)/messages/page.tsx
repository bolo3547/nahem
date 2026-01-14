'use client'

import { useState } from 'react'
import {
  Mail,
  Search,
  Reply,
  Trash2,
  X,
  Clock,
  CheckCheck,
  Send,
  Star,
  StarOff,
  Archive,
  Inbox,
  AlertCircle,
} from 'lucide-react'

type Message = {
  id: string
  from: string
  email: string
  phone: string
  subject: string
  content: string
  studentName?: string
  studentId?: string
  status: 'unread' | 'read' | 'replied'
  starred: boolean
  createdAt: string
  replies: { content: string; sentAt: string; sentBy: string }[]
}

const mockMessages: Message[] = [
  {
    id: '1',
    from: 'Mary Mwamba',
    email: 'mary.mwamba@email.com',
    phone: '+260 97 123 4567',
    subject: 'Fee Payment Extension Request',
    content: 'Dear Administration,\n\nI am writing to request an extension on the fee payment for my son David Mwamba (NAH2026001). Due to unforeseen circumstances, I will need an additional two weeks to complete the payment.\n\nI kindly request your understanding and approval for this extension.\n\nThank you for your consideration.\n\nBest regards,\nMary Mwamba',
    studentName: 'David Mwamba',
    studentId: 'NAH2026001',
    status: 'unread',
    starred: true,
    createdAt: '2026-01-08 10:30',
    replies: [],
  },
  {
    id: '2',
    from: 'Peter Banda',
    email: 'peter.banda@email.com',
    phone: '+260 96 234 5678',
    subject: 'Inquiry About Admission for Second Child',
    content: 'Hello,\n\nMy daughter Sarah Banda is currently enrolled at Nahem Academy. I would like to inquire about the admission process for my younger son who will be starting Grade 1 next year.\n\nCould you please provide information about the requirements and deadlines?\n\nThank you,\nPeter Banda',
    studentName: 'Sarah Banda',
    studentId: 'NAH2026002',
    status: 'read',
    starred: false,
    createdAt: '2026-01-07 14:15',
    replies: [],
  },
  {
    id: '3',
    from: 'Grace Tembo',
    email: 'grace.tembo@email.com',
    phone: '+260 95 345 6789',
    subject: 'Thank You for the Support',
    content: 'Dear Nahem Academy Team,\n\nI wanted to express my heartfelt gratitude for the support and attention given to my son Joseph during his first term. The teachers have been wonderful and Joseph has shown great improvement in his studies.\n\nThank you for creating such a nurturing environment.\n\nWith appreciation,\nGrace Tembo',
    studentName: 'Joseph Tembo',
    studentId: 'NAH2024008',
    status: 'replied',
    starred: false,
    createdAt: '2026-01-06 09:00',
    replies: [
      {
        content: 'Dear Mrs. Tembo,\n\nThank you so much for your kind words. We are delighted to hear about Joseph\'s progress. Our team remains committed to providing the best education for all our students.\n\nBest regards,\nNahem Academy Administration',
        sentAt: '2026-01-06 11:30',
        sentBy: 'Admin',
      },
    ],
  },
  {
    id: '4',
    from: 'Michael Zulu',
    email: 'michael.zulu@email.com',
    phone: '+260 97 456 7890',
    subject: 'Absence Notification',
    content: 'Dear School Administration,\n\nI am writing to inform you that my daughter Emma Zulu will be absent from school from January 10th to January 12th due to a family emergency. We will ensure she catches up on any missed work.\n\nPlease let us know if there is any documentation needed.\n\nRegards,\nMichael Zulu',
    studentName: 'Emma Zulu',
    studentId: 'NAH2025015',
    status: 'unread',
    starred: false,
    createdAt: '2026-01-08 08:45',
    replies: [],
  },
  {
    id: '5',
    from: 'Anonymous',
    email: 'visitor@email.com',
    phone: '+260 96 567 8901',
    subject: 'General Inquiry - School Tour',
    content: 'Hello,\n\nI am interested in enrolling my children at Nahem Academy. Is it possible to arrange a school tour to see the facilities and meet the teachers?\n\nPlease let me know the available dates and times.\n\nThank you.',
    status: 'read',
    starred: true,
    createdAt: '2026-01-05 16:20',
    replies: [],
  },
]

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showReplyModal, setShowReplyModal] = useState(false)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [replyContent, setReplyContent] = useState('')

  const filteredMessages = messages.filter(message => {
    const matchesSearch = 
      message.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !filterStatus || message.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: messages.length,
    unread: messages.filter(m => m.status === 'unread').length,
    starred: messages.filter(m => m.starred).length,
    replied: messages.filter(m => m.status === 'replied').length,
  }

  const toggleStar = (id: string) => {
    setMessages(messages.map(m => 
      m.id === id ? { ...m, starred: !m.starred } : m
    ))
  }

  const markAsRead = (id: string) => {
    setMessages(messages.map(m => 
      m.id === id ? { ...m, status: m.status === 'unread' ? 'read' : m.status } : m
    ))
  }

  const viewMessage = (message: Message) => {
    markAsRead(message.id)
    setSelectedMessage(message)
    setShowReplyModal(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <Mail size={28} className="text-accent-gold" />
            Messages
          </h1>
          <p className="text-gray-500 mt-1">Manage parent and visitor inquiries</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Inbox size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-xl font-bold text-primary-950">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <AlertCircle size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Unread</p>
              <p className="text-xl font-bold text-blue-600">{stats.unread}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Star size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Starred</p>
              <p className="text-xl font-bold text-amber-600">{stats.starred}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCheck size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Replied</p>
              <p className="text-xl font-bold text-emerald-600">{stats.replied}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Messages</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
          </select>
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {filteredMessages.map((message) => (
            <div 
              key={message.id} 
              className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                message.status === 'unread' ? 'bg-blue-50/50' : ''
              }`}
              onClick={() => viewMessage(message)}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                  message.status === 'unread' ? 'bg-blue-600' : 'bg-gray-400'
                }`}>
                  {message.from.charAt(0)}
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-medium ${message.status === 'unread' ? 'text-primary-950' : 'text-gray-700'}`}>
                      {message.from}
                    </span>
                    {message.studentName && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                        Parent of {message.studentName}
                      </span>
                    )}
                    {message.status === 'replied' && (
                      <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded flex items-center gap-1">
                        <CheckCheck size={12} />
                        Replied
                      </span>
                    )}
                  </div>
                  <p className={`text-sm ${message.status === 'unread' ? 'font-medium text-gray-900' : 'text-gray-700'}`}>
                    {message.subject}
                  </p>
                  <p className="text-sm text-gray-500 truncate mt-1">
                    {message.content.substring(0, 100)}...
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleStar(message.id) }}
                      className={`p-1.5 rounded-lg transition-colors ${
                        message.starred ? 'text-amber-500 hover:bg-amber-50' : 'text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      {message.starred ? <Star size={18} fill="currentColor" /> : <StarOff size={18} />}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); }}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock size={12} />
                    {message.createdAt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reply Modal */}
      {showReplyModal && selectedMessage && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-primary-950">{selectedMessage.subject}</h2>
                <p className="text-sm text-gray-500">From: {selectedMessage.from}</p>
              </div>
              <button onClick={() => { setShowReplyModal(false); setReplyContent('') }} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Sender Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-950 font-bold">
                  {selectedMessage.from.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-primary-950">{selectedMessage.from}</p>
                  <p className="text-sm text-gray-500">{selectedMessage.email} • {selectedMessage.phone}</p>
                  {selectedMessage.studentName && (
                    <p className="text-sm text-gray-500">Parent of: {selectedMessage.studentName} ({selectedMessage.studentId})</p>
                  )}
                </div>
              </div>

              {/* Original Message */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Message received on {selectedMessage.createdAt}</p>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedMessage.content}</p>
                </div>
              </div>

              {/* Previous Replies */}
              {selectedMessage.replies.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Previous Replies</p>
                  {selectedMessage.replies.map((reply, i) => (
                    <div key={i} className="p-4 bg-emerald-50 rounded-xl border-l-4 border-emerald-500">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-emerald-700">{reply.sentBy}</span>
                        <span className="text-xs text-gray-500">{reply.sentAt}</span>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{reply.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Form */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Reply</label>
                <textarea 
                  rows={5}
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Type your reply here..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-between">
              <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2 text-gray-600">
                <Archive size={18} />
                Archive
              </button>
              <div className="flex gap-3">
                <button onClick={() => { setShowReplyModal(false); setReplyContent('') }} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                  Close
                </button>
                <button 
                  disabled={!replyContent.trim()}
                  className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                  Send Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
