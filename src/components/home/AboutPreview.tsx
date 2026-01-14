import Link from 'next/link'
import { ArrowRight, Award, Target, Eye, CheckCircle2 } from 'lucide-react'

const highlights = [
  'Early Childhood Education (ECE)',
  'Complete Primary Program (Grades 1-7)',
  'Secondary Education (Form 1+)',
  'Qualified & Dedicated Teachers',
  'Safe Learning Environment',
  'Character Development Focus',
]

export default function AboutPreview() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent" />
      
      <div className="container-wide relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-premium">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 bg-primary-950/10 rounded-2xl flex items-center justify-center">
                        <span className="text-5xl">🏫</span>
                      </div>
                      <p className="text-primary-950/60 font-medium">
                        School Photo Coming Soon
                      </p>
                    </div>
                  </div>
                </div>
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/20 to-transparent" />
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -top-6 -left-6 bg-accent-gold text-primary-950 rounded-2xl p-5 shadow-premium animate-float hidden sm:block">
                <div className="text-center">
                  <div className="text-4xl font-bold">15+</div>
                  <div className="text-sm font-semibold opacity-80">Years of Excellence</div>
                </div>
              </div>

              {/* Motto Card */}
              <div className="absolute -bottom-8 -right-8 bg-primary-950 text-white rounded-2xl p-6 shadow-premium max-w-xs hidden md:block">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-accent-gold/20 rounded-xl flex items-center justify-center shrink-0">
                    <Award size={28} className="text-accent-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Motto</h4>
                    <p className="text-white/80 text-sm leading-relaxed">
                      Quality &amp; Excellence – guiding every child to success
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Shape */}
              <div className="absolute -z-10 -bottom-12 -left-12 w-48 h-48 bg-accent-gold/10 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/10 rounded-full text-sm font-semibold text-accent-gold mb-6">
              <span className="w-2 h-2 bg-accent-gold rounded-full" />
              About Nahem Academy
            </div>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-950 mb-6 leading-tight">
              Building Tomorrow&apos;s
              <span className="block text-transparent bg-clip-text bg-gradient-gold">
                Leaders Today
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Located in Kasalu, Nangoma – Mumbwa District, Nahem Academy is a private school 
              dedicated to nurturing young minds. We provide quality education from Early 
              Childhood through Secondary school, believing every child deserves excellence.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="group p-5 bg-gray-50 hover:bg-white rounded-2xl transition-all duration-300 hover:shadow-card">
                <div className="w-12 h-12 rounded-xl bg-accent-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Target size={24} className="text-accent-gold" />
                </div>
                <h4 className="font-bold text-primary-950 mb-2">Our Mission</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  To provide accessible, quality education that transforms lives and builds character.
                </p>
              </div>
              <div className="group p-5 bg-gray-50 hover:bg-white rounded-2xl transition-all duration-300 hover:shadow-card">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Eye size={24} className="text-primary-600" />
                </div>
                <h4 className="font-bold text-primary-950 mb-2">Our Vision</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  A community where every learner achieves their full potential and becomes a leader.
                </p>
              </div>
            </div>

            {/* Highlights List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 bg-primary-950 hover:bg-primary-800 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Discover Our Story
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
