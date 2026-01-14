'use client'

import { useState } from 'react'
import {
  GraduationCap,
  Search,
  Eye,
  Check,
  X,
  Clock,
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  Filter,
  Calendar,
  User,
  Phone,
  Mail,
  AlertCircle,
} from 'lucide-react'

type Enrollment = {
  id: string
  applicationId: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  grade: string
  previousSchool: string
  parentName: string
  parentPhone: string
  parentEmail: string
  status: 'pending' | 'approved' | 'rejected' | 'waitlisted'
  applicationDate: string
  medicalConditions: string
  notes: string
}

const mockEnrollments: Enrollment[] = [
  { id: '1', applicationId: 'APP-2026-0001', firstName: 'John', lastName: 'Doe', dateOfBirth: '2015-05-10', gender: 'Male', grade: 'Grade 4', previousSchool: 'ABC Primary', parentName: 'James Doe', parentPhone: '+260 97 111 2222', parentEmail: 'james.doe@email.com', status: 'pending', applicationDate: '2026-01-14', medicalConditions: 'None', notes: '' },
  { id: '2', applicationId: 'APP-2026-0002', firstName: 'Emma', lastName: 'Smith', dateOfBirth: '2016-08-22', gender: 'Female', grade: 'Grade 3', previousSchool: 'Little Stars', parentName: 'Michael Smith', parentPhone: '+260 96 222 3333', parentEmail: 'm.smith@email.com', status: 'pending', applicationDate: '2026-01-13', medicalConditions: 'Mild asthma', notes: '' },
  { id: '3', applicationId: 'APP-2026-0003', firstName: 'Peter', lastName: 'Mwale', dateOfBirth: '2014-03-15', gender: 'Male', grade: 'Grade 5', previousSchool: 'Sunrise Academy', parentName: 'Robert Mwale', parentPhone: '+260 95 333 4444', parentEmail: 'r.mwale@email.com', status: 'approved', applicationDate: '2026-01-12', medicalConditions: 'None', notes: 'Excellent academic records' },
  { id: '4', applicationId: 'APP-2026-0004', firstName: 'Mary', lastName: 'Banda', dateOfBirth: '2015-11-28', gender: 'Female', grade: 'Grade 4', previousSchool: 'Good Hope School', parentName: 'David Banda', parentPhone: '+260 97 444 5555', parentEmail: 'd.banda@email.com', status: 'rejected', applicationDate: '2026-01-11', medicalConditions: 'None', notes: 'Incomplete documentation' },
  { id: '5', applicationId: 'APP-2026-0005', firstName: 'Samuel', lastName: 'Phiri', dateOfBirth: '2013-07-05', gender: 'Male', grade: 'Grade 6', previousSchool: 'Victory School', parentName: 'Charles Phiri', parentPhone: '+260 96 555 6666', parentEmail: 'c.phiri@email.com', status: 'waitlisted', applicationDate: '2026-01-10', medicalConditions: 'None', notes: 'Grade 6 is full' },
  { id: '6', applicationId: 'APP-2026-0006', firstName: 'Grace', lastName: 'Tembo', dateOfBirth: '2016-01-18', gender: 'Female', grade: 'Grade 3', previousSchool: 'New Dawn Academy', parentName: 'Joseph Tembo', parentPhone: '+260 95 666 7777', parentEmail: 'j.tembo@email.com', status: 'pending', applicationDate: '2026-01-10', medicalConditions: 'Allergies to peanuts', notes: '' },
]

export default function EnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>(mockEnrollments)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterGrade, setFilterGrade] = useState('')
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredEnrollments = enrollments.filter(enrollment => {
    const matchesSearch = 
      enrollment.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      enrollment.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      enrollment.applicationId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !filterStatus || enrollment.status === filterStatus
    const matchesGrade = !filterGrade || enrollment.grade === filterGrade
    return matchesSearch && matchesStatus && matchesGrade
  })

  const stats = {
    total: enrollments.length,
    pending: enrollments.filter(e => e.status === 'pending').length,
    approved: enrollments.filter(e => e.status === 'approved').length,
    rejected: enrollments.filter(e => e.status === 'rejected').length,
  }

  const handleStatusChange = (id: string, newStatus: Enrollment['status']) => {
    setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e))
    setShowViewModal(false)
  }

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <GraduationCap size={28} className="text-accent-gold" />
          Enrollment Applications
        </h1>
        <p className="text-gray-500 mt-1">Review and manage student applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-950">{stats.total}</p>
              <p className="text-sm text-gray-500">Total</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Clock size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
              <p className="text-sm text-gray-500">Pending</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Check size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-600">{stats.approved}</p>
              <p className="text-sm text-gray-500">Approved</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <X size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
              <p className="text-sm text-gray-500">Rejected</p>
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
              placeholder="Search by name or application ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="waitlisted">Waitlisted</option>
          </select>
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
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Applicant</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Application ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Grade</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEnrollments.map((enrollment) => (
                <tr key={enrollment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-950 font-semibold">
                        {enrollment.firstName[0]}{enrollment.lastName[0]}
                      </div>
                      <div>
                        <p className="font-medium text-primary-950">{enrollment.firstName} {enrollment.lastName}</p>
                        <p className="text-sm text-gray-500">{enrollment.parentName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-mono text-sm">{enrollment.applicationId}</td>
                  <td className="py-4 px-6 text-gray-900">{enrollment.grade}</td>
                  <td className="py-4 px-6 text-gray-600">{enrollment.applicationDate}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      enrollment.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      enrollment.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                      enrollment.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {enrollment.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setSelectedEnrollment(enrollment); setShowViewModal(true) }}
                        className="px-3 py-1.5 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        Review
                      </button>
                      {enrollment.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusChange(enrollment.id, 'approved')}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            onClick={() => handleStatusChange(enrollment.id, 'rejected')}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View/Review Modal */}
      {showViewModal && selectedEnrollment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-primary-950">Application Review</h2>
                <p className="text-sm text-gray-500">{selectedEnrollment.applicationId}</p>
              </div>
              <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Status Banner */}
              <div className={`p-4 rounded-xl flex items-center gap-3 ${
                selectedEnrollment.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                selectedEnrollment.status === 'approved' ? 'bg-emerald-50 text-emerald-700' :
                selectedEnrollment.status === 'rejected' ? 'bg-red-50 text-red-700' :
                'bg-blue-50 text-blue-700'
              }`}>
                {selectedEnrollment.status === 'pending' && <Clock size={20} />}
                {selectedEnrollment.status === 'approved' && <Check size={20} />}
                {selectedEnrollment.status === 'rejected' && <X size={20} />}
                <span className="font-medium capitalize">Status: {selectedEnrollment.status}</span>
              </div>

              {/* Student Info */}
              <div>
                <h3 className="font-semibold text-primary-950 mb-3 flex items-center gap-2">
                  <User size={18} className="text-accent-gold" />
                  Student Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-medium text-primary-950">{selectedEnrollment.firstName} {selectedEnrollment.lastName}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-500">Date of Birth</p>
                    <p className="font-medium text-primary-950">{selectedEnrollment.dateOfBirth}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-500">Gender</p>
                    <p className="font-medium text-primary-950">{selectedEnrollment.gender}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-500">Applying For</p>
                    <p className="font-medium text-primary-950">{selectedEnrollment.grade}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl col-span-2">
                    <p className="text-sm text-gray-500">Previous School</p>
                    <p className="font-medium text-primary-950">{selectedEnrollment.previousSchool}</p>
                  </div>
                </div>
              </div>

              {/* Parent Info */}
              <div>
                <h3 className="font-semibold text-primary-950 mb-3">Parent/Guardian Information</h3>
                <div className="p-4 bg-gray-50 rounded-xl space-y-2">
                  <p className="font-medium text-primary-950">{selectedEnrollment.parentName}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1"><Phone size={14} /> {selectedEnrollment.parentPhone}</span>
                    <span className="flex items-center gap-1"><Mail size={14} /> {selectedEnrollment.parentEmail}</span>
                  </div>
                </div>
              </div>

              {/* Medical Info */}
              {selectedEnrollment.medicalConditions && selectedEnrollment.medicalConditions !== 'None' && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                  <div className="flex items-center gap-2 text-amber-700 mb-2">
                    <AlertCircle size={18} />
                    <span className="font-medium">Medical Conditions</span>
                  </div>
                  <p className="text-amber-800">{selectedEnrollment.medicalConditions}</p>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notes</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
                  rows={3}
                  placeholder="Add notes about this application..."
                  defaultValue={selectedEnrollment.notes}
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between gap-4">
              <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center justify-center gap-2">
                <Download size={18} />
                Download Application
              </button>
              <div className="flex gap-3">
                {selectedEnrollment.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleStatusChange(selectedEnrollment.id, 'waitlisted')}
                      className="px-4 py-2 border border-blue-200 text-blue-600 rounded-xl hover:bg-blue-50"
                    >
                      Waitlist
                    </button>
                    <button
                      onClick={() => handleStatusChange(selectedEnrollment.id, 'rejected')}
                      className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleStatusChange(selectedEnrollment.id, 'approved')}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700"
                    >
                      Approve
                    </button>
                  </>
                )}
                {selectedEnrollment.status !== 'pending' && (
                  <button onClick={() => setShowViewModal(false)} className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
