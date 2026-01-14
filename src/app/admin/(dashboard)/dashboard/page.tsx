'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Users,
  GraduationCap,
  DollarSign,
  FileText,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Calendar,
  Bell,
  MessageSquare,
} from 'lucide-react'

type Admin = {
  id: string
  username: string
  name: string
  email: string
  role: string
}

export default function AdminDashboard() {
  const [admin, setAdmin] = useState<Admin | null>(null)

  useEffect(() => {
    const savedAdmin = localStorage.getItem('adminSession')
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin))
    }
  }, [])

  const stats = [
    {
      label: 'Total Students',
      value: '847',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      label: 'New Enrollments',
      value: '23',
      change: '+5',
      trend: 'up',
      icon: GraduationCap,
      color: 'bg-emerald-500',
    },
    {
      label: 'Fee Collection',
      value: 'K 245,000',
      change: '+18%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-amber-500',
    },
    {
      label: 'Pending Results',
      value: '12',
      change: '-3',
      trend: 'down',
      icon: FileText,
      color: 'bg-violet-500',
    },
  ]

  const recentEnrollments = [
    { id: 1, name: 'John Mwamba', grade: 'Grade 7', date: '2026-01-14', status: 'pending' },
    { id: 2, name: 'Sarah Banda', grade: 'Grade 5', date: '2026-01-13', status: 'approved' },
    { id: 3, name: 'Peter Zulu', grade: 'Grade 8', date: '2026-01-13', status: 'pending' },
    { id: 4, name: 'Mary Phiri', grade: 'Grade 6', date: '2026-01-12', status: 'approved' },
    { id: 5, name: 'David Tembo', grade: 'Grade 4', date: '2026-01-12', status: 'rejected' },
  ]

  const recentMessages = [
    { id: 1, from: 'Mrs. Mwamba', subject: 'Fee Payment Query', time: '10 min ago', unread: true },
    { id: 2, from: 'Mr. Banda', subject: 'Student Progress Report', time: '1 hour ago', unread: true },
    { id: 3, from: 'Parent Portal', subject: 'New Registration', time: '2 hours ago', unread: false },
  ]

  const upcomingEvents = [
    { id: 1, title: 'Staff Meeting', date: 'Jan 15, 2026', time: '9:00 AM' },
    { id: 2, title: 'Parent-Teacher Conference', date: 'Jan 20, 2026', time: '2:00 PM' },
    { id: 3, title: 'Term 1 Exams Begin', date: 'Mar 10, 2026', time: 'All Day' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, {admin?.name || 'Administrator'}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-primary-950 mt-1">{stat.value}</p>
                <div className={`flex items-center gap-1 mt-2 text-sm ${
                  stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {stat.change}
                </div>
              </div>
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Enrollments */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
              <GraduationCap size={20} className="text-accent-gold" />
              Recent Enrollments
            </h2>
            <Link href="/admin/enrollments" className="text-sm text-primary-600 hover:text-primary-800 font-medium flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentEnrollments.map((enrollment) => (
              <div key={enrollment.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-950 font-semibold">
                    {enrollment.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-primary-950">{enrollment.name}</p>
                    <p className="text-sm text-gray-500">{enrollment.grade}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-400">{enrollment.date}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    enrollment.status === 'approved' 
                      ? 'bg-emerald-100 text-emerald-700'
                      : enrollment.status === 'pending'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {enrollment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent Messages */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
                <MessageSquare size={20} className="text-accent-gold" />
                Messages
              </h2>
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">2 new</span>
            </div>
            <div className="divide-y divide-gray-100">
              {recentMessages.map((msg) => (
                <div key={msg.id} className={`p-4 hover:bg-gray-50 transition-colors ${msg.unread ? 'bg-blue-50/50' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className={`font-medium ${msg.unread ? 'text-primary-950' : 'text-gray-600'}`}>{msg.from}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{msg.subject}</p>
                    </div>
                    {msg.unread && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{msg.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
                <Calendar size={20} className="text-accent-gold" />
                Upcoming Events
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <p className="font-medium text-primary-950">{event.title}</p>
                  <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                    <Clock size={14} />
                    {event.date} • {event.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-primary-950 to-primary-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Add Student', icon: Users, href: '/admin/students' },
            { label: 'Post Results', icon: FileText, href: '/admin/results' },
            { label: 'Send Announcement', icon: Bell, href: '/admin/announcements' },
            { label: 'Manage Fees', icon: DollarSign, href: '/admin/fees' },
          ].map((action, i) => (
            <Link
              key={i}
              href={action.href}
              className="flex flex-col items-center gap-2 p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
            >
              <action.icon size={24} className="text-accent-gold" />
              <span className="text-sm text-white font-medium">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
