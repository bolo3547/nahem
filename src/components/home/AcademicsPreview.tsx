import Link from 'next/link'
import { Baby, BookOpen, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react'

const programs = [
  {
    icon: Baby,
    title: 'Early Childhood Education',
    shortTitle: 'ECE',
    ages: 'Ages 3-6',
    description:
      'A nurturing environment where young learners develop foundational skills through play-based learning.',
    features: [
      'Play-based learning',
      'Early literacy & numeracy',
      'Social development',
      'Creative activities',
    ],
    gradient: 'from-rose-500 to-pink-600',
    lightBg: 'bg-rose-50',
    iconColor: 'text-rose-500',
    href: '/academics#ece',
  },
  {
    icon: BookOpen,
    title: 'Primary School',
    shortTitle: 'Primary',
    ages: 'Grades 1-7',
    description:
      'Comprehensive primary education following the Zambian curriculum, building strong foundations.',
    features: [
      'Zambian curriculum',
      'Core subjects mastery',
      'Character development',
      'Extra-curricular activities',
    ],
    gradient: 'from-blue-500 to-indigo-600',
    lightBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
    href: '/academics#primary',
  },
  {
    icon: GraduationCap,
    title: 'Secondary School',
    shortTitle: 'Form 1+',
    ages: 'Grade 8+',
    description:
      'Preparing students for academic excellence with qualified teachers and comprehensive coverage.',
    features: [
      'Subject specialists',
      'Exam preparation',
      'Future-ready skills',
      'Career guidance',
    ],
    gradient: 'from-emerald-500 to-green-600',
    lightBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    href: '/academics#secondary',
  },
]

export default function AcademicsPreview() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background - Finalsite Style Overlap */}
      <div className="absolute inset-0 bg-gray-50" />
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-white" />
      
      <div className="container-wide relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-950 rounded-full text-sm font-semibold text-white mb-6">
            <span className="w-2 h-2 bg-accent-gold rounded-full" />
            Our Programs
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
            Education for Every Stage
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            From early childhood through secondary school, we provide quality education 
            tailored to each developmental stage of your child&apos;s journey.
          </p>
        </div>

        {/* Programs Grid - Premium Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Link
              key={index}
              href={program.href}
              className="group relative"
            >
              <div className="premium-card h-full bg-white rounded-3xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2">
                {/* Top Gradient Bar */}
                <div className={`h-1.5 bg-gradient-to-r ${program.gradient}`} />

                <div className="p-8">
                  {/* Icon & Badge Row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 ${program.lightBg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <program.icon size={32} className={program.iconColor} />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${program.lightBg} ${program.iconColor}`}>
                      {program.ages}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-primary-950 mb-3 group-hover:text-primary-700 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {program.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Link */}
                  <div className="flex items-center gap-2 text-primary-950 font-semibold text-sm group-hover:text-accent-gold transition-colors">
                    <span>Explore Program</span>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link
            href="/academics"
            className="inline-flex items-center gap-3 border-2 border-primary-950 text-primary-950 hover:bg-primary-950 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
          >
            View All Academic Programs
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
