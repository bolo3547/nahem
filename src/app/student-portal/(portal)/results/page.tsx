'use client'

import { useState } from 'react'
import { useStudent } from '@/context/StudentContext'
import {
  FileText,
  Download,
  Filter,
  TrendingUp,
  Award,
  ChevronDown,
  Printer,
} from 'lucide-react'

export default function StudentResults() {
  const { student, results } = useStudent()
  const [selectedTerm, setSelectedTerm] = useState('all')
  const [selectedYear, setSelectedYear] = useState('all')

  if (!student) return null

  // Get unique terms and years
  const terms = Array.from(new Set(results.map(r => r.term)))
  const years = Array.from(new Set(results.map(r => r.year)))

  // Filter results
  const filteredResults = results.filter(r => {
    if (selectedTerm !== 'all' && r.term !== selectedTerm) return false
    if (selectedYear !== 'all' && r.year !== selectedYear) return false
    return true
  })

  // Calculate stats
  const totalScore = filteredResults.reduce((acc, r) => acc + r.score, 0)
  const averageScore = filteredResults.length > 0 ? Math.round(totalScore / filteredResults.length) : 0
  const highestScore = filteredResults.length > 0 ? Math.max(...filteredResults.map(r => r.score)) : 0
  const lowestScore = filteredResults.length > 0 ? Math.min(...filteredResults.map(r => r.score)) : 0

  const getGradeColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    if (score >= 60) return 'bg-blue-100 text-blue-700 border-blue-200'
    if (score >= 50) return 'bg-amber-100 text-amber-700 border-amber-200'
    return 'bg-red-100 text-red-700 border-red-200'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <FileText size={28} className="text-accent-gold" />
            My Results
          </h1>
          <p className="text-gray-500 mt-1">View your academic performance and grades</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all">
          <Printer size={18} />
          Print Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
            <TrendingUp size={20} className="text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-primary-950">{averageScore}%</p>
          <p className="text-gray-500 text-sm">Average Score</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-3">
            <Award size={20} className="text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-600">{highestScore}%</p>
          <p className="text-gray-500 text-sm">Highest Score</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-3">
            <TrendingUp size={20} className="text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-amber-600">{lowestScore}%</p>
          <p className="text-gray-500 text-sm">Lowest Score</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center mb-3">
            <FileText size={20} className="text-violet-600" />
          </div>
          <p className="text-2xl font-bold text-primary-950">{filteredResults.length}</p>
          <p className="text-gray-500 text-sm">Total Subjects</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Filter size={18} />
            <span className="font-medium">Filter:</span>
          </div>
          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="appearance-none bg-gray-100 rounded-lg px-4 py-2 pr-8 font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="appearance-none bg-gray-100 rounded-lg px-4 py-2 pr-8 font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Terms</option>
              {terms.map(term => (
                <option key={term} value={term}>{term}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Subject</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">Term</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">Score</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">Grade</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">Position</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">Class Avg</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.length > 0 ? (
                filteredResults.map((result) => (
                  <tr key={result.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <span className="font-semibold text-primary-950">{result.subject}</span>
                    </td>
                    <td className="py-4 px-6 text-center text-gray-600">{result.term} {result.year}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-xl font-bold text-primary-950">{result.score}%</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-block w-12 h-12 rounded-xl border-2 flex items-center justify-center font-bold text-lg ${getGradeColor(result.score)}`}>
                        {result.grade}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                        #{result.position}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center text-gray-600">{result.classAverage}%</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        result.remarks === 'Outstanding' ? 'bg-emerald-100 text-emerald-700' :
                        result.remarks === 'Excellent' ? 'bg-blue-100 text-blue-700' :
                        result.remarks === 'Very Good' ? 'bg-cyan-100 text-cyan-700' :
                        result.remarks === 'Good' ? 'bg-amber-100 text-amber-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {result.remarks}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500">
                    No results found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Footer */}
        {filteredResults.length > 0 && (
          <div className="bg-primary-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div>
                <span className="text-sm text-gray-600">Total Subjects:</span>
                <span className="ml-2 font-bold text-primary-950">{filteredResults.length}</span>
              </div>
              <div>
                <span className="text-sm text-gray-600">Average:</span>
                <span className="ml-2 font-bold text-primary-950">{averageScore}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Overall Grade:</span>
              <span className={`px-4 py-2 rounded-xl font-bold text-lg ${getGradeColor(averageScore)}`}>
                {averageScore >= 80 ? 'A' : averageScore >= 70 ? 'B+' : averageScore >= 60 ? 'B' : averageScore >= 50 ? 'C' : 'D'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Grade Key */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-primary-950 mb-4">Grading Scale</h3>
        <div className="flex flex-wrap gap-4">
          {[
            { grade: 'A+', range: '90-100%', color: 'bg-emerald-100 text-emerald-700' },
            { grade: 'A', range: '80-89%', color: 'bg-emerald-100 text-emerald-700' },
            { grade: 'B+', range: '70-79%', color: 'bg-blue-100 text-blue-700' },
            { grade: 'B', range: '60-69%', color: 'bg-blue-100 text-blue-700' },
            { grade: 'C', range: '50-59%', color: 'bg-amber-100 text-amber-700' },
            { grade: 'D', range: '40-49%', color: 'bg-orange-100 text-orange-700' },
            { grade: 'F', range: '0-39%', color: 'bg-red-100 text-red-700' },
          ].map((item) => (
            <div key={item.grade} className="flex items-center gap-2">
              <span className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${item.color}`}>
                {item.grade}
              </span>
              <span className="text-sm text-gray-600">{item.range}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
