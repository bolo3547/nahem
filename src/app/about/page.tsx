import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  BookOpen,
  Shield,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Nahem Academy - a private school in Kasalu, Nangoma, Mumbwa District, Zambia. Our mission, vision, and commitment to quality education.',
}

const coreValues = [
  {
    icon: Award,
    title: 'Excellence',
    description:
      'We strive for the highest standards in teaching and learning, encouraging every learner to reach their full potential.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description:
      'We uphold honesty and moral principles in all our interactions with learners, parents, and the community.',
  },
  {
    icon: Users,
    title: 'Respect',
    description:
      'We value every individual and foster a culture of mutual respect among learners, teachers, and families.',
  },
  {
    icon: Shield,
    title: 'Responsibility',
    description:
      'We teach learners to be accountable for their actions and to contribute positively to their community.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We embrace creative teaching methods and encourage learners to think critically and solve problems.',
  },
  {
    icon: BookOpen,
    title: 'Commitment',
    description:
      'We are dedicated to the continuous improvement of our educational programs and learner outcomes.',
  },
]

const whyChooseUs = [
  'Qualified and dedicated teaching staff',
  'Safe and nurturing learning environment',
  'Individual attention for every learner',
  'Strong community partnerships',
  'Focus on both academics and character',
  'Modern teaching approaches',
  'Regular progress communication',
  'Affordable private education',
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Nahem Academy"
        title="Building Futures Through"
        highlightedText="Quality Education"
        description="Nahem Academy is a private school located in Kasalu, Nangoma – Mumbwa District, Zambia. We are dedicated to providing accessible, quality education that transforms lives."
      />

      {/* Our Story Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/10 rounded-full text-sm font-semibold text-accent-gold mb-6">
                <span className="w-2 h-2 bg-accent-gold rounded-full" />
                Our Story
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-950 mb-6">
                A School Born from Community Need
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Nahem Academy was established to serve the educational needs of
                  children in Kasalu, Nangoma and the surrounding communities in
                  Mumbwa District. Located east of Kasalu Primary School, we
                  recognized the need for a private institution that could provide
                  quality education with personal attention to every learner.
                </p>
                <p>
                  Our school offers a complete educational journey from Early
                  Childhood Education (ECE) through Primary School and into
                  Secondary School. We follow the Zambian curriculum while
                  incorporating innovative teaching methods that help learners
                  grasp concepts effectively.
                </p>
                <p>
                  At Nahem Academy, we believe that every child deserves the
                  opportunity to learn, grow, and succeed. Our motto, &quot;Quality &amp;
                  Excellence,&quot; guides everything we do – from classroom
                  instruction to character development.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl overflow-hidden shadow-premium">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 bg-primary-950/10 rounded-2xl flex items-center justify-center">
                      <span className="text-5xl">🏫</span>
                    </div>
                    <p className="text-primary-950/70 font-medium">
                      School Campus Photo
                    </p>
                    <p className="text-primary-950/50 text-sm mt-1">Coming Soon</p>
                  </div>
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-accent-gold text-primary-950 rounded-2xl p-6 shadow-premium max-w-xs hidden sm:block">
                <p className="font-bold text-lg mb-1">Our Motto</p>
                <p className="opacity-80">Quality &amp; Excellence</p>
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-6 -left-6 bg-primary-950 text-white rounded-2xl p-5 shadow-premium hidden sm:block">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-gold">15+</div>
                  <div className="text-sm opacity-80">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="premium-card bg-white rounded-3xl p-8 lg:p-10">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} className="text-primary-950" />
              </div>
              <h3 className="text-2xl font-bold text-primary-950 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                To provide accessible, quality education that nurtures the
                intellectual, social, and moral development of every learner. We
                are committed to creating a supportive environment where children
                can discover their potential and build strong foundations for
                lifelong success.
              </p>
              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500 italic">
                  &quot;Empowering young minds to achieve their dreams&quot;
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-primary-950 rounded-3xl p-8 lg:p-10 shadow-premium">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} className="text-accent-gold" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/80 leading-relaxed mb-6">
                To be a leading educational institution in Mumbwa District,
                recognized for academic excellence and holistic child development.
                We envision a community where every learner has the opportunity to
                achieve their full potential and become a responsible, productive
                citizen.
              </p>
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-white/60 italic">
                  &quot;Building tomorrow&apos;s leaders today&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container-wide">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full text-sm font-semibold text-primary-700 mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full" />
              Our Values
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-950 mb-4">
              Principles That Guide Us
            </h2>
            <p className="text-lg text-gray-600">
              These core values shape our approach to education and define who we are as a school community.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="group premium-card bg-white rounded-2xl p-6 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 group-hover:bg-accent-gold/20 flex items-center justify-center shrink-0 transition-colors">
                    <value.icon
                      size={28}
                      className="text-primary-950 group-hover:text-accent-gold transition-colors"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-primary-950 mb-2">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/10 rounded-full text-sm font-semibold text-accent-gold mb-6">
                <span className="w-2 h-2 bg-accent-gold rounded-full" />
                Why Choose Us
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-950 mb-4">
                Education That Makes a Difference
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                At Nahem Academy, we go beyond academics to prepare learners for life.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/admissions"
                className="group inline-flex items-center gap-3 bg-primary-950 hover:bg-primary-800 text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Begin Your Child&apos;s Journey
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-gradient-to-br from-primary-200 to-primary-300 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <span className="text-4xl block mb-2">👨‍🏫</span>
                  <p className="text-primary-950/70 font-medium text-sm">
                    Qualified Teachers
                  </p>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-accent-gold/30 to-accent-gold/50 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <span className="text-4xl block mb-2">📚</span>
                  <p className="text-primary-950/70 font-medium text-sm">
                    Quality Learning
                  </p>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <span className="text-4xl block mb-2">🤝</span>
                  <p className="text-primary-950/70 font-medium text-sm">
                    Community Focus
                  </p>
                </div>
              </div>
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <span className="text-4xl block mb-2">⭐</span>
                  <p className="text-primary-950/70 font-medium text-sm">
                    Excellence
                  </p>
                </div>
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
            Ready to Join Our School Family?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            We welcome learners at all levels – ECE, Primary, and Secondary.
            Contact us today to learn more about enrollment.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/admissions"
              className="group inline-flex items-center gap-3 bg-accent-gold hover:bg-accent-gold-light text-primary-950 font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Apply Now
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
