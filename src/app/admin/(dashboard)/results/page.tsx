'use client'

import { useState } from 'react'
import {
  FileText,
  Search,
  Plus,
  Upload,
  Download,
  Eye,
  Edit,
  Trash2,
  Filter,
  ChevronDown,
  X,
  Check,
  AlertCircle,
} from 'lucide-react'

type Result = {
  id: string
  studentId: string
  studentName: string
  grade: string
  class: string
  term: string
  year: string
  subjects: { name: string; score: number; grade: string }[]
  average: number
  position: number
  totalStudents: number
  remarks: string
  published: boolean
}

const mockResults: Result[] = [
  {
    id: '1',
    studentId: 'NAH2026001',
    studentName: 'David Mwamba',
    grade: 'Grade 7',
    class: 'A',
    term: 'Term 1',
    year: '2026',
    subjects: [
      { name: 'Mathematics', score: 85, grade: 'A' },
      { name: 'English', score: 78, grade: 'B' },
      { name: 'Science', score: 92, grade: 'A' },
      { name: 'Social Studies', score: 74, grade: 'B' },
      { name: 'Zambian Languages', score: 88, grade: 'A' },
    ],
    average: 83.4,
    position: 3,
    totalStudents: 45,
    remarks: 'Excellent performance. Keep it up!',
    published: true,
  },
  {
    id: '2',
    studentId: 'NAH2026002',
    studentName: 'Sarah Banda',
    grade: 'Grade 7',
    class: 'B',
    term: 'Term 1',
    year: '2026',
    subjects: [
      { name: 'Mathematics', score: 72, grade: 'B' },
      { name: 'English', score: 88, grade: 'A' },
      { name: 'Science', score: 76, grade: 'B' },
      { name: 'Social Studies', score: 82, grade: 'A' },
      { name: 'Zambian Languages', score: 90, grade: 'A' },
    ],
    average: 81.6,
    position: 5,
    totalStudents: 42,
    remarks: 'Good performance. Work on Mathematics.',
    published: true,
  },
  {
    id: '3',
    studentId: 'NAH2025015',
    studentName: 'Michael Zulu',
    grade: 'Grade 8',
    class: 'A',
    term: 'Term 1',
    year: '2026',
    subjects: [
      { name: 'Mathematics', score: 95, grade: 'A' },
      { name: 'English', score: 89, grade: 'A' },
      { name: 'Science', score: 91, grade: 'A' },
      { name: 'Social Studies', score: 87, grade: 'A' },
      { name: 'Zambian Languages', score: 85, grade: 'A' },
    ],
    average: 89.4,
    position: 1,
    totalStudents: 40,
    remarks: 'Outstanding performance!',
    published: false,
  },
]

export default function ResultsPage() {
  const [results, setResults] = useState<Result[]>(mockResults)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterGrade, setFilterGrade] = useState('')
  const [filterTerm, setFilterTerm] = useState('')
  const [filterPublished, setFilterPublished] = useState('')
  const [showViewModal, setShowViewModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedResult, setSelectedResult] = useState<Result | null>(null)

  const filteredResults = results.filter(result => {
    const matchesSearch = 
      result.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = !filterGrade || result.grade === filterGrade
    const matchesTerm = !filterTerm || result.term === filterTerm
    const matchesPublished = filterPublished === '' || 
      (filterPublished === 'published' && result.published) ||
      (filterPublished === 'draft' && !result.published)
    return matchesSearch && matchesGrade && matchesTerm && matchesPublished
  })

  const togglePublish = (id: string) => {
    setResults(prev => prev.map(r => r.id === id ? { ...r, published: !r.published } : r))
  }

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9']

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'bg-emerald-100 text-emerald-700'
      case 'B': return 'bg-blue-100 text-blue-700'
      case 'C': return 'bg-amber-100 text-amber-700'
      case 'D': return 'bg-orange-100 text-orange-700'
      default: return 'bg-red-100 text-red-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <FileText size={28} className="text-accent-gold" />
            Results Management
          </h1>
          <p className="text-gray-500 mt-1">Upload and manage student results</p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <Upload size={18} />
            Bulk Upload
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors font-medium"
          >
            <Plus size={20} />
            Add Result
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <p className="text-sm text-gray-500">Total Results</p>
          <p className="text-2xl font-bold text-primary-950 mt-1">{results.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <p className="text-sm text-gray-500">Published</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{results.filter(r => r.published).length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <p className="text-sm text-gray-500">Draft</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{results.filter(r => !r.published).length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <p className="text-sm text-gray-500">Avg. Score</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">
            {(results.reduce((acc, r) => acc + r.average, 0) / results.length).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by student name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Grades</option>
            {grades.map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
          <select
            value={filterTerm}
            onChange={(e) => setFilterTerm(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Terms</option>
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Term 3">Term 3</option>
          </select>
          <select
            value={filterPublished}
            onChange={(e) => setFilterPublished(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Student</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Grade/Class</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Term</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Average</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Position</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredResults.map((result) => (
                <tr key={result.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-primary-950">{result.studentName}</p>
                      <p className="text-sm text-gray-500">{result.studentId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{result.grade} - {result.class}</td>
                  <td className="py-4 px-6 text-gray-600">{result.term} {result.year}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      result.average >= 80 ? 'bg-emerald-100 text-emerald-700' :
                      result.average >= 60 ? 'bg-blue-100 text-blue-700' :
                      result.average >= 50 ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {result.average.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{result.position} / {result.totalStudents}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      result.published ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {result.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setSelectedResult(result); setShowViewModal(true) }}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => togglePublish(result.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          result.published 
                            ? 'text-amber-600 hover:bg-amber-50' 
                            : 'text-emerald-600 hover:bg-emerald-50'
                        }`}
                      >
                        {result.published ? <X size={18} /> : <Check size={18} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Result Modal */}
      {showViewModal && selectedResult && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-primary-950">Result Details</h2>
                <p className="text-sm text-gray-500">{selectedResult.term} {selectedResult.year}</p>
              </div>
              <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Student Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-950 font-bold text-xl">
                    {selectedResult.studentName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary-950">{selectedResult.studentName}</h3>
                    <p className="text-gray-500">{selectedResult.studentId} • {selectedResult.grade} {selectedResult.class}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary-950">{selectedResult.average.toFixed(1)}%</p>
                  <p className="text-gray-500">Position: {selectedResult.position}/{selectedResult.totalStudents}</p>
                </div>
              </div>

              {/* Subjects */}
              <div>
                <h4 className="font-semibold text-primary-950 mb-3">Subject Results</h4>
                <div className="space-y-2">
                  {selectedResult.subjects.map((subject, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="font-medium text-gray-700">{subject.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-600">{subject.score}%</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getGradeColor(subject.grade)}`}>
                          {subject.grade}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <p className="text-sm text-blue-600 font-medium mb-1">Teacher&apos;s Remarks</p>
                <p className="text-blue-800">{selectedResult.remarks}</p>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-between">
              <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2">
                <Download size={18} />
                Download Report Card
              </button>
              <div className="flex gap-3">
                <button onClick={() => setShowViewModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                  Close
                </button>
                <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                  Edit Result
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Result Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Add New Result</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                  <input type="text" placeholder="NAH2026001" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                    <option value="Term 1">Term 1</option>
                    <option value="Term 2">Term 2</option>
                    <option value="Term 3">Term 3</option>
                  </select>
                </div>
              </div>
              
              <h4 className="font-semibold text-primary-950 pt-4">Subject Scores</h4>
              {['Mathematics', 'English', 'Science', 'Social Studies', 'Zambian Languages'].map((subject) => (
                <div key={subject} className="flex items-center gap-4">
                  <label className="w-40 text-sm font-medium text-gray-700">{subject}</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="100" 
                    placeholder="Score" 
                    className="flex-1 px-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                  />
                </div>
              ))}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                <textarea 
                  rows={3}
                  placeholder="Add remarks..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
                />
              </div>
            </form>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Cancel
              </button>
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                Save Result
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
