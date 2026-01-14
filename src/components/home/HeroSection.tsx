'use client'

import Link from 'next/link'
import { ArrowRight, Play, Calendar, BookOpen, Award, Users } from 'lucide-react'

const quickLinks = [
  { icon: Calendar, label: 'School Calendar', href: '/about' },
  { icon: BookOpen, label: 'Curriculum', href: '/academics' },
  { icon: Award, label: 'Admissions', href: '/admissions' },
  { icon: Users, label: 'Parents Portal', href: '/contact' },
]

const stats = [
  { value: '500+', label: 'Students' },
  { value: '25+', label: 'Teachers' },
  { value: '95%', label: 'Pass Rate' },
  { value: '15+', label: 'Years' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0">
        {/* Background Image Placeholder - Replace with actual image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/hero-bg.jpg')`,
            backgroundColor: '#0a1628',
          }}
        />
        {/* Gradient Overlay - Finalsite Style */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-900/90 to-primary-800/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-transparent to-transparent" />
        
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-float animation-delay-1000" />
      </div>

      {/* Main Content */}
      <div className="relative container-wide min-h-screen">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-32 lg:py-40">
          {/* Left Content */}
          <div className="text-white animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
              <span className="text-accent-gold">Welcome to Nahem Academy</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              Nurturing
              <span className="block text-transparent bg-clip-text bg-gradient-gold mt-2">
                Future Leaders
              </span>
              <span className="block text-white/90 text-3xl sm:text-4xl lg:text-5xl mt-4">
                in Rural Zambia
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-white/80 max-w-xl mb-10 leading-relaxed">
              Providing quality education that combines academic excellence with character development, 
              preparing students for a successful future.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                href="/admissions"
                className="group inline-flex items-center gap-3 bg-accent-gold hover:bg-accent-gold-light text-primary-950 font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-glow text-lg"
              >
                Apply Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                className="group inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-lg"
              >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={16} fill="currentColor" />
                </div>
                Virtual Tour
              </button>
            </div>

            {/* Stats - Horizontal on Desktop */}
            <div className="hidden lg:flex items-center gap-8 pt-8 border-t border-white/10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl xl:text-4xl font-bold text-accent-gold">{stat.value}</div>
                  <div className="text-sm text-white/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Feature Card */}
          <div className="hidden lg:block animate-fade-in-up animation-delay-300">
            <div className="relative">
              {/* Main Feature Card */}
              <div className="glass p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-6">Why Choose Nahem Academy?</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-accent-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-accent-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Academic Excellence</h4>
                      <p className="text-sm text-white/70">Outstanding exam results with 95%+ pass rate</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Qualified Staff</h4>
                      <p className="text-sm text-white/70">Experienced and dedicated teachers</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Modern Curriculum</h4>
                      <p className="text-sm text-white/70">Zambian curriculum with global perspectives</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-accent-gold text-primary-950 px-6 py-3 rounded-2xl font-bold shadow-premium animate-float">
                2024 Enrollment Open
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="lg:hidden grid grid-cols-2 gap-4 pb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="glass p-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-accent-gold">{stat.value}</div>
              <div className="text-xs text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links Bar - Finalsite Style */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 -mb-12 lg:-mb-16">
            {quickLinks.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                className={`quick-link group flex items-center gap-4 p-6 lg:p-8 text-white transition-all duration-300 ${
                  index === 0 ? 'bg-primary-800 hover:bg-primary-700' :
                  index === 1 ? 'bg-primary-700 hover:bg-primary-600' :
                  index === 2 ? 'bg-accent-gold hover:bg-accent-gold-light text-primary-950' :
                  'bg-primary-600 hover:bg-primary-500'
                }`}
              >
                <link.icon size={24} className="group-hover:scale-110 transition-transform" />
                <span className="font-semibold">{link.label}</span>
                <ArrowRight size={18} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave Shape */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
