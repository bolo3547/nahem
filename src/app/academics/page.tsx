import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import {
  Baby,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Clock,
  Users,
  Target,
  Sparkles,
  Brain,
  Heart,
  Palette,
  Calculator,
  Globe,
  FlaskConical,
  BookText,
  Languages,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Academics',
  description:
    'Explore our academic programs at Nahem Academy - Early Childhood Education (ECE), Primary School, and Secondary School in Mumbwa District, Zambia.',
}

const eceFeatures = [
  {
    icon: Sparkles,
    title: 'Play-Based Learning',
    description:
      'Children learn through structured play activities that develop cognitive, social, and motor skills.',
  },
  {
    icon: Brain,
    title: 'Early Literacy',
    description:
      'Introduction to letters, sounds, and basic reading through engaging stories and activities.',
  },
  {
    icon: Calculator,
    title: 'Numeracy Foundation',
    description:
      'Basic number concepts, counting, and simple math through hands-on activities and games.',
  },
  {
    icon: Heart,
    title: 'Social Development',
    description:
      'Building friendships, sharing, and learning to work together in a caring environment.',
  },
]

const primarySubjects = [
  { icon: BookText, name: 'English Language' },
  { icon: Calculator, name: 'Mathematics' },
  { icon: FlaskConical, name: 'Integrated Science' },
  { icon: Globe, name: 'Social Studies' },
  { icon: Languages, name: 'Zambian Languages' },
  { icon: Palette, name: 'Creative Arts' },
  { icon: Heart, name: 'Religious Education' },
  { icon: Users, name: 'Physical Education' },
]

const secondarySubjects = [
  'English Language',
  'Mathematics',
  'Integrated Science',
  'Social Studies',
  'Zambian Languages',
  'Religious Education',
  'Computer Studies',
  'Business Studies',
]

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        badge="Academic Programs"
        title="Education for"
        highlightedText="Every Stage"
        description="At Nahem Academy, we offer comprehensive education from Early Childhood through Secondary School. Our programs follow the Zambian curriculum while incorporating innovative teaching methods."
      >
        {/* Program Quick Links */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#ece"
            className="group px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-accent-gold hover:text-primary-950 transition-all"
          >
            <span className="flex items-center gap-2">
              <Baby size={18} />
              ECE Program
            </span>
          </a>
          <a
            href="#primary"
            className="group px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-accent-gold hover:text-primary-950 transition-all"
          >
            <span className="flex items-center gap-2">
              <BookOpen size={18} />
              Primary School
            </span>
          </a>
          <a
            href="#secondary"
            className="group px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-accent-gold hover:text-primary-950 transition-all"
          >
            <span className="flex items-center gap-2">
              <GraduationCap size={18} />
              Secondary
            </span>
          </a>
        </div>
      </PageHero>

      {/* ECE Section */}
      <section className="py-20 lg:py-28 bg-white" id="ece">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 rounded-full text-rose-700 text-sm font-semibold mb-6">
                <Baby size={18} />
                Ages 3-6 Years
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-primary-950 mb-6">
                Early Childhood Education (ECE)
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
              Our ECE program provides a nurturing foundation for young learners.
              Through play-based activities and structured learning, children
              develop the cognitive, social, and emotional skills they need to
              succeed in primary school and beyond.
            </p>

            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-primary-950">Program Highlights:</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Pre-reading and pre-writing skills',
                  'Number recognition and counting',
                  'Creative arts and music',
                  'Social interaction skills',
                  'Physical development activities',
                  'Language development',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-pink-500 shrink-0" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>Morning Session</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} />
                <span>Small Class Sizes</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {eceFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-pink-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon size={24} className="text-pink-600" />
                </div>
                <h4 className="font-semibold text-primary-950 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Outcomes */}
        <div className="mt-16 bg-gradient-to-r from-pink-50 to-pink-100/50 rounded-3xl p-8 md:p-10">
          <h3 className="text-xl font-bold text-primary-950 mb-6">
            ECE Learning Outcomes
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-pink-700 mb-2">
                Cognitive Development
              </h4>
              <p className="text-gray-600 text-sm">
                Children develop problem-solving skills, memory, and the ability
                to follow instructions through engaging activities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-pink-700 mb-2">
                Social-Emotional Growth
              </h4>
              <p className="text-gray-600 text-sm">
                Learners build confidence, learn to share, and develop healthy
                relationships with peers and teachers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-pink-700 mb-2">
                School Readiness
              </h4>
              <p className="text-gray-600 text-sm">
                By the end of ECE, children are prepared with foundational skills
                for a smooth transition to Grade 1.
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Primary Section */}
      <section className="py-20 lg:py-28 bg-neutral-soft" id="primary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-primary-950 mb-6">
                Primary School Subjects
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {primarySubjects.map((subject, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <subject.icon size={20} className="text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {subject.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-semibold mb-6">
              <BookOpen size={18} />
              Grades 1-7
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-6">
              Primary School
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              Our Primary School program provides a comprehensive education
              following the Zambian curriculum. We focus on building strong
              foundations in literacy, numeracy, and critical thinking while
              nurturing each learner&apos;s unique abilities.
            </p>

            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-primary-950">
                Teaching Approach:
              </h4>
              <ul className="space-y-3">
                {[
                  'Learner-centered instruction that engages every child',
                  'Regular assessments to track progress',
                  'Practical activities to reinforce concepts',
                  'Individual support for learners who need extra help',
                  'Integration of moral and character education',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-blue-500 shrink-0 mt-0.5"
                    />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Target size={16} />
                <span>Zambian Curriculum</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} />
                <span>Qualified Teachers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Outcomes */}
        <div className="mt-16 bg-white rounded-3xl p-8 md:p-10 shadow-lg">
          <h3 className="text-xl font-bold text-primary-950 mb-6">
            Primary School Learning Outcomes
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-blue-700 mb-2">
                Academic Excellence
              </h4>
              <p className="text-gray-600 text-sm">
                Learners develop strong skills in reading, writing, mathematics,
                and science that prepare them for secondary education.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-2">
                Critical Thinking
              </h4>
              <p className="text-gray-600 text-sm">
                Students learn to analyze information, solve problems, and think
                independently through various classroom activities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-2">
                Character Development
              </h4>
              <p className="text-gray-600 text-sm">
                Beyond academics, learners develop integrity, responsibility, and
                respect for others and their community.
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Secondary Section */}
      <section className="py-20 lg:py-28 bg-white" id="secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-semibold mb-6">
              <GraduationCap size={18} />
              Form 1 (Grade 8)
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-6">
              Secondary School
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              Our Secondary School program prepares learners for academic success
              at higher levels. Currently offering Form 1, we provide quality
              instruction with subject specialist teachers who help students
              transition smoothly from primary to secondary education.
            </p>

            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-primary-950">
                Program Features:
              </h4>
              <ul className="space-y-3">
                {[
                  'Subject specialist teachers for each discipline',
                  'Preparation for national examinations',
                  'Focus on analytical and critical thinking skills',
                  'Career guidance and counseling',
                  'Extracurricular activities and clubs',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-green-500 shrink-0 mt-0.5"
                    />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Target size={16} />
                <span>Exam Preparation</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} />
                <span>Subject Specialists</span>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-green-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-primary-950 mb-6">
                Secondary Subjects Offered
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {secondarySubjects.map((subject, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl"
                  >
                    <CheckCircle2 size={18} className="text-green-500" />
                    <span className="text-sm font-medium text-gray-700">
                      {subject}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-green-200">
                <p className="text-sm text-gray-600">
                  <strong className="text-green-700">Note:</strong> Subject
                  offerings may be expanded as the school grows. Contact us for
                  the most current information.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Outcomes */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 md:p-10">
          <h3 className="text-xl font-bold text-primary-950 mb-6">
            Secondary School Learning Outcomes
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-green-700 mb-2">
                Academic Preparation
              </h4>
              <p className="text-gray-600 text-sm">
                Students develop advanced knowledge and skills needed for higher
                forms and future examinations.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-green-700 mb-2">
                Independent Learning
              </h4>
              <p className="text-gray-600 text-sm">
                Learners develop self-study habits, time management, and the
                ability to take responsibility for their education.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-green-700 mb-2">
                Future Readiness
              </h4>
              <p className="text-gray-600 text-sm">
                Students are prepared with knowledge, skills, and values needed
                for continued education and life success.
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Enroll Your Child?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Join Nahem Academy and give your child the quality education they
            deserve. We welcome learners at ECE, Primary, and Secondary levels.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/admissions"
              className="group inline-flex items-center gap-3 bg-accent-gold hover:bg-accent-gold-light text-primary-950 font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Start Enrollment
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-primary-950 font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
