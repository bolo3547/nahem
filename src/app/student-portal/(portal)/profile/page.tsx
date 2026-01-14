'use client'

import { useStudent } from '@/context/StudentContext'
import { User, Mail, Phone, MapPin, Calendar, GraduationCap, Users, Edit, Camera, Shield, Clock, Award } from 'lucide-react'

export default function StudentProfile() {
  const { student } = useStudent()

  if (!student) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <User size={28} className="text-accent-gold" />
          My Profile
        </h1>
        <p className="text-gray-500 mt-1">View and manage your profile information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-r from-primary-950 to-primary-800 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative">
            <div className="w-28 h-28 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold">
              {student.firstName.charAt(0)}{student.lastName.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-accent-gold rounded-full text-primary-950 hover:bg-accent-gold/90 transition-colors">
              <Camera size={16} />
            </button>
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="text-2xl font-bold">{student.firstName} {student.lastName}</h2>
            <p className="text-white/70 mt-1">Student ID: {student.studentId}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm flex items-center gap-2">
                <GraduationCap size={16} />
                {student.grade}
              </span>
              <span className="px-4 py-2 bg-white/10 rounded-full text-sm flex items-center gap-2">
                <Users size={16} />
                Class {student.class}
              </span>
              <span className="px-4 py-2 bg-accent-gold/20 text-accent-gold rounded-full text-sm flex items-center gap-2">
                <Award size={16} />
                Active Student
              </span>
            </div>
          </div>
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl flex items-center gap-2 transition-colors">
            <Edit size={16} />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
              <User size={20} className="text-accent-gold" />
              Student Information
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <User size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium text-primary-950">{student.firstName} {student.lastName}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Shield size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Student ID</p>
                <p className="font-medium text-primary-950">{student.studentId}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <GraduationCap size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Grade &amp; Class</p>
                <p className="font-medium text-primary-950">{student.grade}, Class {student.class}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Calendar size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium text-primary-950">15 March 2012</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Users size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium text-primary-950">Male</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Clock size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Enrollment Date</p>
                <p className="font-medium text-primary-950">January 2023</p>
              </div>
            </div>
          </div>
        </div>

        {/* Parent/Guardian Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
              <Users size={20} className="text-accent-gold" />
              Parent/Guardian Information
            </h2>
          </div>
          <div className="p-6">
            {/* Primary Guardian */}
            <div className="mb-6">
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">Primary Guardian</span>
              <div className="mt-3 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <User size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium text-primary-950">Mr. John Mwamba</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Phone size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="font-medium text-primary-950">+260 97 123 4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Mail size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-primary-950">j.mwamba@email.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Guardian */}
            <div className="pt-6 border-t border-gray-100">
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">Secondary Guardian</span>
              <div className="mt-3 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <User size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium text-primary-950">Mrs. Mary Mwamba</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Phone size={18} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="font-medium text-primary-950">+260 96 765 4321</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
            <MapPin size={20} className="text-accent-gold" />
            Address Information
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Home Address</p>
              <p className="font-medium text-primary-950">
                Plot 123, Great North Road<br />
                Lilayi Area<br />
                Lusaka, Zambia
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Emergency Contact</p>
              <p className="font-medium text-primary-950">
                Uncle Peter Mwamba<br />
                +260 95 111 2222<br />
                Relationship: Uncle
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Security */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
            <Shield size={20} className="text-accent-gold" />
            Account Security
          </h2>
        </div>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-primary-950">Password</h3>
              <p className="text-sm text-gray-500">Last changed 30 days ago</p>
            </div>
            <button className="px-4 py-2 border border-primary-950 text-primary-950 rounded-xl hover:bg-primary-50 transition-colors font-medium">
              Change Password
            </button>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-primary-950">Login Activity</h3>
              <p className="text-sm text-gray-500">Last login: Today at 08:30 AM</p>
            </div>
            <button className="px-4 py-2 text-primary-600 hover:text-primary-800 font-medium">
              View Login History
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
