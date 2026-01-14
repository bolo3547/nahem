'use client'

import { useState } from 'react'
import { PageHero } from '@/components/ui'
import { useAdmin } from '@/context/AdminContext'
import type { StudentResult } from '@/types/admin'
import {
  GraduationCap,
  Search,
  User,
  FileText,
  Award,
  Lock,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  X,
} from 'lucide-react'

function calculateGrade(percentage: number): string {
  if (percentage >= 80) return 'A'
  if (percentage >= 70) return 'B+'
  if (percentage >= 60) return 'B'
  if (percentage >= 50) return 'C+'
  if (percentage >= 40) return 'C'
  if (percentage >= 30) return 'D'
  return 'E'
}

function getGradeColor(grade: string) {
  switch (grade) {
    case 'A': return 'text-green-600 bg-green-100'
    case 'B+': return 'text-blue-600 bg-blue-100'
    case 'B': return 'text-blue-500 bg-blue-50'
    case 'C+': return 'text-amber-600 bg-amber-100'
    case 'C': return 'text-amber-500 bg-amber-50'
    case 'D': return 'text-orange-600 bg-orange-100'
    default: return 'text-red-600 bg-red-100'
  }
}

export default function PortalPage() {
  const { results } = useAdmin()
  const [studentId, setStudentId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [studentResults, setStudentResults] = useState<StudentResult[]>([])
  const [selectedResult, setSelectedResult] = useState<StudentResult | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Find results for this student
    const found = results.filter((r) => r.studentId.toLowerCase() === studentId.toLowerCase())
    
    if (found.length > 0) {
      setStudentResults(found)
      setIsLoggedIn(true)
    } else {
      setError('No results found for this Student ID. Please check and try again.')
    }
    
    setIsLoading(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setStudentId('')
    setStudentResults([])
    setSelectedResult(null)
  }

  return (
    <>
      <PageHero
        badge="Student Portal"
        badgeIcon={GraduationCap}
        title="Check Your"
        highlightedText="Academic Results"
        description="Access your academic performance reports, view your grades, and track your progress throughout the academic year."
      />

      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          {!isLoggedIn ? (
            /* Login Form */
            <div className="max-w-md mx-auto">
              <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/25">
                    <Lock size={32} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Login</h2>
                  <p className="text-gray-600">Enter your Student ID to access your results</p>
                </div>

                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                    <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Student ID <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="e.g., STU001"
                        className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !studentId}
                    className="w-full py-3.5 px-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary-500/25"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Checking...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Search size={20} />
                        View My Results
                      </span>
                    )}
                  </button>
                </form>

                {/* Demo Hint */}
                <div className="mt-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
                  <p className="text-xs text-primary-700 font-medium mb-1">Demo Student ID:</p>
                  <p className="text-sm text-primary-600">Try: <span className="font-mono font-bold">STU001</span></p>
                </div>
              </div>
            </div>
          ) : (
            /* Results Dashboard */
            <div className="max-w-4xl mx-auto">
              {/* Student Header */}
              <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-6 md:p-8 mb-8 text-white">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                      <User size={32} />
                    </div>
                    <div>
                      <p className="text-primary-200 text-sm mb-1">Welcome back</p>
                      <h2 className="text-2xl font-bold">{studentResults[0]?.studentName}</h2>
                      <p className="text-primary-200">Student ID: {studentResults[0]?.studentId}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>

              {/* Results List */}
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <FileText size={24} className="text-primary-600" />
                    Academic Reports
                  </h3>
                  <p className="text-gray-600 mt-1">Select a term to view your detailed results</p>
                </div>

                <div className="divide-y divide-gray-50">
                  {studentResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => setSelectedResult(result)}
                      className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                            <BookOpen size={24} className="text-primary-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {result.term} {result.year}
                            </h4>
                            <p className="text-gray-500">{result.grade}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${getGradeColor(calculateGrade(result.averagePercentage))}`}>
                            {result.averagePercentage}%
                          </span>
                          <p className="text-sm text-gray-500 mt-1">
                            Position: {result.position}/{result.totalStudents}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Result Detail Modal */}
      {selectedResult && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Academic Report Card</h2>
                  <p className="text-primary-200">
                    {selectedResult.term} {selectedResult.year} • {selectedResult.grade}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedResult(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Student Summary */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                    {selectedResult.studentName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{selectedResult.studentName}</h3>
                    <p className="text-sm text-gray-500">{selectedResult.studentId}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    <Award size={18} className="text-amber-500" />
                    <span className="font-bold text-gray-900">
                      Position: {selectedResult.position}/{selectedResult.totalStudents}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(calculateGrade(selectedResult.averagePercentage))}`}>
                    Average: {selectedResult.averagePercentage}%
                  </span>
                </div>
              </div>

              {/* Subject Results */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">Subject Performance</h4>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Subject</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Marks</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Grade</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedResult.subjects.map((subject, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">{subject.name}</td>
                          <td className="px-4 py-3 text-center text-gray-700">
                            {subject.marks}/{subject.maxMarks}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(subject.grade)}`}>
                              {subject.grade}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">{subject.teacherRemarks || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-primary-50">
                      <tr>
                        <td className="px-4 py-3 font-bold text-gray-900">Total</td>
                        <td className="px-4 py-3 text-center font-bold text-gray-900">
                          {selectedResult.totalMarks}/{selectedResult.subjects.reduce((sum, s) => sum + s.maxMarks, 0)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(calculateGrade(selectedResult.averagePercentage))}`}>
                            {calculateGrade(selectedResult.averagePercentage)}
                          </span>
                        </td>
                        <td className="px-4 py-3"></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Comments */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <h4 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    Teacher&apos;s Comment
                  </h4>
                  <p className="text-blue-700">{selectedResult.teacherComment || 'No comment'}</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                  <h4 className="text-sm font-semibold text-purple-800 mb-2 flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    Principal&apos;s Comment
                  </h4>
                  <p className="text-purple-700">{selectedResult.principalComment || 'No comment'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
