'use client'

import { useStudent } from '@/context/StudentContext'
import { Bell, Megaphone, AlertTriangle, Info, Calendar, ChevronRight, Star, Clock } from 'lucide-react'

const allAnnouncements = [
  {
    id: 1,
    title: 'Term 1 Examinations Schedule Released',
    content: 'The examination schedule for Term 1 has been released. Please check the academic calendar for detailed dates and times. All students are expected to be in school 30 minutes before each examination. Remember to bring all necessary materials including pens, pencils, rulers, and calculators where permitted.',
    date: '2025-03-05',
    type: 'academic',
    priority: 'high',
    author: 'Academic Office',
  },
  {
    id: 2,
    title: 'School Closes for Easter Break',
    content: 'School will close for Easter break on April 11th, 2025 and resume on April 28th, 2025. All students must clear their lockers before leaving. Holiday assignments will be given by subject teachers. We wish all our students and families a blessed Easter holiday.',
    date: '2025-03-04',
    type: 'holiday',
    priority: 'high',
    author: 'Administration',
  },
  {
    id: 3,
    title: 'Inter-House Sports Day',
    content: 'The annual Inter-House Sports Day will be held on March 15th, 2025 at the school grounds. All students are expected to participate and support their houses. Parents are cordially invited to attend. Sports uniform is mandatory. Refreshments will be available for purchase.',
    date: '2025-03-03',
    type: 'event',
    priority: 'medium',
    author: 'Sports Department',
  },
  {
    id: 4,
    title: 'New Library Books Available',
    content: 'The school library has received a new collection of books including fiction, reference materials, and educational resources. Students are encouraged to visit the library during break times or after school. The library is open Monday to Friday from 7:00 AM to 5:00 PM.',
    date: '2025-03-02',
    type: 'info',
    priority: 'low',
    author: 'Library',
  },
  {
    id: 5,
    title: 'Parent-Teacher Conference',
    content: 'The Term 1 Parent-Teacher Conference will be held on March 20th, 2025 from 2:00 PM to 5:00 PM. All parents are encouraged to attend to discuss their children\'s progress. Please come with your child\'s report card. Appointments can be scheduled through the school office.',
    date: '2025-03-01',
    type: 'event',
    priority: 'high',
    author: 'Academic Office',
  },
  {
    id: 6,
    title: 'Uniform Inspection Notice',
    content: 'Regular uniform inspections will commence from next week. All students must ensure they are in proper school uniform including correct shoes, socks, and accessories. Students not in proper uniform may be sent home to change. Please refer to the uniform policy in the student handbook.',
    date: '2025-02-28',
    type: 'info',
    priority: 'medium',
    author: 'Discipline Committee',
  },
  {
    id: 7,
    title: 'Science Fair Registration Open',
    content: 'Registration for the Annual Science Fair is now open. Students interested in participating should register with their science teacher by March 10th. The fair will be held on April 5th. Prizes will be awarded for the best projects in each category.',
    date: '2025-02-27',
    type: 'academic',
    priority: 'medium',
    author: 'Science Department',
  },
  {
    id: 8,
    title: 'Fee Payment Reminder',
    content: 'This is a reminder that all outstanding school fees for Term 1 should be paid by March 15th, 2025. Students with outstanding fees may not be allowed to sit for examinations. Payment can be made via bank transfer, mobile money, or at the school accounts office.',
    date: '2025-02-26',
    type: 'finance',
    priority: 'high',
    author: 'Accounts Office',
  },
  {
    id: 9,
    title: 'Computer Lab Hours Extended',
    content: 'The computer lab hours have been extended to support students with their research and assignments. New hours: Monday to Thursday 7:00 AM - 6:00 PM, Friday 7:00 AM - 5:00 PM. Students must sign in at the lab and follow all computer lab rules.',
    date: '2025-02-25',
    type: 'info',
    priority: 'low',
    author: 'ICT Department',
  },
  {
    id: 10,
    title: 'Debate Club Tryouts',
    content: 'The Debate Club is holding tryouts for new members on March 8th at 3:00 PM in the main hall. All interested students are welcome to participate. The club meets every Wednesday and represents the school in inter-school competitions.',
    date: '2025-02-24',
    type: 'club',
    priority: 'low',
    author: 'Debate Club',
  },
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'academic': return <Star size={16} />
    case 'holiday': return <Calendar size={16} />
    case 'event': return <Megaphone size={16} />
    case 'finance': return <AlertTriangle size={16} />
    case 'club': return <Star size={16} />
    default: return <Info size={16} />
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'academic': return 'bg-blue-100 text-blue-700'
    case 'holiday': return 'bg-emerald-100 text-emerald-700'
    case 'event': return 'bg-violet-100 text-violet-700'
    case 'finance': return 'bg-amber-100 text-amber-700'
    case 'club': return 'bg-pink-100 text-pink-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'border-l-red-500 bg-red-50/30'
    case 'medium': return 'border-l-amber-500 bg-amber-50/30'
    default: return 'border-l-gray-300'
  }
}

export default function StudentAnnouncements() {
  const { student } = useStudent()

  if (!student) return null

  const highPriorityCount = allAnnouncements.filter(a => a.priority === 'high').length
  const recentCount = allAnnouncements.filter(a => {
    const announcementDate = new Date(a.date)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return announcementDate >= weekAgo
  }).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <Bell size={28} className="text-accent-gold" />
          Announcements
        </h1>
        <p className="text-gray-500 mt-1">Stay updated with school news and events</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-100 rounded-xl">
              <Bell size={24} className="text-primary-950" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-950">{allAnnouncements.length}</p>
              <p className="text-sm text-gray-500">Total Announcements</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-xl">
              <AlertTriangle size={24} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{highPriorityCount}</p>
              <p className="text-sm text-gray-500">High Priority</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-100 rounded-xl">
              <Clock size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-600">{recentCount}</p>
              <p className="text-sm text-gray-500">This Week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned/Important */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={20} />
          <h2 className="font-semibold">Important Notices</h2>
        </div>
        <div className="space-y-3">
          {allAnnouncements.filter(a => a.priority === 'high').slice(0, 2).map(announcement => (
            <div key={announcement.id} className="bg-white/10 rounded-xl p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{announcement.title}</h3>
                  <p className="text-sm text-white/70 mt-1 line-clamp-2">{announcement.content}</p>
                </div>
                <ChevronRight size={20} className="text-white/50 flex-shrink-0" />
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs text-white/60">
                <span>{new Date(announcement.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <span>• {announcement.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Announcements */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
            <Megaphone size={20} className="text-accent-gold" />
            All Announcements
          </h2>
        </div>
        <div className="divide-y divide-gray-100">
          {allAnnouncements.map(announcement => (
            <div key={announcement.id} className={`p-6 border-l-4 ${getPriorityColor(announcement.priority)} hover:bg-gray-50 transition-colors`}>
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg flex-shrink-0 ${getTypeColor(announcement.type)}`}>
                  {getTypeIcon(announcement.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-primary-950">{announcement.title}</h3>
                    {announcement.priority === 'high' && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                        Important
                      </span>
                    )}
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${getTypeColor(announcement.type)}`}>
                      {announcement.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-2 text-sm leading-relaxed">{announcement.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(announcement.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <span>• Posted by {announcement.author}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
