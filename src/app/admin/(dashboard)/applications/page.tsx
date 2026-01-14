'use client'

import { useState, useEffect } from 'react'
import {
  Briefcase,
  Search,
  Eye,
  Check,
  X,
  Clock,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Calendar,
  FileText,
  Download,
  User,
  Filter,
  Trash2,
  MessageSquare,
} from 'lucide-react'

type TeacherApplication = {
  id: string
  fullName: string
  email: string
  phone: string
  address: string
  position: string
  qualification: string
  yearsExperience: string
  currentEmployer: string
  startDate: string
  coverLetter: string
  cvFileName: string | null
  certificatesFileName: string | null
  submittedAt: string
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired'
  adminNotes?: string
}

const positionLabels: Record<string, string> = {
  ece: 'ECE Teacher',
  primary: 'Primary School Teacher',
  secondary: 'Secondary School Teacher',
}

const mockApplications: TeacherApplication[] = [
  {
    id: '1',
    fullName: 'Mary Mulenga',
    email: 'mary.mulenga@email.com',
    phone: '+260 97 123 4567',
    address: 'Plot 123, Lusaka',
    position: 'primary',
    qualification: 'Primary Teaching Diploma',
    yearsExperience: '3-5',
    currentEmployer: 'Chongwe Primary School',
    startDate: '2026-02-01',
    coverLetter: 'Dear Hiring Committee,\n\nI am writing to express my interest in the Primary School Teacher position at Nahem Academy. With 4 years of experience teaching Grades 3-5, I have developed strong classroom management skills and a passion for helping young learners succeed.\n\nI am particularly drawn to Nahem Academy\'s commitment to quality education in rural communities, as I grew up in a similar environment and understand the unique challenges and opportunities...',
    cvFileName: 'mary_mulenga_cv.pdf',
    certificatesFileName: 'mary_certificates.pdf',
    submittedAt: '2026-01-10T14:30:00Z',
    status: 'pending',
  },
  {
    id: '2',
    fullName: 'Joseph Banda',
    email: 'joseph.banda@email.com',
    phone: '+260 96 234 5678',
    address: 'Mumbwa Town',
    position: 'secondary',
    qualification: 'Bachelor of Education',
    yearsExperience: '6-10',
    currentEmployer: 'Mumbwa Secondary School',
    startDate: '2026-03-01',
    coverLetter: 'Dear Sir/Madam,\n\nI wish to apply for the Secondary School Teacher position at Nahem Academy. I hold a Bachelor of Education degree specializing in Mathematics and Science, and I have been teaching these subjects for 7 years...',
    cvFileName: 'joseph_banda_cv.pdf',
    certificatesFileName: null,
    submittedAt: '2026-01-08T09:15:00Z',
    status: 'shortlisted',
  },
  {
    id: '3',
    fullName: 'Grace Tembo',
    email: 'grace.tembo@email.com',
    phone: '+260 95 345 6789',
    address: 'Kafue Road, Lusaka',
    position: 'ece',
    qualification: 'ECE Certificate/Diploma',
    yearsExperience: '1-2',
    currentEmployer: 'Little Stars Pre-School',
    startDate: '2026-01-20',
    coverLetter: 'To the Recruitment Team,\n\nI am excited to apply for the ECE Teacher position at Nahem Academy. As a passionate early childhood educator with experience in play-based learning methodologies...',
    cvFileName: 'grace_tembo_cv.pdf',
    certificatesFileName: 'grace_ece_cert.pdf',
    submittedAt: '2026-01-12T11:45:00Z',
    status: 'reviewed',
  },
]

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<TeacherApplication[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterPosition, setFilterPosition] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedApplication, setSelectedApplication] = useState<TeacherApplication | null>(null)

  useEffect(() => {
    // Load applications from localStorage
    const stored = localStorage.getItem('teacher_applications')
    if (stored) {
      const storedApps = JSON.parse(stored)
      // Merge with mock data for demo
      setApplications([...mockApplications, ...storedApps])
    } else {
      setApplications(mockApplications)
    }
  }, [])

  const filteredApplications = applications.filter(app => {
    const matchesSearch = 
      app.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPosition = !filterPosition || app.position === filterPosition
    const matchesStatus = !filterStatus || app.status === filterStatus
    return matchesSearch && matchesPosition && matchesStatus
  })

  const updateStatus = (id: string, newStatus: TeacherApplication['status']) => {
    setApplications(prev => 
      prev.map(app => app.id === id ? { ...app, status: newStatus } : app)
    )
    // Update localStorage
    const stored = localStorage.getItem('teacher_applications')
    if (stored) {
      const storedApps = JSON.parse(stored)
      const updated = storedApps.map((app: TeacherApplication) => 
        app.id === id ? { ...app, status: newStatus } : app
      )
      localStorage.setItem('teacher_applications', JSON.stringify(updated))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700'
      case 'reviewed': return 'bg-blue-100 text-blue-700'
      case 'shortlisted': return 'bg-emerald-100 text-emerald-700'
      case 'rejected': return 'bg-red-100 text-red-700'
      case 'hired': return 'bg-violet-100 text-violet-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    shortlisted: applications.filter(a => a.status === 'shortlisted').length,
    hired: applications.filter(a => a.status === 'hired').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <Briefcase size={28} className="text-accent-gold" />
            Teacher Applications
          </h1>
          <p className="text-gray-500 mt-1">Review and manage job applications</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Briefcase size={20} className="text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-xl font-bold text-primary-950">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Clock size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <p className="text-xl font-bold text-amber-600">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Check size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Shortlisted</p>
              <p className="text-xl font-bold text-emerald-600">{stats.shortlisted}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-lg">
              <GraduationCap size={20} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Hired</p>
              <p className="text-xl font-bold text-violet-600">{stats.hired}</p>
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
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterPosition}
            onChange={(e) => setFilterPosition(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Positions</option>
            <option value="ece">ECE Teacher</option>
            <option value="primary">Primary Teacher</option>
            <option value="secondary">Secondary Teacher</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="hired">Hired</option>
          </select>
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Applicant</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Position</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Qualification</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Experience</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredApplications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-950 font-medium">
                        {app.fullName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{app.fullName}</p>
                        <p className="text-sm text-gray-500">{app.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
                      {positionLabels[app.position] || app.position}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600 text-sm">{app.qualification}</td>
                  <td className="py-4 px-6 text-gray-600 text-sm">{app.yearsExperience || 'N/A'} years</td>
                  <td className="py-4 px-6 text-gray-500 text-sm">
                    {new Date(app.submittedAt).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setSelectedApplication(app); setShowViewModal(true) }}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye size={18} />
                      </button>
                      {app.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateStatus(app.id, 'shortlisted')}
                            className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Shortlist"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            onClick={() => updateStatus(app.id, 'rejected')}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Reject"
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

        {filteredApplications.length === 0 && (
          <div className="text-center py-12">
            <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No applications found</p>
          </div>
        )}
      </div>

      {/* View Application Modal */}
      {showViewModal && selectedApplication && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-bold text-primary-950">Application Details</h2>
                <p className="text-sm text-gray-500">Submitted on {new Date(selectedApplication.submittedAt).toLocaleDateString()}</p>
              </div>
              <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Applicant Info */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center text-primary-950 font-bold text-xl">
                  {selectedApplication.fullName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary-950">{selectedApplication.fullName}</h3>
                  <p className="text-gray-500">
                    Applying for: <span className="font-medium text-primary-700">{positionLabels[selectedApplication.position]}</span>
                  </p>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(selectedApplication.status)}`}>
                    {selectedApplication.status}
                  </span>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Mail size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <a href={`mailto:${selectedApplication.email}`} className="text-primary-600 hover:underline">
                      {selectedApplication.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Phone size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <a href={`tel:${selectedApplication.phone}`} className="text-primary-600 hover:underline">
                      {selectedApplication.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Address</p>
                    <p className="text-gray-700">{selectedApplication.address || 'Not provided'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Calendar size={18} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Available From</p>
                    <p className="text-gray-700">
                      {selectedApplication.startDate 
                        ? new Date(selectedApplication.startDate).toLocaleDateString() 
                        : 'Not specified'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Qualifications */}
              <div className="bg-primary-50 rounded-xl p-4">
                <h4 className="font-semibold text-primary-950 mb-3 flex items-center gap-2">
                  <GraduationCap size={18} />
                  Qualifications & Experience
                </h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Highest Qualification</p>
                    <p className="font-medium text-gray-900">{selectedApplication.qualification}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Experience</p>
                    <p className="font-medium text-gray-900">{selectedApplication.yearsExperience || 'N/A'} years</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Current Employer</p>
                    <p className="font-medium text-gray-900">{selectedApplication.currentEmployer || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Cover Letter */}
              <div>
                <h4 className="font-semibold text-primary-950 mb-3 flex items-center gap-2">
                  <FileText size={18} />
                  Cover Letter / Application Letter
                </h4>
                <div className="bg-gray-50 rounded-xl p-4 max-h-64 overflow-y-auto">
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedApplication.coverLetter}</p>
                </div>
              </div>

              {/* Attached Documents */}
              <div>
                <h4 className="font-semibold text-primary-950 mb-3 flex items-center gap-2">
                  <Download size={18} />
                  Attached Documents
                </h4>
                <div className="flex flex-wrap gap-3">
                  {selectedApplication.cvFileName ? (
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      <FileText size={18} />
                      {selectedApplication.cvFileName}
                      <Download size={16} />
                    </button>
                  ) : (
                    <span className="text-gray-500 text-sm">No CV uploaded</span>
                  )}
                  {selectedApplication.certificatesFileName && (
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      <FileText size={18} />
                      {selectedApplication.certificatesFileName}
                      <Download size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-100 flex flex-wrap gap-3 justify-between sticky bottom-0 bg-white">
              <div className="flex gap-3">
                <a
                  href={`mailto:${selectedApplication.email}`}
                  className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2"
                >
                  <Mail size={18} />
                  Send Email
                </a>
                <a
                  href={`https://wa.me/${selectedApplication.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2"
                >
                  <MessageSquare size={18} />
                  WhatsApp
                </a>
              </div>
              <div className="flex gap-3">
                {selectedApplication.status === 'pending' && (
                  <>
                    <button
                      onClick={() => { updateStatus(selectedApplication.id, 'rejected'); setShowViewModal(false) }}
                      className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 flex items-center gap-2"
                    >
                      <X size={18} />
                      Reject
                    </button>
                    <button
                      onClick={() => { updateStatus(selectedApplication.id, 'shortlisted'); setShowViewModal(false) }}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 flex items-center gap-2"
                    >
                      <Check size={18} />
                      Shortlist
                    </button>
                  </>
                )}
                {selectedApplication.status === 'shortlisted' && (
                  <button
                    onClick={() => { updateStatus(selectedApplication.id, 'hired'); setShowViewModal(false) }}
                    className="px-4 py-2 bg-violet-600 text-white rounded-xl hover:bg-violet-700 flex items-center gap-2"
                  >
                    <GraduationCap size={18} />
                    Mark as Hired
                  </button>
                )}
                <button 
                  onClick={() => setShowViewModal(false)} 
                  className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
