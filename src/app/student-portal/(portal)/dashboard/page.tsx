'use client'

import Link from 'next/link'
import { useStudent } from '@/context/StudentContext'
import {
  FileText,
  Coins,
  Calendar,
  Bell,
  TrendingUp,
  Award,
  AlertCircle,
  ChevronRight,
  BookOpen,
  Clock,
  CheckCircle2,
} from 'lucide-react'

export default function StudentDashboard() {
  const { student, results, fees, announcements } = useStudent()

  if (!student) return null

  // Calculate stats
  const totalScore = results.reduce((acc, r) => acc + r.score, 0)
  const averageScore = results.length > 0 ? Math.round(totalScore / results.length) : 0
  const totalFees = fees.reduce((acc, f) => acc + f.amount, 0)
  const totalPaid = fees.reduce((acc, f) => acc + f.paid, 0)
  const feeBalance = totalFees - totalPaid

  const recentResults = results.slice(0, 4)
  const unpaidFees = fees.filter(f => f.status !== 'paid').slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-950 to-primary-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <p className="text-white/70 text-sm">Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'},</p>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">{student.firstName} {student.lastName}!</h1>
          <p className="text-white/70 mt-2">{student.grade} - Class {student.class} | Student ID: {student.studentId}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <TrendingUp size={24} className="text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-primary-950">{averageScore}%</p>
          <p className="text-gray-500 text-sm">Average Score</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
            <Award size={24} className="text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-primary-950">{results.filter(r => r.score >= 80).length}</p>
          <p className="text-gray-500 text-sm">A Grades</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-3">
            <Coins size={24} className="text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-primary-950">K{totalPaid.toLocaleString()}</p>
          <p className="text-gray-500 text-sm">Fees Paid</p>
        </div>
        <div className={`bg-white rounded-2xl p-5 shadow-sm border ${feeBalance > 0 ? 'border-red-200' : 'border-gray-100'}`}>
          <div className={`w-12 h-12 ${feeBalance > 0 ? 'bg-red-100' : 'bg-emerald-100'} rounded-xl flex items-center justify-center mb-3`}>
            {feeBalance > 0 ? <AlertCircle size={24} className="text-red-600" /> : <CheckCircle2 size={24} className="text-emerald-600" />}
          </div>
          <p className={`text-2xl font-bold ${feeBalance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>K{feeBalance.toLocaleString()}</p>
          <p className="text-gray-500 text-sm">Balance Due</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Results */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
              <FileText size={20} className="text-accent-gold" />
              Recent Results
            </h2>
            <Link href="/student-portal/results" className="text-sm text-primary-600 hover:text-primary-800 font-semibold flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          {recentResults.length > 0 ? (
            <div className="space-y-3">
              {recentResults.map((result) => (
                <div key={result.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                      result.score >= 80 ? 'bg-emerald-100 text-emerald-700' :
                      result.score >= 60 ? 'bg-blue-100 text-blue-700' :
                      result.score >= 50 ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {result.grade}
                    </div>
                    <div>
                      <p className="font-semibold text-primary-950">{result.subject}</p>
                      <p className="text-sm text-gray-500">{result.term} {result.year}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary-950">{result.score}%</p>
                    <p className="text-xs text-gray-500">Position: {result.position}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No results available yet.</p>
          )}
        </div>

        {/* Announcements */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
              <Bell size={20} className="text-accent-gold" />
              Announcements
            </h2>
            <Link href="/student-portal/announcements" className="text-sm text-primary-600 hover:text-primary-800 font-semibold">
              All
            </Link>
          </div>
          <div className="space-y-4">
            {announcements.slice(0, 3).map((item) => (
              <div key={item.id} className={`p-4 rounded-xl border-l-4 ${
                item.type === 'important' ? 'bg-red-50 border-red-500' :
                item.type === 'warning' ? 'bg-amber-50 border-amber-500' :
                'bg-blue-50 border-blue-500'
              }`}>
                <p className="font-semibold text-primary-950 text-sm">{item.title}</p>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">{item.message}</p>
                <p className="text-xs text-gray-400 mt-2">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fee Status */}
      {unpaidFees.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
              <Coins size={20} className="text-accent-gold" />
              Outstanding Fees
            </h2>
            <Link href="/student-portal/fees" className="text-sm text-primary-600 hover:text-primary-800 font-semibold flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Term</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Amount</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Balance</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {unpaidFees.map((fee) => (
                  <tr key={fee.id} className="border-b border-gray-50">
                    <td className="py-3 px-4 font-medium text-primary-950">{fee.description}</td>
                    <td className="py-3 px-4 text-gray-600">{fee.term} {fee.year}</td>
                    <td className="py-3 px-4 text-right">K{fee.amount.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right font-semibold text-red-600">K{fee.balance.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        fee.status === 'partial' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {fee.status === 'partial' ? 'Partial' : 'Unpaid'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { href: '/student-portal/results', icon: FileText, label: 'View Results', color: 'bg-blue-500' },
          { href: '/student-portal/fees', icon: Coins, label: 'Pay Fees', color: 'bg-emerald-500' },
          { href: '/student-portal/timetable', icon: Calendar, label: 'Timetable', color: 'bg-violet-500' },
          { href: '/student-portal/profile', icon: BookOpen, label: 'My Profile', color: 'bg-amber-500' },
        ].map((action, i) => (
          <Link
            key={i}
            href={action.href}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all group"
          >
            <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <action.icon size={24} className="text-white" />
            </div>
            <p className="font-semibold text-primary-950">{action.label}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
