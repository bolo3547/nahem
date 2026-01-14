import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import {
  Users,
  Award,
  Heart,
  BookOpen,
  Baby,
  GraduationCap,
  Phone,
  MessageCircle,
  CheckCircle2,
  MapPin,
  Clock,
  Briefcase,
  ArrowRight,
  Sparkles,
  Star,
  Building,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join our teaching team at Nahem Academy. View current vacancies for ECE, Primary, and Secondary teachers in Mumbwa District, Zambia.',
}

const teacherQualities = [
  {
    icon: Award,
    title: 'Qualified & Certified',
    description:
      'Our teachers hold relevant qualifications and teaching certifications recognized in Zambia.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Heart,
    title: 'Passionate Educators',
    description:
      'We look for teachers who genuinely care about student success and development.',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Users,
    title: 'Community-Minded',
    description:
      'Teachers who understand and connect with our rural community context.',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learners',
    description:
      'Educators committed to professional growth and improving teaching practices.',
    color: 'from-emerald-500 to-green-600',
  },
]

const vacancies = [
  {
    title: 'ECE Teacher',
    level: 'Early Childhood Education',
    icon: Baby,
    gradient: 'from-pink-500 to-rose-600',
    lightBg: 'bg-pink-50',
    lightBorder: 'border-pink-100',
    checkColor: 'text-pink-600',
    badgeColor: 'bg-pink-100 text-pink-700',
    requirements: [
      'ECE teaching certificate or diploma',
      'Experience with young children (3-6 years)',
      'Patience and creativity',
      'Understanding of play-based learning',
    ],
    responsibilities: [
      'Deliver age-appropriate lessons',
      'Create engaging learning activities',
      'Monitor child development',
      'Communicate with parents',
    ],
  },
  {
    title: 'Primary School Teacher',
    level: 'Primary Education (Grades 1-7)',
    icon: BookOpen,
    gradient: 'from-blue-500 to-indigo-600',
    lightBg: 'bg-blue-50',
    lightBorder: 'border-blue-100',
    checkColor: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    requirements: [
      'Primary teaching certificate or diploma',
      'Knowledge of Zambian curriculum',
      'Strong communication skills',
      'Classroom management experience',
    ],
    responsibilities: [
      'Teach assigned subjects effectively',
      'Prepare lesson plans and materials',
      'Assess student progress',
      'Participate in school activities',
    ],
  },
  {
    title: 'Secondary School Teacher',
    level: 'Secondary Education (Form 1)',
    icon: GraduationCap,
    gradient: 'from-emerald-500 to-green-600',
    lightBg: 'bg-emerald-50',
    lightBorder: 'border-emerald-100',
    checkColor: 'text-emerald-600',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    requirements: [
      'Secondary teaching qualification',
      'Subject specialization',
      'Experience preparing students for exams',
      'Strong subject knowledge',
    ],
    responsibilities: [
      'Deliver subject-specific instruction',
      'Prepare students for examinations',
      'Develop teaching materials',
      'Mentor and guide students',
    ],
  },
]

const benefits = [
  { text: 'Competitive compensation', icon: Star },
  { text: 'Professional development', icon: Award },
  { text: 'Supportive environment', icon: Heart },
  { text: 'Growing institution', icon: Building },
  { text: 'Community impact', icon: Users },
  { text: 'Collaborative team', icon: Briefcase },
]

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="We're Hiring"
        badgeIcon={Briefcase}
        title="Join Our"
        highlightedText="Teaching Team"
        description="Nahem Academy is looking for dedicated teachers who share our passion for quality education. Join us in shaping the future of learners in Kasalu, Nangoma and the surrounding communities."
      />

      {/* Quick Apply Bar */}
      <div className="relative -mt-8 z-20">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-accent-gold to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="text-white" size={28} />
                </div>
                <div>
                  <p className="font-bold text-lg text-primary-950">Multiple Positions Available</p>
                  <p className="text-gray-600">ECE, Primary & Secondary Teachers needed</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/careers/apply"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent-gold text-white rounded-xl font-semibold hover:bg-amber-500 transition-all duration-300 shadow-lg"
                >
                  Apply Online
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="#vacancies"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-950 text-white rounded-xl font-semibold hover:bg-primary-800 transition-all duration-300 shadow-lg"
                >
                  View Vacancies
                  <ArrowRight size={18} />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-primary-950 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                >
                  <Phone size={18} />
                  Contact HR
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Teachers Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full text-primary-950 text-sm font-semibold mb-4">
                <Users size={16} />
                Our Team
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
                Dedicated <span className="text-accent-gold">Educators</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                At Nahem Academy, our teachers are the heart of our school. We invest in qualified, 
                passionate educators who are committed to every learner&apos;s success. Whether in the 
                ECE classroom or secondary level, our teachers create engaging learning environments 
                that help every child thrive.
              </p>

              <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-3xl p-8 border border-primary-100">
                <h4 className="font-bold text-primary-950 mb-6 text-lg">
                  What We Look For in Teachers:
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Teaching qualification',
                    'Passion for education',
                    'Strong ethics',
                    'Team collaboration',
                    'Adaptability',
                    'Community focus',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm">
                      <CheckCircle2 size={18} className="text-accent-gold shrink-0" />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {teacherQualities.map((quality, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-6 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${quality.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  <div className={`w-14 h-14 bg-gradient-to-br ${quality.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <quality.icon size={28} className="text-white" />
                  </div>
                  <h4 className="font-bold text-primary-950 mb-2 group-hover:text-accent-gold transition-colors">
                    {quality.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{quality.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Current Vacancies */}
      <section className="py-20 md:py-28 bg-neutral-soft relative overflow-hidden" id="vacancies">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-20 left-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent-gold/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-primary-950 text-sm font-semibold mb-4 shadow-sm">
              <Briefcase size={16} />
              Opportunities
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
              Current Teaching <span className="text-accent-gold">Vacancies</span>
            </h2>
            <p className="text-lg text-gray-600">
              We are recruiting qualified teachers for the following positions. If you&apos;re passionate 
              about education and want to make a difference, we&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {vacancies.map((vacancy, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`bg-gradient-to-r ${vacancy.gradient} p-8 relative overflow-hidden`}>
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full" />
                  <div className="relative flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <vacancy.icon size={32} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xl">{vacancy.title}</h3>
                      <p className="text-white/90">{vacancy.level}</p>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  {/* Requirements */}
                  <div className="mb-6">
                    <h4 className="font-bold text-primary-950 mb-4 flex items-center gap-2">
                      <CheckCircle2 size={18} className={vacancy.checkColor} />
                      Requirements
                    </h4>
                    <ul className="space-y-3">
                      {vacancy.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className={`w-5 h-5 ${vacancy.lightBg} rounded-full flex items-center justify-center shrink-0 mt-0.5`}>
                            <div className={`w-2 h-2 bg-gradient-to-r ${vacancy.gradient} rounded-full`} />
                          </div>
                          <span className="text-gray-600 text-sm">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-6">
                    <h4 className="font-bold text-primary-950 mb-4">Key Responsibilities</h4>
                    <ul className="space-y-3">
                      {vacancy.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ArrowRight size={14} className="text-gray-400 shrink-0 mt-1" />
                          <span className="text-gray-600 text-sm">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Apply Badge */}
                  <div className="pt-4 border-t border-gray-100">
                    <span className={`inline-flex items-center gap-2 px-4 py-2 ${vacancy.badgeColor} rounded-full text-sm font-semibold`}>
                      <Sparkles size={14} />
                      Accepting Applications
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/10 rounded-full text-accent-gold text-sm font-semibold mb-4">
                <Sparkles size={16} />
                Apply Now
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
                How to <span className="text-accent-gold">Apply</span>
              </h2>
              <p className="text-lg text-gray-600 mb-10">
                Interested in joining our team? Here&apos;s how to submit your application.
              </p>

              <div className="space-y-6">
                {[
                  {
                    step: 1,
                    title: 'Apply Online',
                    desc: 'Fill out our online application form with your details, qualifications, and upload your CV.',
                    color: 'from-accent-gold to-amber-600',
                  },
                  {
                    step: 2,
                    title: 'Application Review',
                    desc: 'Our HR team will review your application and documents within 5-7 business days.',
                    color: 'from-blue-500 to-indigo-600',
                  },
                  {
                    step: 3,
                    title: 'Interview Process',
                    desc: 'Shortlisted candidates will be contacted for an interview at the school.',
                    color: 'from-violet-500 to-purple-600',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-5 group">
                    <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <span className="font-bold text-white text-xl">{item.step}</span>
                    </div>
                    <div className="pt-1">
                      <h4 className="font-bold text-primary-950 text-lg mb-1">
                        {item.title}
                      </h4>
                      <p className="text-gray-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Methods */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/careers/apply"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-accent-gold text-white rounded-xl font-semibold hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Briefcase size={20} />
                  Apply Online Now
                </Link>
                <a
                  href="https://wa.me/260000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <MessageCircle size={20} />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Benefits Card */}
            <div className="bg-gradient-to-br from-primary-950 to-primary-900 rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 rounded-full text-accent-gold text-sm font-semibold mb-6">
                  <Star size={16} />
                  Benefits
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-8">Why Teach at Nahem Academy?</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white/5 rounded-xl p-3 backdrop-blur-sm">
                      <benefit.icon size={20} className="text-accent-gold shrink-0" />
                      <span className="text-white/90 text-sm font-medium">{benefit.text}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex items-center gap-4 text-white/80">
                    <div className="w-10 h-10 bg-accent-gold/20 rounded-xl flex items-center justify-center">
                      <MapPin size={18} className="text-accent-gold" />
                    </div>
                    <span>Located at Kasalu, Nangoma – Mumbwa District</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/80">
                    <div className="w-10 h-10 bg-accent-gold/20 rounded-xl flex items-center justify-center">
                      <Clock size={18} className="text-accent-gold" />
                    </div>
                    <span>Full-time positions available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-primary-950 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 rounded-full text-accent-gold text-sm font-semibold mb-6">
              <Heart size={16} />
              Make a Difference
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to <span className="text-accent-gold">Shape the Future?</span>
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join Nahem Academy and be part of a team that&apos;s transforming education in our community. 
              Apply today!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/careers/apply"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-gold text-white rounded-xl font-semibold text-lg hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <Briefcase size={20} />
                Apply Online
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/260000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary-950 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <MessageCircle size={20} />
                WhatsApp Application
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
