'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  FileText,
  Printer,
  Download,
  ArrowLeft,
  School,
  MapPin,
  Phone,
  Mail,
  Star,
} from 'lucide-react'

function AcceptanceLetterContent() {
  const searchParams = useSearchParams()
  
  const applicationId = searchParams.get('id') || 'NAH-2026-0001'
  const studentName = searchParams.get('name') || 'Student Name'
  const grade = searchParams.get('grade') || 'Grade 1'
  
  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const academicYear = '2026'
  const termStart = '13th January, 2026'

  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      {/* Header Actions - Hidden in Print */}
      <div className="print:hidden bg-primary-950 text-white py-4">
        <div className="container-custom flex items-center justify-between">
          <Link 
            href="/enroll"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Enrollment
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              <Printer size={18} />
              Print Letter
            </button>
          </div>
        </div>
      </div>

      {/* Letter Container */}
      <div className="min-h-screen bg-gray-100 py-8 print:py-0 print:bg-white">
        <div className="container-custom print:max-w-none print:px-0">
          {/* Letter Paper */}
          <div className="max-w-3xl mx-auto bg-white shadow-2xl print:shadow-none print:max-w-none">
            {/* Letter Content */}
            <div className="p-8 md:p-12 print:p-16">
              {/* Letterhead */}
              <div className="border-b-4 border-primary-950 pb-6 mb-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-primary-950 to-primary-800 rounded-2xl flex items-center justify-center shadow-lg print:shadow-none">
                      <GraduationCap className="text-white" size={36} />
                    </div>
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold text-primary-950">
                        NAHEM ACADEMY
                      </h1>
                      <p className="text-accent-gold font-semibold text-sm md:text-base">
                        Excellence in Education
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block text-right text-sm text-gray-600">
                    <p className="flex items-center gap-2 justify-end">
                      <MapPin size={14} className="text-primary-950" />
                      Chongwe District, Zambia
                    </p>
                    <p className="flex items-center gap-2 justify-end mt-1">
                      <Phone size={14} className="text-primary-950" />
                      +260 XXX XXX XXX
                    </p>
                    <p className="flex items-center gap-2 justify-end mt-1">
                      <Mail size={14} className="text-primary-950" />
                      info@nahemacademy.edu.zm
                    </p>
                  </div>
                </div>
              </div>

              {/* Document Title */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <CheckCircle2 size={18} />
                  PROVISIONAL ACCEPTANCE
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-primary-950">
                  Letter of Provisional Acceptance
                </h2>
                <p className="text-gray-500 mt-2">Academic Year {academicYear}</p>
              </div>

              {/* Reference Box */}
              <div className="bg-gray-50 rounded-xl p-4 md:p-6 mb-8 print:bg-gray-100">
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Reference Number:</span>
                    <p className="font-bold text-primary-950 font-mono">{applicationId}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Date Issued:</span>
                    <p className="font-semibold text-primary-950">{currentDate}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="font-semibold text-emerald-600">Provisionally Accepted</p>
                  </div>
                </div>
              </div>

              {/* Letter Body */}
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700">Dear Parent/Guardian,</p>

                <p className="text-gray-700">
                  We are pleased to inform you that your child,{' '}
                  <strong className="text-primary-950">{studentName}</strong>, has been{' '}
                  <strong className="text-emerald-600">provisionally accepted</strong> for admission 
                  to <strong>Nahem Academy</strong> for the {academicYear} Academic Year.
                </p>

                <div className="bg-blue-50 rounded-xl p-6 my-6 not-prose print:bg-blue-50 border-l-4 border-blue-500">
                  <h3 className="font-bold text-primary-950 mb-3 flex items-center gap-2">
                    <School size={20} className="text-blue-600" />
                    Enrollment Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Student Name:</span>
                      <p className="font-semibold text-primary-950">{studentName}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Class/Grade:</span>
                      <p className="font-semibold text-primary-950">{grade}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Academic Year:</span>
                      <p className="font-semibold text-primary-950">{academicYear}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Term Begins:</span>
                      <p className="font-semibold text-primary-950">{termStart}</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700">
                  This provisional acceptance is subject to the following conditions:
                </p>

                <div className="bg-amber-50 rounded-xl p-6 my-6 not-prose print:bg-amber-50">
                  <h3 className="font-bold text-primary-950 mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-amber-600" />
                    Requirements to Complete Enrollment
                  </h3>
                  <ol className="space-y-3">
                    {[
                      'Visit the school with the student and this provisional acceptance letter',
                      'Provide original birth certificate and NRC copies of parent/guardian',
                      'Submit 2 recent passport-sized photographs of the student',
                      'Provide previous school reports/transfer letter (if applicable)',
                      'Complete admission interview with the Head Teacher',
                      'Pay the required school fees before the commencement of classes',
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-amber-800">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="text-gray-700">
                  Please note that this provisional acceptance will be <strong>valid for 14 days</strong> from 
                  the date of this letter. Failure to complete the enrollment process within this period 
                  may result in the offer being withdrawn.
                </p>

                <div className="bg-primary-50 rounded-xl p-6 my-6 not-prose print:bg-primary-50 border border-primary-200">
                  <h3 className="font-bold text-primary-950 mb-3 flex items-center gap-2">
                    <Calendar size={20} className="text-primary-600" />
                    School Hours
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">ECE Classes:</span>
                      <p className="font-semibold text-primary-950">7:30 AM - 12:30 PM</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Primary & Secondary:</span>
                      <p className="font-semibold text-primary-950">7:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700">
                  We are delighted to welcome your child to the Nahem Academy family. Our dedicated team of 
                  teachers and staff are committed to providing a nurturing environment that promotes academic 
                  excellence, moral values, and holistic development.
                </p>

                <p className="text-gray-700">
                  Should you have any questions, please do not hesitate to contact the school office.
                </p>

                <p className="text-gray-700 mt-8">
                  Yours faithfully,
                </p>
              </div>

              {/* Signature Section */}
              <div className="mt-12 grid md:grid-cols-2 gap-8">
                <div>
                  <div className="border-b-2 border-gray-300 w-48 mb-2"></div>
                  <p className="font-bold text-primary-950">Head Teacher</p>
                  <p className="text-gray-500 text-sm">Nahem Academy</p>
                </div>
                <div className="flex items-center justify-center md:justify-end">
                  <div className="text-center">
                    <div className="w-24 h-24 border-4 border-primary-950 rounded-full flex items-center justify-center mx-auto mb-2 print:border-2">
                      <div className="text-center">
                        <Star size={20} className="text-accent-gold mx-auto mb-1" />
                        <span className="text-[10px] font-bold text-primary-950 uppercase">Official</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">School Stamp</p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-12 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
                <p>
                  This letter is computer-generated and is valid without signature for provisional purposes.
                </p>
                <p className="mt-1">
                  Final acceptance letter will be issued upon completion of all enrollment requirements.
                </p>
                <p className="mt-4 font-semibold text-primary-950">
                  Nahem Academy - Nurturing Future Leaders
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons - Hidden in Print */}
          <div className="print:hidden max-w-3xl mx-auto mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all shadow-lg"
            >
              <Printer size={20} />
              Print This Letter
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-950 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-lg border border-gray-200"
            >
              <Phone size={20} />
              Contact School
            </Link>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          @page {
            margin: 0.5in;
            size: A4;
          }
        }
      `}</style>
    </>
  )
}

export default function AcceptanceLetterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-950 border-t-transparent"></div>
      </div>
    }>
      <AcceptanceLetterContent />
    </Suspense>
  )
}
