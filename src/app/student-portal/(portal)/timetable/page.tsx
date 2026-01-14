'use client'

import { useStudent } from '@/context/StudentContext'
import { Calendar, Clock, BookOpen, Info } from 'lucide-react'

const timetable = {
  'Monday': [
    { time: '07:00 - 07:30', subject: 'Assembly', room: 'Hall' },
    { time: '07:30 - 08:30', subject: 'Mathematics', room: 'Room 7A' },
    { time: '08:30 - 09:30', subject: 'English', room: 'Room 7A' },
    { time: '09:30 - 10:00', subject: 'Break', room: '-' },
    { time: '10:00 - 11:00', subject: 'Science', room: 'Lab 1' },
    { time: '11:00 - 12:00', subject: 'Social Studies', room: 'Room 7A' },
    { time: '12:00 - 13:00', subject: 'Lunch Break', room: '-' },
    { time: '13:00 - 14:00', subject: 'Zambian Languages', room: 'Room 7A' },
    { time: '14:00 - 15:00', subject: 'Creative Arts', room: 'Art Room' },
    { time: '15:00 - 16:00', subject: 'Sports/Clubs', room: 'Field' },
  ],
  'Tuesday': [
    { time: '07:00 - 07:30', subject: 'Assembly', room: 'Hall' },
    { time: '07:30 - 08:30', subject: 'English', room: 'Room 7A' },
    { time: '08:30 - 09:30', subject: 'Mathematics', room: 'Room 7A' },
    { time: '09:30 - 10:00', subject: 'Break', room: '-' },
    { time: '10:00 - 11:00', subject: 'Zambian Languages', room: 'Room 7A' },
    { time: '11:00 - 12:00', subject: 'Science', room: 'Lab 1' },
    { time: '12:00 - 13:00', subject: 'Lunch Break', room: '-' },
    { time: '13:00 - 14:00', subject: 'Technology', room: 'Computer Lab' },
    { time: '14:00 - 15:00', subject: 'Social Studies', room: 'Room 7A' },
    { time: '15:00 - 16:00', subject: 'Library', room: 'Library' },
  ],
  'Wednesday': [
    { time: '07:00 - 07:30', subject: 'Assembly', room: 'Hall' },
    { time: '07:30 - 08:30', subject: 'Science', room: 'Lab 1' },
    { time: '08:30 - 09:30', subject: 'Mathematics', room: 'Room 7A' },
    { time: '09:30 - 10:00', subject: 'Break', room: '-' },
    { time: '10:00 - 11:00', subject: 'English', room: 'Room 7A' },
    { time: '11:00 - 12:00', subject: 'Creative Arts', room: 'Art Room' },
    { time: '12:00 - 13:00', subject: 'Lunch Break', room: '-' },
    { time: '13:00 - 14:00', subject: 'Social Studies', room: 'Room 7A' },
    { time: '14:00 - 15:00', subject: 'Zambian Languages', room: 'Room 7A' },
    { time: '15:00 - 16:00', subject: 'Sports/Clubs', room: 'Field' },
  ],
  'Thursday': [
    { time: '07:00 - 07:30', subject: 'Assembly', room: 'Hall' },
    { time: '07:30 - 08:30', subject: 'Mathematics', room: 'Room 7A' },
    { time: '08:30 - 09:30', subject: 'Science', room: 'Lab 1' },
    { time: '09:30 - 10:00', subject: 'Break', room: '-' },
    { time: '10:00 - 11:00', subject: 'Zambian Languages', room: 'Room 7A' },
    { time: '11:00 - 12:00', subject: 'English', room: 'Room 7A' },
    { time: '12:00 - 13:00', subject: 'Lunch Break', room: '-' },
    { time: '13:00 - 14:00', subject: 'Technology', room: 'Computer Lab' },
    { time: '14:00 - 15:00', subject: 'Creative Arts', room: 'Art Room' },
    { time: '15:00 - 16:00', subject: 'Library', room: 'Library' },
  ],
  'Friday': [
    { time: '07:00 - 07:30', subject: 'Assembly', room: 'Hall' },
    { time: '07:30 - 08:30', subject: 'English', room: 'Room 7A' },
    { time: '08:30 - 09:30', subject: 'Mathematics', room: 'Room 7A' },
    { time: '09:30 - 10:00', subject: 'Break', room: '-' },
    { time: '10:00 - 11:00', subject: 'Social Studies', room: 'Room 7A' },
    { time: '11:00 - 12:00', subject: 'Science', room: 'Lab 1' },
    { time: '12:00 - 13:00', subject: 'Lunch Break', room: '-' },
    { time: '13:00 - 14:00', subject: 'Zambian Languages', room: 'Room 7A' },
    { time: '14:00 - 15:00', subject: 'Sports', room: 'Field' },
    { time: '15:00 - 16:00', subject: 'Closing Assembly', room: 'Hall' },
  ],
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const

const getSubjectColor = (subject: string) => {
  if (subject.includes('Break') || subject.includes('Lunch') || subject.includes('Assembly')) return 'bg-gray-100 text-gray-600'
  if (subject === 'Mathematics') return 'bg-blue-100 text-blue-700'
  if (subject === 'English') return 'bg-emerald-100 text-emerald-700'
  if (subject === 'Science') return 'bg-violet-100 text-violet-700'
  if (subject === 'Social Studies') return 'bg-amber-100 text-amber-700'
  if (subject === 'Zambian Languages') return 'bg-pink-100 text-pink-700'
  if (subject === 'Creative Arts') return 'bg-orange-100 text-orange-700'
  if (subject === 'Technology') return 'bg-cyan-100 text-cyan-700'
  if (subject === 'Sports' || subject === 'Sports/Clubs') return 'bg-red-100 text-red-700'
  if (subject === 'Library') return 'bg-indigo-100 text-indigo-700'
  return 'bg-gray-100 text-gray-700'
}

export default function StudentTimetable() {
  const { student } = useStudent()

  if (!student) return null

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const todaySchedule = timetable[today as keyof typeof timetable] || timetable['Monday']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <Calendar size={28} className="text-accent-gold" />
          Class Timetable
        </h1>
        <p className="text-gray-500 mt-1">{student.grade} - Class {student.class}</p>
      </div>

      {/* Today&apos;s Schedule */}
      <div className="bg-gradient-to-r from-primary-950 to-primary-800 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={20} className="text-accent-gold" />
          <h2 className="font-semibold">Today&apos;s Schedule ({today})</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {todaySchedule.slice(1, 6).map((slot, i) => (
            <div key={i} className="bg-white/10 rounded-xl p-3">
              <p className="text-xs text-white/60">{slot.time}</p>
              <p className="font-semibold text-sm mt-1">{slot.subject}</p>
              <p className="text-xs text-accent-gold">{slot.room}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Full Timetable */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
            <BookOpen size={20} className="text-accent-gold" />
            Weekly Timetable
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600 w-32">Time</th>
                {days.map(day => (
                  <th key={day} className={`text-center py-4 px-4 text-sm font-semibold ${day === today ? 'text-primary-950 bg-primary-50' : 'text-gray-600'}`}>
                    {day}
                    {day === today && <span className="ml-2 text-xs text-accent-gold">(Today)</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timetable['Monday'].map((_, slotIndex) => (
                <tr key={slotIndex} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm text-gray-600 font-medium">
                    {timetable['Monday'][slotIndex].time}
                  </td>
                  {days.map(day => {
                    const slot = timetable[day][slotIndex]
                    return (
                      <td key={day} className={`py-2 px-2 ${day === today ? 'bg-primary-50/50' : ''}`}>
                        <div className={`rounded-lg p-2 text-center ${getSubjectColor(slot.subject)}`}>
                          <p className="font-semibold text-sm">{slot.subject}</p>
                          {slot.room !== '-' && (
                            <p className="text-xs opacity-75 mt-0.5">{slot.room}</p>
                          )}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-primary-950 mb-4 flex items-center gap-2">
          <Info size={18} className="text-accent-gold" />
          Subject Colors
        </h3>
        <div className="flex flex-wrap gap-3">
          {[
            { subject: 'Mathematics', color: 'bg-blue-100 text-blue-700' },
            { subject: 'English', color: 'bg-emerald-100 text-emerald-700' },
            { subject: 'Science', color: 'bg-violet-100 text-violet-700' },
            { subject: 'Social Studies', color: 'bg-amber-100 text-amber-700' },
            { subject: 'Zambian Languages', color: 'bg-pink-100 text-pink-700' },
            { subject: 'Creative Arts', color: 'bg-orange-100 text-orange-700' },
            { subject: 'Technology', color: 'bg-cyan-100 text-cyan-700' },
            { subject: 'Sports/Clubs', color: 'bg-red-100 text-red-700' },
            { subject: 'Library', color: 'bg-indigo-100 text-indigo-700' },
          ].map((item) => (
            <span key={item.subject} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${item.color}`}>
              {item.subject}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
