import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import {
  CheckCircle2,
  ArrowRight,
  FileText,
  Phone,
  ClipboardList,
  UserPlus,
  Calendar,
  MessageCircle,
  Baby,
  BookOpen,
  GraduationCap,
  HelpCircle,
  AlertCircle,
  Sparkles,
  Clock,
  MapPin,
  ChevronRight,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Admissions',
  description:
    'Enroll your child at Nahem Academy. Learn about our admission requirements and process for ECE, Primary, and Secondary school in Mumbwa District, Zambia.',
}

const enrollmentSteps = [
  {
    step: 1,
    icon: Phone,
    title: 'Contact the School',
    description:
      'Reach out to us by phone or visit the school to express your interest and get information about available spaces.',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    step: 2,
    icon: ClipboardList,
    title: 'Get Requirements',
    description:
      'Receive the list of required documents and information about the enrollment process for your child\'s level.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    step: 3,
    icon: FileText,
    title: 'Submit Documents',
    description:
      'Bring the required documents to the school office. Our staff will guide you through the submission process.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    step: 4,
    icon: UserPlus,
    title: 'Complete Enrollment',
    description:
      'Finalize the enrollment process and receive information about school fees, uniform, and start dates.',
    color: 'from-emerald-500 to-green-600',
  },
]

const eceRequirements = [
  'Birth certificate or Under-5 card',
  'Passport-sized photographs (2)',
  'Parent/Guardian national ID copy',
  'Child must be at least 3 years old',
]

const primaryRequirements = [
  'Birth certificate',
  'Previous school report (if applicable)',
  'Transfer letter (for transfers)',
  'Passport-sized photographs (2)',
  'Parent/Guardian national ID copy',
]

const secondaryRequirements = [
  'Birth certificate',
  'Grade 7 examination results',
  'Previous school report',
  'Transfer letter',
  'Passport-sized photographs (2)',
  'Parent/Guardian national ID copy',
]

const faqs = [
  {
    question: 'When does enrollment open?',
    answer:
      'Enrollment is open throughout the year, subject to availability of spaces. We recommend contacting the school early to secure a place for your child.',
  },
  {
    question: 'What are the school fees?',
    answer:
      'Please contact the school directly for current fee information. We can discuss payment options during your visit.',
  },
  {
    question: 'Is there a school uniform?',
    answer:
      'Yes, Nahem Academy has a school uniform. Information about the uniform and where to purchase it will be provided upon enrollment.',
  },
  {
    question: 'What is the student-teacher ratio?',
    answer:
      'We maintain small class sizes to ensure each learner receives individual attention from our teachers.',
  },
  {
    question: 'Do you offer transportation?',
    answer:
      'Please contact the school to discuss transportation options available for your area.',
  },
]

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Enrollment Now Open"
        badgeIcon={Calendar}
        title="Join the"
        highlightedText="Nahem Academy"
        titleSuffix="Family"
        description="We welcome learners at all levels – Early Childhood Education, Primary School, and Secondary School. Start your child's journey to quality education today."
      />

      {/* Enrollment Status Banner */}
      <div className="relative -mt-8 z-20">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-accent-gold via-amber-500 to-accent-gold rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white" size={28} />
                </div>
                <div className="text-white">
                  <p className="font-bold text-lg">Enrollment is Currently OPEN</p>
                  <p className="text-white/90 text-sm">Limited spaces available for all levels</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-4 py-2 bg-white/20 rounded-full text-white font-semibold text-sm">ECE</span>
                <span className="px-4 py-2 bg-white/20 rounded-full text-white font-semibold text-sm">Primary</span>
                <span className="px-4 py-2 bg-white/20 rounded-full text-white font-semibold text-sm">Form 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How to Apply Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full text-primary-950 text-sm font-semibold mb-4">
              <ClipboardList size={16} />
              How to Apply
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
              Simple <span className="text-accent-gold">Enrollment Process</span>
            </h2>
            <p className="text-lg text-gray-600">
              Enrolling your child at Nahem Academy is straightforward. Follow these simple steps to get started.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {enrollmentSteps.map((item, index) => (
              <div key={item.step} className="relative group">
                {/* Connector Line */}
                {item.step < 4 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent z-0">
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <ChevronRight size={20} className="text-gray-300" />
                    </div>
                  </div>
                )}

                <div className="relative bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  {/* Background Gradient on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  {/* Step Number */}
                  <div className={`absolute -top-3 -right-3 w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center font-bold text-2xl text-white shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform duration-500`}>
                    {item.step}
                  </div>

                  <div className="relative z-10">
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <item.icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-primary-950 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements by Level */}
      <section className="py-20 md:py-28 bg-neutral-soft relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent-gold/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-primary-950 text-sm font-semibold mb-4 shadow-sm">
              <FileText size={16} />
              Requirements
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
              What You Need to <span className="text-accent-gold">Enroll</span>
            </h2>
            <p className="text-lg text-gray-600">
              Requirements vary by level. Prepare these documents before visiting the school.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* ECE Requirements */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2">
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-8 relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full" />
                <div className="relative flex items-center gap-4 text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Baby size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">ECE</h3>
                    <p className="text-white/90">Ages 3-6</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <ul className="space-y-4">
                  {eceRequirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={14} className="text-pink-600" />
                      </div>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Primary Requirements */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full" />
                <div className="relative flex items-center gap-4 text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <BookOpen size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">Primary</h3>
                    <p className="text-white/90">Grades 1-7</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <ul className="space-y-4">
                  {primaryRequirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={14} className="text-blue-600" />
                      </div>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Secondary Requirements */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2">
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-8 relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full" />
                <div className="relative flex items-center gap-4 text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">Secondary</h3>
                    <p className="text-white/90">Form 1</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <ul className="space-y-4">
                  {secondaryRequirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                      </div>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Important Note */}
          <div className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-8 flex items-start gap-6">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
              <AlertCircle size={28} className="text-white" />
            </div>
            <div>
              <h4 className="font-bold text-xl text-amber-800 mb-2">
                Important Information About Fees
              </h4>
              <p className="text-amber-700 leading-relaxed">
                For accurate and current information about school fees, please contact the school directly. 
                Fee structures may vary by level and are subject to change. We are happy to discuss 
                payment options during your visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full text-primary-950 text-sm font-semibold mb-4">
              <HelpCircle size={16} />
              FAQs
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
              Frequently Asked <span className="text-accent-gold">Questions</span>
            </h2>
            <p className="text-lg text-gray-600">
              Find answers to common questions about enrollment at Nahem Academy.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group bg-neutral-soft rounded-2xl p-6 border-2 border-transparent hover:border-primary-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-primary-950 mb-3 group-hover:text-accent-gold transition-colors">
                      {faq.question}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6 text-lg">Have more questions? We&apos;re here to help!</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Phone size={20} />
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-primary-950 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary-800/20 to-transparent rounded-full" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 rounded-full text-accent-gold text-sm font-semibold mb-6">
              <Sparkles size={16} />
              Start Your Journey
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to <span className="text-accent-gold">Enroll Your Child?</span>
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Contact us today to learn more about available spaces and begin your 
              child&apos;s journey at Nahem Academy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-gold text-white rounded-xl font-semibold text-lg hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <Phone size={20} />
                Call the School
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/260000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary-950 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </a>
            </div>

            {/* Contact Info Cards */}
            <div className="mt-16 grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="glass-dark rounded-2xl p-6 text-left">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-gold/20 rounded-xl flex items-center justify-center">
                    <MapPin className="text-accent-gold" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Visit Us</p>
                    <p className="text-white font-semibold">Mumbwa District, Zambia</p>
                  </div>
                </div>
              </div>
              <div className="glass-dark rounded-2xl p-6 text-left">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-gold/20 rounded-xl flex items-center justify-center">
                    <Clock className="text-accent-gold" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Office Hours</p>
                    <p className="text-white font-semibold">Mon - Fri: 7:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
