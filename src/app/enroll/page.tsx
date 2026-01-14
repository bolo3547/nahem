'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import {
  User,
  Users,
  Calendar,
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  Baby,
  BookOpen,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  Send,
} from 'lucide-react'

type FormData = {
  // Student Information
  studentFirstName: string
  studentLastName: string
  dateOfBirth: string
  gender: string
  gradeApplying: string
  previousSchool: string
  
  // Parent/Guardian Information
  parentFirstName: string
  parentLastName: string
  relationship: string
  parentPhone: string
  parentEmail: string
  parentAddress: string
  parentOccupation: string
  
  // Emergency Contact
  emergencyName: string
  emergencyPhone: string
  emergencyRelationship: string
  
  // Additional Information
  medicalConditions: string
  specialNeeds: string
  howHeard: string
  additionalNotes: string
  
  // Agreements
  agreeTerms: boolean
  agreePhotos: boolean
}

const initialFormData: FormData = {
  studentFirstName: '',
  studentLastName: '',
  dateOfBirth: '',
  gender: '',
  gradeApplying: '',
  previousSchool: '',
  parentFirstName: '',
  parentLastName: '',
  relationship: '',
  parentPhone: '',
  parentEmail: '',
  parentAddress: '',
  parentOccupation: '',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelationship: '',
  medicalConditions: '',
  specialNeeds: '',
  howHeard: '',
  additionalNotes: '',
  agreeTerms: false,
  agreePhotos: false,
}

const gradeOptions = [
  { value: 'ece-baby', label: 'ECE - Baby Class (Age 3)' },
  { value: 'ece-middle', label: 'ECE - Middle Class (Age 4)' },
  { value: 'ece-reception', label: 'ECE - Reception (Age 5-6)' },
  { value: 'grade-1', label: 'Grade 1' },
  { value: 'grade-2', label: 'Grade 2' },
  { value: 'grade-3', label: 'Grade 3' },
  { value: 'grade-4', label: 'Grade 4' },
  { value: 'grade-5', label: 'Grade 5' },
  { value: 'grade-6', label: 'Grade 6' },
  { value: 'grade-7', label: 'Grade 7' },
  { value: 'form-1', label: 'Form 1 (Grade 8)' },
]

export default function EnrollPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [applicationId, setApplicationId] = useState('')

  // Import useAdmin hook for enrollment data
  const { addEnrollment } = require('@/context/AdminContext').useAdmin()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Generate application ID
    const id = `NAH-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`
    setApplicationId(id)
    
    // Save enrollment to admin context
    addEnrollment({
      id: `enroll-${Date.now()}`,
      applicationId: id,
      firstName: formData.studentFirstName,
      lastName: formData.studentLastName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      grade: formData.gradeApplying,
      previousSchool: formData.previousSchool,
      parentFirstName: formData.parentFirstName,
      parentLastName: formData.parentLastName,
      parentPhone: formData.parentPhone,
      parentEmail: formData.parentEmail,
      parentAddress: formData.parentAddress,
      parentOccupation: formData.parentOccupation,
      relationship: formData.relationship,
      emergencyName: formData.emergencyName,
      emergencyPhone: formData.emergencyPhone,
      emergencyRelationship: formData.emergencyRelationship,
      medicalConditions: formData.medicalConditions,
      specialNeeds: formData.specialNeeds,
      howHeard: formData.howHeard,
      additionalNotes: formData.additionalNotes,
      status: 'pending',
      applicationDate: new Date().toISOString().split('T')[0],
    })
    
    setIsSubmitted(true)
  }

  const getGradeLabel = (value: string) => {
    return gradeOptions.find(opt => opt.value === value)?.label || value
  }

  if (isSubmitted) {
    return (
      <>
        <PageHero
          badge="Application Submitted"
          badgeIcon={CheckCircle2}
          title="Thank You for"
          highlightedText="Applying!"
          description="Your enrollment application has been successfully submitted. Please save your application reference number."
        />

        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="max-w-2xl mx-auto">
              {/* Success Card */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 md:p-12 border-2 border-emerald-200 text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <CheckCircle2 size={40} className="text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-primary-950 mb-4">
                  Application Received!
                </h2>
                <p className="text-gray-600 mb-6">
                  Your application reference number is:
                </p>
                <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                  <p className="text-3xl font-bold text-primary-950 font-mono">
                    {applicationId}
                  </p>
                </div>
                <p className="text-sm text-gray-500">
                  Please save this number for your records. You will need it when you visit the school.
                </p>
              </div>

              {/* Next Steps */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-xl font-bold text-primary-950 mb-6 flex items-center gap-3">
                  <Sparkles className="text-accent-gold" size={24} />
                  Next Steps
                </h3>
                <div className="space-y-4">
                  {[
                    { step: 1, text: 'Visit the school with your reference number and required documents' },
                    { step: 2, text: 'Complete the admission interview with the Head Teacher' },
                    { step: 3, text: 'Pay the required fees to complete enrollment' },
                    { step: 4, text: 'Receive your official acceptance letter' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center shrink-0">
                        <span className="font-bold text-primary-950">{item.step}</span>
                      </div>
                      <p className="text-gray-600 pt-1">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="text-gray-600 mb-4">
                    <strong>Required Documents:</strong> Birth certificate, previous school reports (if applicable), 
                    passport photos (2), parent/guardian NRC copy.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Link
                    href={`/acceptance-letter?id=${applicationId}&name=${encodeURIComponent(formData.studentFirstName + ' ' + formData.studentLastName)}&grade=${encodeURIComponent(getGradeLabel(formData.gradeApplying))}`}
                    className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-accent-gold text-white rounded-xl font-semibold hover:bg-amber-500 transition-all shadow-lg"
                  >
                    <FileText size={20} />
                    View Provisional Letter
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all shadow-lg"
                  >
                    <Phone size={20} />
                    Contact School
                  </Link>
                </div>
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
        badge="Online Enrollment"
        badgeIcon={FileText}
        title="Apply to"
        highlightedText="Nahem Academy"
        description="Complete the enrollment application form below. All fields marked with * are required."
      />

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-100 sticky top-[60px] md:top-[80px] z-40">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {[
              { num: 1, label: 'Student Info', icon: User },
              { num: 2, label: 'Parent Info', icon: Users },
              { num: 3, label: 'Additional', icon: FileText },
              { num: 4, label: 'Review', icon: CheckCircle2 },
            ].map((item, index) => (
              <div key={item.num} className="flex items-center">
                <div className={`flex items-center gap-2 ${step >= item.num ? 'text-primary-950' : 'text-gray-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step > item.num 
                      ? 'bg-emerald-500 text-white' 
                      : step === item.num 
                        ? 'bg-primary-950 text-white' 
                        : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > item.num ? <CheckCircle2 size={20} /> : item.num}
                  </div>
                  <span className="hidden md:block font-medium text-sm">{item.label}</span>
                </div>
                {index < 3 && (
                  <div className={`w-8 md:w-16 h-1 mx-2 rounded ${step > item.num ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Section */}
      <section className="py-12 md:py-20 bg-neutral-soft">
        <div className="container-custom">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            {/* Step 1: Student Information */}
            {step === 1 && (
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <User size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-primary-950">Student Information</h2>
                    <p className="text-gray-500 text-sm">Tell us about the student</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="studentFirstName"
                      value={formData.studentFirstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="studentLastName"
                      value={formData.studentLastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter last name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Grade/Class Applying For *
                    </label>
                    <select
                      name="gradeApplying"
                      value={formData.gradeApplying}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    >
                      <option value="">Select grade/class</option>
                      <optgroup label="Early Childhood Education (ECE)">
                        <option value="ece-baby">Baby Class (Age 3)</option>
                        <option value="ece-middle">Middle Class (Age 4)</option>
                        <option value="ece-reception">Reception (Age 5-6)</option>
                      </optgroup>
                      <optgroup label="Primary School">
                        <option value="grade-1">Grade 1</option>
                        <option value="grade-2">Grade 2</option>
                        <option value="grade-3">Grade 3</option>
                        <option value="grade-4">Grade 4</option>
                        <option value="grade-5">Grade 5</option>
                        <option value="grade-6">Grade 6</option>
                        <option value="grade-7">Grade 7</option>
                      </optgroup>
                      <optgroup label="Secondary School">
                        <option value="form-1">Form 1 (Grade 8)</option>
                      </optgroup>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Previous School (if any)
                    </label>
                    <input
                      type="text"
                      name="previousSchool"
                      value={formData.previousSchool}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter previous school name"
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all"
                  >
                    Next Step
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Parent/Guardian Information */}
            {step === 2 && (
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Users size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-primary-950">Parent/Guardian Information</h2>
                    <p className="text-gray-500 text-sm">Primary contact details</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="parentFirstName"
                      value={formData.parentFirstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="parentLastName"
                      value={formData.parentLastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter last name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Relationship to Student *
                    </label>
                    <select
                      name="relationship"
                      value={formData.relationship}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    >
                      <option value="">Select relationship</option>
                      <option value="father">Father</option>
                      <option value="mother">Mother</option>
                      <option value="guardian">Guardian</option>
                      <option value="grandparent">Grandparent</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="parentPhone"
                      value={formData.parentPhone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="+260 XXX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="parentEmail"
                      value={formData.parentEmail}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Occupation
                    </label>
                    <input
                      type="text"
                      name="parentOccupation"
                      value={formData.parentOccupation}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter occupation"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Home Address *
                    </label>
                    <textarea
                      name="parentAddress"
                      value={formData.parentAddress}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="Enter full address"
                    />
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h3 className="text-lg font-bold text-primary-950 mb-6 flex items-center gap-2">
                    <AlertCircle size={20} className="text-amber-500" />
                    Emergency Contact (other than parent)
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="emergencyName"
                        value={formData.emergencyName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="+260 XXX XXX XXX"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Relationship *
                      </label>
                      <input
                        type="text"
                        name="emergencyRelationship"
                        value={formData.emergencyRelationship}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="e.g., Uncle, Aunt"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-flex items-center gap-2 px-6 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all"
                  >
                    Next Step
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Additional Information */}
            {step === 3 && (
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <FileText size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-primary-950">Additional Information</h2>
                    <p className="text-gray-500 text-sm">Help us know your child better</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Medical Conditions or Allergies
                    </label>
                    <textarea
                      name="medicalConditions"
                      value={formData.medicalConditions}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="List any medical conditions, allergies, or medications the school should be aware of"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Special Learning Needs
                    </label>
                    <textarea
                      name="specialNeeds"
                      value={formData.specialNeeds}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="Describe any learning needs or accommodations that may be helpful"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      How did you hear about Nahem Academy?
                    </label>
                    <select
                      name="howHeard"
                      value={formData.howHeard}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    >
                      <option value="">Select an option</option>
                      <option value="word-of-mouth">Word of Mouth</option>
                      <option value="social-media">Social Media</option>
                      <option value="website">Website</option>
                      <option value="community">Community Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Notes or Questions
                    </label>
                    <textarea
                      name="additionalNotes"
                      value={formData.additionalNotes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="Any other information you'd like us to know"
                    />
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-flex items-center gap-2 px-6 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all"
                  >
                    Review Application
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Review & Submit */}
            {step === 4 && (
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                    <CheckCircle2 size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-primary-950">Review Your Application</h2>
                    <p className="text-gray-500 text-sm">Please verify all information is correct</p>
                  </div>
                </div>

                {/* Summary Sections */}
                <div className="space-y-6">
                  {/* Student Info Summary */}
                  <div className="bg-blue-50 rounded-2xl p-6">
                    <h3 className="font-bold text-primary-950 mb-4 flex items-center gap-2">
                      <User size={18} className="text-blue-600" />
                      Student Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Full Name:</span>
                        <p className="font-semibold text-primary-950">{formData.studentFirstName} {formData.studentLastName}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Date of Birth:</span>
                        <p className="font-semibold text-primary-950">{formData.dateOfBirth}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Gender:</span>
                        <p className="font-semibold text-primary-950 capitalize">{formData.gender}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Applying For:</span>
                        <p className="font-semibold text-primary-950">{getGradeLabel(formData.gradeApplying)}</p>
                      </div>
                      {formData.previousSchool && (
                        <div className="md:col-span-2">
                          <span className="text-gray-500">Previous School:</span>
                          <p className="font-semibold text-primary-950">{formData.previousSchool}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Parent Info Summary */}
                  <div className="bg-violet-50 rounded-2xl p-6">
                    <h3 className="font-bold text-primary-950 mb-4 flex items-center gap-2">
                      <Users size={18} className="text-violet-600" />
                      Parent/Guardian Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Full Name:</span>
                        <p className="font-semibold text-primary-950">{formData.parentFirstName} {formData.parentLastName}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Relationship:</span>
                        <p className="font-semibold text-primary-950 capitalize">{formData.relationship}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Phone:</span>
                        <p className="font-semibold text-primary-950">{formData.parentPhone}</p>
                      </div>
                      {formData.parentEmail && (
                        <div>
                          <span className="text-gray-500">Email:</span>
                          <p className="font-semibold text-primary-950">{formData.parentEmail}</p>
                        </div>
                      )}
                      <div className="md:col-span-2">
                        <span className="text-gray-500">Address:</span>
                        <p className="font-semibold text-primary-950">{formData.parentAddress}</p>
                      </div>
                    </div>
                  </div>

                  {/* Emergency Contact Summary */}
                  <div className="bg-amber-50 rounded-2xl p-6">
                    <h3 className="font-bold text-primary-950 mb-4 flex items-center gap-2">
                      <AlertCircle size={18} className="text-amber-600" />
                      Emergency Contact
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Name:</span>
                        <p className="font-semibold text-primary-950">{formData.emergencyName}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Phone:</span>
                        <p className="font-semibold text-primary-950">{formData.emergencyPhone}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Relationship:</span>
                        <p className="font-semibold text-primary-950">{formData.emergencyRelationship}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Agreements */}
                <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      required
                      className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-primary-950 focus:ring-primary-500"
                    />
                    <span className="text-gray-600 text-sm">
                      I confirm that the information provided is accurate and complete. I understand that providing false information may result in the application being rejected. *
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreePhotos"
                      checked={formData.agreePhotos}
                      onChange={handleChange}
                      className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-primary-950 focus:ring-primary-500"
                    />
                    <span className="text-gray-600 text-sm">
                      I give permission for my child&apos;s photo to be used in school publications and social media for educational purposes.
                    </span>
                  </label>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="inline-flex items-center gap-2 px-6 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!formData.agreeTerms}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-accent-gold text-white rounded-xl font-semibold hover:bg-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    <Send size={18} />
                    Submit Application
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
