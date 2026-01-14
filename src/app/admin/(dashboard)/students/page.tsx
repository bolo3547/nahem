'use client'

import { useState } from 'react'
import {
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  MoreVertical,
  GraduationCap,
  Phone,
  Mail,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

type Student = {
  id: string
  studentId: string
  firstName: string
  lastName: string
  grade: string
  class: string
  gender: string
  dateOfBirth: string
  parentName: string
  parentPhone: string
  parentEmail: string
  status: 'active' | 'suspended' | 'graduated'
  admissionDate: string
}

const mockStudents: Student[] = [
  { id: '1', studentId: 'NAH2026001', firstName: 'David', lastName: 'Mwamba', grade: 'Grade 7', class: 'A', gender: 'Male', dateOfBirth: '2012-03-15', parentName: 'John Mwamba', parentPhone: '+260 97 123 4567', parentEmail: 'j.mwamba@email.com', status: 'active', admissionDate: '2023-01-10' },
  { id: '2', studentId: 'NAH2026002', firstName: 'Sarah', lastName: 'Banda', grade: 'Grade 7', class: 'B', gender: 'Female', dateOfBirth: '2012-06-22', parentName: 'Peter Banda', parentPhone: '+260 96 234 5678', parentEmail: 'p.banda@email.com', status: 'active', admissionDate: '2023-01-10' },
  { id: '3', studentId: 'NAH2025015', firstName: 'Michael', lastName: 'Zulu', grade: 'Grade 8', class: 'A', gender: 'Male', dateOfBirth: '2011-09-08', parentName: 'James Zulu', parentPhone: '+260 95 345 6789', parentEmail: 'j.zulu@email.com', status: 'active', admissionDate: '2022-01-15' },
  { id: '4', studentId: 'NAH2025020', firstName: 'Grace', lastName: 'Phiri', grade: 'Grade 6', class: 'A', gender: 'Female', dateOfBirth: '2013-01-30', parentName: 'Mary Phiri', parentPhone: '+260 97 456 7890', parentEmail: 'm.phiri@email.com', status: 'active', admissionDate: '2022-01-15' },
  { id: '5', studentId: 'NAH2024008', firstName: 'Joseph', lastName: 'Tembo', grade: 'Grade 9', class: 'B', gender: 'Male', dateOfBirth: '2010-11-12', parentName: 'Robert Tembo', parentPhone: '+260 96 567 8901', parentEmail: 'r.tembo@email.com', status: 'active', admissionDate: '2021-01-12' },
  { id: '6', studentId: 'NAH2024012', firstName: 'Esther', lastName: 'Chipata', grade: 'Grade 5', class: 'A', gender: 'Female', dateOfBirth: '2014-04-18', parentName: 'Daniel Chipata', parentPhone: '+260 95 678 9012', parentEmail: 'd.chipata@email.com', status: 'suspended', admissionDate: '2021-01-12' },
  { id: '7', studentId: 'NAH2023005', firstName: 'Andrew', lastName: 'Lungu', grade: 'Grade 9', class: 'A', gender: 'Male', dateOfBirth: '2010-07-25', parentName: 'Charles Lungu', parentPhone: '+260 97 789 0123', parentEmail: 'c.lungu@email.com', status: 'graduated', admissionDate: '2020-01-10' },
  { id: '8', studentId: 'NAH2026005', firstName: 'Chanda', lastName: 'Mutale', grade: 'Grade 4', class: 'B', gender: 'Female', dateOfBirth: '2015-12-03', parentName: 'Patrick Mutale', parentPhone: '+260 96 890 1234', parentEmail: 'p.mutale@email.com', status: 'active', admissionDate: '2023-01-10' },
]

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(mockStudents)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterGrade, setFilterGrade] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = !filterGrade || student.grade === filterGrade
    const matchesStatus = !filterStatus || student.status === filterStatus
    return matchesSearch && matchesGrade && matchesStatus
  })

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <Users size={28} className="text-accent-gold" />
            Student Management
          </h1>
          <p className="text-gray-500 mt-1">{filteredStudents.length} students found</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors font-medium"
        >
          <Plus size={20} />
          Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or student ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          >
            <option value="">All Grades</option>
            {grades.map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="graduated">Graduated</option>
          </select>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Student</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Student ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Grade</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Parent</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-950 font-semibold">
                        {student.firstName[0]}{student.lastName[0]}
                      </div>
                      <div>
                        <p className="font-medium text-primary-950">{student.firstName} {student.lastName}</p>
                        <p className="text-sm text-gray-500">{student.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-mono">{student.studentId}</td>
                  <td className="py-4 px-6">
                    <span className="text-gray-900">{student.grade}</span>
                    <span className="text-gray-500 ml-1">({student.class})</span>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-gray-900">{student.parentName}</p>
                    <p className="text-sm text-gray-500">{student.parentPhone}</p>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.status === 'active' 
                        ? 'bg-emerald-100 text-emerald-700'
                        : student.status === 'suspended'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setSelectedStudent(student); setShowViewModal(true) }}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredStudents.length)} of {filteredStudents.length} students
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-primary-950 text-white'
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* View Student Modal */}
      {showViewModal && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Student Details</h2>
              <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-950 font-bold text-2xl">
                  {selectedStudent.firstName[0]}{selectedStudent.lastName[0]}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary-950">{selectedStudent.firstName} {selectedStudent.lastName}</h3>
                  <p className="text-gray-500">{selectedStudent.studentId}</p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                    selectedStudent.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {selectedStudent.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Grade &amp; Class</p>
                  <p className="font-semibold text-primary-950">{selectedStudent.grade} - {selectedStudent.class}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Gender</p>
                  <p className="font-semibold text-primary-950">{selectedStudent.gender}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Date of Birth</p>
                  <p className="font-semibold text-primary-950">{selectedStudent.dateOfBirth}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Admission Date</p>
                  <p className="font-semibold text-primary-950">{selectedStudent.admissionDate}</p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500 mb-2">Parent/Guardian</p>
                <p className="font-semibold text-primary-950">{selectedStudent.parentName}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                  <span className="flex items-center gap-1"><Phone size={14} /> {selectedStudent.parentPhone}</span>
                  <span className="flex items-center gap-1"><Mail size={14} /> {selectedStudent.parentEmail}</span>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowViewModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Close
              </button>
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                Edit Student
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Add New Student</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  <input type="date" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                    {grades.map(grade => <option key={grade} value={grade}>{grade}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>
              </div>
              <hr className="my-4" />
              <h3 className="font-semibold text-primary-950">Parent/Guardian Information</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Parent Name</label>
                <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none" />
                </div>
              </div>
            </form>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Cancel
              </button>
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                Add Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
