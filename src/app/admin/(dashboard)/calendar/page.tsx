'use client'

import { useState } from 'react'
import {
  Calendar as CalendarIcon,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
  Clock,
  MapPin,
  Users,
  Edit,
  Trash2,
  GraduationCap,
  Trophy,
  PartyPopper,
  BookOpen,
} from 'lucide-react'

type CalendarEvent = {
  id: string
  title: string
  description: string
  date: string
  time: string
  endTime: string
  location: string
  type: 'academic' | 'sports' | 'holiday' | 'exam' | 'meeting' | 'celebration'
  targetAudience: string[]
}

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Term 2 Begins',
    description: 'First day of Term 2 for all students',
    date: '2026-01-13',
    time: '07:30',
    endTime: '14:00',
    location: 'School Campus',
    type: 'academic',
    targetAudience: ['All Students', 'All Staff'],
  },
  {
    id: '2',
    title: 'Parent-Teacher Meeting',
    description: 'Quarterly meeting to discuss student progress',
    date: '2026-01-18',
    time: '10:00',
    endTime: '13:00',
    location: 'Main Hall',
    type: 'meeting',
    targetAudience: ['All Parents', 'All Staff'],
  },
  {
    id: '3',
    title: 'Grade 9 Exams Begin',
    description: 'Final examinations for Grade 9 students',
    date: '2026-01-25',
    time: '08:00',
    endTime: '12:00',
    location: 'Examination Hall',
    type: 'exam',
    targetAudience: ['Grade 9'],
  },
  {
    id: '4',
    title: 'Annual Sports Day',
    description: 'Inter-house sports competition',
    date: '2026-02-15',
    time: '08:00',
    endTime: '17:00',
    location: 'Sports Field',
    type: 'sports',
    targetAudience: ['All Students', 'All Parents'],
  },
  {
    id: '5',
    title: 'Youth Day Holiday',
    description: 'Public holiday - No classes',
    date: '2026-03-12',
    time: '00:00',
    endTime: '23:59',
    location: 'N/A',
    type: 'holiday',
    targetAudience: ['All Students', 'All Staff'],
  },
  {
    id: '6',
    title: 'Prize Giving Ceremony',
    description: 'Annual awards ceremony for outstanding students',
    date: '2026-04-10',
    time: '09:00',
    endTime: '12:00',
    location: 'Main Hall',
    type: 'celebration',
    targetAudience: ['All Students', 'All Parents', 'All Staff'],
  },
]

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1))
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEventModal, setShowEventModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter(e => e.date === dateStr)
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'academic': return 'bg-blue-500'
      case 'sports': return 'bg-emerald-500'
      case 'holiday': return 'bg-red-500'
      case 'exam': return 'bg-amber-500'
      case 'meeting': return 'bg-violet-500'
      case 'celebration': return 'bg-pink-500'
      default: return 'bg-gray-500'
    }
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'academic': return <BookOpen size={16} />
      case 'sports': return <Trophy size={16} />
      case 'holiday': return <PartyPopper size={16} />
      case 'exam': return <GraduationCap size={16} />
      case 'meeting': return <Users size={16} />
      case 'celebration': return <PartyPopper size={16} />
      default: return <CalendarIcon size={16} />
    }
  }

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date('2026-01-01'))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <CalendarIcon size={28} className="text-accent-gold" />
            Academic Calendar
          </h1>
          <p className="text-gray-500 mt-1">Manage school events and important dates</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors font-medium"
        >
          <Plus size={20} />
          Add Event
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-primary-950">
              {months[month]} {year}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Days of Week */}
          <div className="grid grid-cols-7 mb-2">
            {daysOfWeek.map(day => (
              <div key={day} className="text-center py-2 text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before first day of month */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="h-24 p-1" />
            ))}
            
            {/* Days of month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const dayEvents = getEventsForDate(day)
              const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
              const isToday = dateStr === '2026-01-08' // Mock today date
              
              return (
                <div
                  key={day}
                  onClick={() => {
                    setSelectedDate(dateStr)
                    if (dayEvents.length > 0) {
                      setSelectedEvent(dayEvents[0])
                      setShowEventModal(true)
                    }
                  }}
                  className={`h-24 p-1 border rounded-lg cursor-pointer transition-colors ${
                    isToday ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className={`text-sm font-medium ${isToday ? 'text-primary-600' : 'text-gray-700'}`}>
                    {day}
                  </div>
                  <div className="space-y-1 mt-1">
                    {dayEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={`text-xs px-1.5 py-0.5 rounded text-white truncate ${getEventColor(event.type)}`}
                      >
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500 pl-1">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-blue-500" />
              <span className="text-gray-600">Academic</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-gray-600">Sports</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-gray-600">Holiday</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-amber-500" />
              <span className="text-gray-600">Exam</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-violet-500" />
              <span className="text-gray-600">Meeting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-pink-500" />
              <span className="text-gray-600">Celebration</span>
            </div>
          </div>
        </div>

        {/* Upcoming Events Sidebar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-primary-950 mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {upcomingEvents.map(event => (
              <div
                key={event.id}
                onClick={() => { setSelectedEvent(event); setShowEventModal(true) }}
                className="p-3 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg text-white ${getEventColor(event.type)}`}>
                    {getEventIcon(event.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{event.title}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <CalendarIcon size={12} />
                      {new Date(event.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock size={12} />
                      {event.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Add New Event</h2>
              <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
                <input 
                  type="text" 
                  placeholder="Enter event title"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type *</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                  <option value="academic">Academic</option>
                  <option value="sports">Sports</option>
                  <option value="holiday">Holiday</option>
                  <option value="exam">Exam</option>
                  <option value="meeting">Meeting</option>
                  <option value="celebration">Celebration</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time *</label>
                  <input 
                    type="time" 
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input 
                  type="time" 
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input 
                  type="text" 
                  placeholder="Event location"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  rows={3}
                  placeholder="Event description"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                <div className="flex flex-wrap gap-2">
                  {['All Students', 'All Parents', 'All Staff', 'Grade 1-3', 'Grade 4-6', 'Grade 7-9'].map((audience) => (
                    <label key={audience} className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="text-sm">{audience}</span>
                    </label>
                  ))}
                </div>
              </div>
            </form>

            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Cancel
              </button>
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Event Modal */}
      {showEventModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg text-white ${getEventColor(selectedEvent.type)}`}>
                  {getEventIcon(selectedEvent.type)}
                </div>
                <span className="text-sm font-medium text-gray-500 capitalize">{selectedEvent.type}</span>
              </div>
              <button onClick={() => setShowEventModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <h2 className="text-2xl font-bold text-primary-950">{selectedEvent.title}</h2>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <CalendarIcon size={18} />
                  <span>{new Date(selectedEvent.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock size={18} />
                  <span>{selectedEvent.time} - {selectedEvent.endTime}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin size={18} />
                  <span>{selectedEvent.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Users size={18} />
                  <span>{selectedEvent.targetAudience.join(', ')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <p className="text-gray-700">{selectedEvent.description}</p>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-between">
              <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-2">
                <Trash2 size={18} />
                Delete
              </button>
              <div className="flex gap-3">
                <button onClick={() => setShowEventModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                  Close
                </button>
                <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900 flex items-center gap-2">
                  <Edit size={18} />
                  Edit Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
