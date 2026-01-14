'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import {
  Briefcase,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Upload,
  GraduationCap,
  Calendar,
  CheckCircle,
  ArrowLeft,
  Send,
  Baby,
  BookOpen,
  AlertCircle,
} from 'lucide-react'

const positions = [
  { value: 'ece', label: 'ECE Teacher (Early Childhood Education)', icon: Baby },
  { value: 'primary', label: 'Primary School Teacher (Grades 1-7)', icon: BookOpen },
  { value: 'secondary', label: 'Secondary School Teacher (Form 1+)', icon: GraduationCap },
]

const qualifications = [
  'ECE Certificate/Diploma',
  'Primary Teaching Certificate',
  'Primary Teaching Diploma',
  'Secondary Teaching Certificate',
  'Secondary Teaching Diploma',
  'Bachelor of Education',
  'Master of Education',
  'Other (specify in cover letter)',
]

export default function TeacherApplicationPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    position: '',
    qualification: '',
    yearsExperience: '',
    currentEmployer: '',
    startDate: '',
    coverLetter: '',
    agreeTerms: false,
  })
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [certificatesFile, setCertificatesFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'cv' | 'certificates') => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB')
        return
      }
      if (type === 'cv') {
        setCvFile(file)
      } else {
        setCertificatesFile(file)
      }
      setError('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.position || !formData.coverLetter) {
      setError('Please fill in all required fields')
      return
    }

    if (!formData.agreeTerms) {
      setError('You must agree to the terms to submit your application')
      return
    }

    setIsSubmitting(true)

    // Simulate submission - In production, this would send to a backend
    try {
      // Store application in localStorage for demo purposes
      const applications = JSON.parse(localStorage.getItem('teacher_applications') || '[]')
      const newApplication = {
        id: Date.now().toString(),
        ...formData,
        cvFileName: cvFile?.name || null,
        certificatesFileName: certificatesFile?.name || null,
        submittedAt: new Date().toISOString(),
        status: 'pending',
      }
      applications.push(newApplication)
      localStorage.setItem('teacher_applications', JSON.stringify(applications))

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setIsSubmitted(true)
    } catch {
      setError('Failed to submit application. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <>
        <PageHero
          badge="Application Submitted"
          badgeIcon={CheckCircle}
          title="Thank You for"
          highlightedText="Your Application"
          description="We have received your application and will review it shortly."
        />
        
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle size={48} className="text-emerald-600" />
              </div>
              <h2 className="text-3xl font-bold text-primary-950 mb-4">Application Received!</h2>
              <p className="text-lg text-gray-600 mb-8">
                Thank you for your interest in joining Nahem Academy. Our HR team will review your 
                application and contact you within 5-7 working days if your qualifications match 
                our requirements.
              </p>
              <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
                <h3 className="font-semibold text-primary-950 mb-4">What happens next?</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-primary-100 text-primary-950 rounded-full flex items-center justify-center text-sm font-semibold shrink-0">1</span>
                    Our HR team will review your application
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-primary-100 text-primary-950 rounded-full flex items-center justify-center text-sm font-semibold shrink-0">2</span>
                    If shortlisted, you will be contacted for an interview
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-primary-100 text-primary-950 rounded-full flex items-center justify-center text-sm font-semibold shrink-0">3</span>
                    Successful candidates will receive an offer letter
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/careers"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-colors"
                >
                  <ArrowLeft size={18} />
                  Back to Careers
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-primary-950 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Return Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero
        badge="Join Our Team"
        badgeIcon={Briefcase}
        title="Teacher"
        highlightedText="Application Form"
        description="Complete the form below to apply for a teaching position at Nahem Academy. We look forward to hearing from you!"
      />

      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-950 mb-8 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Careers
            </Link>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-primary-950 to-primary-800 p-8 text-white">
                <h2 className="text-2xl font-bold mb-2">Teaching Position Application</h2>
                <p className="text-white/80">Please fill in all required fields marked with *</p>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-8">
                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3">
                    <AlertCircle size={20} />
                    {error}
                  </div>
                )}

                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-bold text-primary-950 mb-4 flex items-center gap-2">
                    <User size={20} className="text-accent-gold" />
                    Personal Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                          placeholder="your.email@example.com"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                          placeholder="+260 97 XXX XXXX"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Physical Address
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                          placeholder="Your current address"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Position & Qualifications */}
                <div>
                  <h3 className="text-lg font-bold text-primary-950 mb-4 flex items-center gap-2">
                    <GraduationCap size={20} className="text-accent-gold" />
                    Position & Qualifications
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Position Applied For *
                      </label>
                      <select
                        name="position"
                        value={formData.position}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        required
                      >
                        <option value="">Select a position</option>
                        {positions.map(pos => (
                          <option key={pos.value} value={pos.value}>{pos.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Highest Qualification *
                      </label>
                      <select
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        required
                      >
                        <option value="">Select qualification</option>
                        {qualifications.map(qual => (
                          <option key={qual} value={qual}>{qual}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Years of Teaching Experience
                      </label>
                      <select
                        name="yearsExperience"
                        value={formData.yearsExperience}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      >
                        <option value="">Select experience</option>
                        <option value="0">No experience (Fresh graduate)</option>
                        <option value="1-2">1-2 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="6-10">6-10 years</option>
                        <option value="10+">More than 10 years</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current/Previous Employer
                      </label>
                      <input
                        type="text"
                        name="currentEmployer"
                        value={formData.currentEmployer}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        placeholder="School or organization name"
                      />
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h3 className="text-lg font-bold text-primary-950 mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-accent-gold" />
                    Availability
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Earliest Start Date
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full md:w-1/2 px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Cover Letter */}
                <div>
                  <h3 className="text-lg font-bold text-primary-950 mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-accent-gold" />
                    Cover Letter / Application Letter *
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    Tell us why you want to join Nahem Academy and what makes you a great fit for this position.
                  </p>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    rows={8}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                    placeholder="Write your application letter here...

Dear Hiring Committee,

I am writing to express my interest in the [position] at Nahem Academy..."
                    required
                  />
                </div>

                {/* File Uploads */}
                <div>
                  <h3 className="text-lg font-bold text-primary-950 mb-4 flex items-center gap-2">
                    <Upload size={20} className="text-accent-gold" />
                    Document Uploads
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CV / Resume (PDF, max 5MB)
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileChange(e, 'cv')}
                          className="hidden"
                          id="cv-upload"
                        />
                        <label
                          htmlFor="cv-upload"
                          className="flex items-center justify-center gap-3 w-full px-4 py-4 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary-500 hover:bg-gray-50 transition-all"
                        >
                          <Upload size={20} className="text-gray-400" />
                          <span className="text-gray-600">
                            {cvFile ? cvFile.name : 'Click to upload CV'}
                          </span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Certificates (PDF, max 5MB)
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileChange(e, 'certificates')}
                          className="hidden"
                          id="cert-upload"
                        />
                        <label
                          htmlFor="cert-upload"
                          className="flex items-center justify-center gap-3 w-full px-4 py-4 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary-500 hover:bg-gray-50 transition-all"
                        >
                          <Upload size={20} className="text-gray-400" />
                          <span className="text-gray-600">
                            {certificatesFile ? certificatesFile.name : 'Click to upload certificates'}
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms Agreement */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-gray-600 text-sm">
                      I confirm that all information provided is accurate and truthful. I understand that 
                      providing false information may result in disqualification from the recruitment process 
                      or termination if discovered after employment. I consent to Nahem Academy storing and 
                      processing my personal data for recruitment purposes. *
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-950 text-white rounded-xl font-semibold text-lg hover:bg-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Submit Application
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
