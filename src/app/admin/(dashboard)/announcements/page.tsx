'use client'

import { useState } from 'react'
import {
  Megaphone,
  Search,
  Plus,
  Edit,
  Trash2,
  X,
  Eye,
  Calendar,
  Users,
  Clock,
  Send,
  AlertCircle,
  Bell,
  Info,
  CheckCircle,
} from 'lucide-react'

type Announcement = {
  id: string
  title: string
  content: string
  type: 'general' | 'urgent' | 'event' | 'academic'
  targetAudience: string[]
  author: string
  status: 'published' | 'draft' | 'scheduled'
  createdAt: string
  publishedAt: string | null
  scheduledFor: string | null
  views: number
}

const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Term 2 Resumption Date',
    content: 'Dear parents and students, we are pleased to announce that Term 2 will commence on Monday, January 13th, 2026. All students are expected to report by 7:30 AM. Please ensure all fees are paid before resumption.',
    type: 'general',
    targetAudience: ['All Students', 'All Parents'],
    author: 'Admin',
    status: 'published',
    createdAt: '2026-01-03',
    publishedAt: '2026-01-03',
    scheduledFor: null,
    views: 342,
  },
  {
    id: '2',
    title: 'URGENT: Water Supply Interruption',
    content: 'Due to scheduled maintenance work, there will be no water supply on campus tomorrow (January 8th) from 8 AM to 2 PM. Students are advised to come with their own drinking water.',
    type: 'urgent',
    targetAudience: ['All Students', 'All Staff'],
    author: 'Admin',
    status: 'published',
    createdAt: '2026-01-07',
    publishedAt: '2026-01-07',
    scheduledFor: null,
    views: 256,
  },
  {
    id: '3',
    title: 'Annual Sports Day 2026',
    content: 'We are excited to announce our Annual Sports Day scheduled for February 15th, 2026. All students are encouraged to participate. Parents are welcome to attend and cheer for their children.',
    type: 'event',
    targetAudience: ['All Students', 'All Parents'],
    author: 'Admin',
    status: 'scheduled',
    createdAt: '2026-01-05',
    publishedAt: null,
    scheduledFor: '2026-01-20',
    views: 0,
  },
  {
    id: '4',
    title: 'Grade 9 Examination Timetable',
    content: 'The examination timetable for Grade 9 students has been finalized. Final examinations will run from January 25th to February 5th, 2026. Students can collect their timetables from the front office.',
    type: 'academic',
    targetAudience: ['Grade 9'],
    author: 'Academic Office',
    status: 'published',
    createdAt: '2026-01-06',
    publishedAt: '2026-01-06',
    scheduledFor: null,
    views: 89,
  },
  {
    id: '5',
    title: 'Parent-Teacher Meeting',
    content: 'A parent-teacher meeting is scheduled for January 18th, 2026 at 10 AM. We encourage all parents to attend to discuss their children\'s academic progress.',
    type: 'event',
    targetAudience: ['All Parents'],
    author: 'Admin',
    status: 'draft',
    createdAt: '2026-01-07',
    publishedAt: null,
    scheduledFor: null,
    views: 0,
  },
]

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = !filterType || announcement.type === filterType
    const matchesStatus = !filterStatus || announcement.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'urgent': return <AlertCircle className="text-red-500" size={18} />
      case 'event': return <Calendar className="text-violet-500" size={18} />
      case 'academic': return <CheckCircle className="text-emerald-500" size={18} />
      default: return <Info className="text-blue-500" size={18} />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-red-100 text-red-700'
      case 'event': return 'bg-violet-100 text-violet-700'
      case 'academic': return 'bg-emerald-100 text-emerald-700'
      default: return 'bg-blue-100 text-blue-700'
    }
  }

  const stats = {
    total: announcements.length,
    published: announcements.filter(a => a.status === 'published').length,
    scheduled: announcements.filter(a => a.status === 'scheduled').length,
    drafts: announcements.filter(a => a.status === 'draft').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <Megaphone size={28} className="text-accent-gold" />
            Announcements
          </h1>
          <p className="text-gray-500 mt-1">Create and manage school announcements</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors font-medium"
        >
          <Plus size={20} />
          Create Announcement
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Megaphone size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-xl font-bold text-primary-950">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCircle size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Published</p>
              <p className="text-xl font-bold text-emerald-600">{stats.published}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-lg">
              <Clock size={20} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Scheduled</p>
              <p className="text-xl font-bold text-violet-600">{stats.scheduled}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Edit size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Drafts</p>
              <p className="text-xl font-bold text-amber-600">{stats.drafts}</p>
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
              placeholder="Search announcements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Types</option>
            <option value="general">General</option>
            <option value="urgent">Urgent</option>
            <option value="event">Event</option>
            <option value="academic">Academic</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <div key={announcement.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {getTypeIcon(announcement.type)}
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(announcement.type)}`}>
                    {announcement.type}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    announcement.status === 'published' ? 'bg-emerald-100 text-emerald-700' :
                    announcement.status === 'scheduled' ? 'bg-violet-100 text-violet-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {announcement.status}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-primary-950 mb-2">{announcement.title}</h3>
                <p className="text-gray-600 line-clamp-2">{announcement.content}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {announcement.targetAudience.join(', ')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {announcement.publishedAt || announcement.scheduledFor || announcement.createdAt}
                  </span>
                  {announcement.status === 'published' && (
                    <span className="flex items-center gap-1">
                      <Eye size={14} />
                      {announcement.views} views
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setSelectedAnnouncement(announcement); setShowViewModal(true) }}
                  className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Eye size={18} />
                </button>
                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit size={18} />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Announcement Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Create Announcement</h2>
              <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input 
                  type="text" 
                  placeholder="Announcement title"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                  <option value="general">General</option>
                  <option value="urgent">Urgent</option>
                  <option value="event">Event</option>
                  <option value="academic">Academic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience *</label>
                <div className="grid grid-cols-2 gap-2">
                  {['All Students', 'All Parents', 'All Staff', 'Grade 1-3', 'Grade 4-6', 'Grade 7-9'].map((audience) => (
                    <label key={audience} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="text-sm">{audience}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
                <textarea 
                  rows={5}
                  placeholder="Write your announcement here..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Schedule (Optional)</label>
                <input 
                  type="datetime-local" 
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty to save as draft or publish immediately</p>
              </div>
            </form>

            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Cancel
              </button>
              <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Save as Draft
              </button>
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900 flex items-center gap-2">
                <Send size={18} />
                Publish Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Announcement Modal */}
      {showViewModal && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getTypeIcon(selectedAnnouncement.type)}
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(selectedAnnouncement.type)}`}>
                  {selectedAnnouncement.type}
                </span>
              </div>
              <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold text-primary-950 mb-4">{selectedAnnouncement.title}</h2>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span>By {selectedAnnouncement.author}</span>
                <span>•</span>
                <span>{selectedAnnouncement.publishedAt || selectedAnnouncement.createdAt}</span>
              </div>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 whitespace-pre-wrap">{selectedAnnouncement.content}</p>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-2">Target Audience:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedAnnouncement.targetAudience.map((audience) => (
                    <span key={audience} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {audience}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowViewModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Close
              </button>
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900 flex items-center gap-2">
                <Edit size={18} />
                Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
