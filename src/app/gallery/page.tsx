import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui'
import { Camera, ImageIcon, ArrowRight, Sparkles, Play, Images, Calendar, MapPin, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'View photos from Nahem Academy - school activities, events, and campus life in Kasalu, Nangoma, Mumbwa District, Zambia.',
}

// Placeholder gallery items - ready for real photos
const galleryItems = [
  {
    id: 1,
    category: 'Campus',
    title: 'School Buildings',
    description: 'Our campus facilities',
    gradient: 'from-blue-500 to-indigo-600',
    emoji: '🏫',
  },
  {
    id: 2,
    category: 'Classroom',
    title: 'Learning in Action',
    description: 'Students engaged in lessons',
    gradient: 'from-violet-500 to-purple-600',
    emoji: '📚',
  },
  {
    id: 3,
    category: 'ECE',
    title: 'Early Childhood',
    description: 'Young learners at play',
    gradient: 'from-pink-500 to-rose-600',
    emoji: '🎨',
  },
  {
    id: 4,
    category: 'Activities',
    title: 'School Activities',
    description: 'Events and celebrations',
    gradient: 'from-amber-500 to-orange-600',
    emoji: '🎉',
  },
  {
    id: 5,
    category: 'Primary',
    title: 'Primary Classes',
    description: 'Primary school learning',
    gradient: 'from-emerald-500 to-green-600',
    emoji: '✏️',
  },
  {
    id: 6,
    category: 'Events',
    title: 'School Events',
    description: 'Community gatherings',
    gradient: 'from-cyan-500 to-teal-600',
    emoji: '🤝',
  },
  {
    id: 7,
    category: 'Sports',
    title: 'Physical Education',
    description: 'Sports and games',
    gradient: 'from-red-500 to-rose-600',
    emoji: '⚽',
  },
  {
    id: 8,
    category: 'Graduation',
    title: 'Celebrations',
    description: 'Achievement ceremonies',
    gradient: 'from-accent-gold to-amber-600',
    emoji: '🎓',
  },
  {
    id: 9,
    category: 'Community',
    title: 'Community Events',
    description: 'School and community',
    gradient: 'from-indigo-500 to-blue-600',
    emoji: '🌟',
  },
]

const categories = [
  { name: 'All', count: 9 },
  { name: 'Campus', count: 1 },
  { name: 'Classroom', count: 1 },
  { name: 'ECE', count: 1 },
  { name: 'Primary', count: 1 },
  { name: 'Activities', count: 2 },
  { name: 'Events', count: 2 },
]

const featuredSections = [
  {
    title: 'Classroom Life',
    description: 'See our learners engaged in various classroom activities, from ECE play-based learning to secondary school lessons.',
    emoji: '📚',
    gradient: 'from-blue-500 to-indigo-600',
    lightBg: 'from-blue-50 to-indigo-50',
  },
  {
    title: 'School Events',
    description: 'Celebrations, sports days, and community events that bring our school family together throughout the year.',
    emoji: '🎉',
    gradient: 'from-accent-gold to-amber-600',
    lightBg: 'from-amber-50 to-orange-50',
  },
  {
    title: 'ECE Activities',
    description: 'Our youngest learners exploring, creating, and discovering through play-based activities in a nurturing environment.',
    emoji: '🎨',
    gradient: 'from-pink-500 to-rose-600',
    lightBg: 'from-pink-50 to-rose-50',
  },
  {
    title: 'Our Campus',
    description: 'Tour our school grounds, classrooms, and facilities that provide a safe and inspiring learning environment.',
    emoji: '🏫',
    gradient: 'from-emerald-500 to-green-600',
    lightBg: 'from-emerald-50 to-green-50',
  },
]

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="School Gallery"
        badgeIcon={Camera}
        title="Life at"
        highlightedText="Nahem Academy"
        description="Explore moments from our school – classroom activities, events, and the vibrant community life at Nahem Academy."
      />

      {/* Gallery Categories */}
      <div className="relative -mt-8 z-20">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <button
                  key={category.name}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                    index === 0
                      ? 'bg-primary-950 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-950'
                  }`}
                >
                  {category.name}
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    index === 0 ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-20`} />
                
                {/* Placeholder Content */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center p-6">
                  <span className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-500">{item.emoji}</span>
                  <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r ${item.gradient} text-white mb-2`}>
                    {item.category}
                  </span>
                  <p className="text-gray-600 text-sm text-center font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-95 transition-all duration-500 flex flex-col items-center justify-center p-6`}>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
                    <Play className="text-white" size={32} />
                  </div>
                  <span className="text-white/80 text-xs font-bold uppercase tracking-wider mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-xl text-center mb-1">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm text-center">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Message */}
          <div className="mt-16 bg-gradient-to-br from-primary-50 to-blue-50 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden border border-primary-100">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-gold/20 rounded-full blur-3xl opacity-50" />
            
            <div className="relative z-10">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                <Images size={48} className="text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
                More Photos <span className="text-accent-gold">Coming Soon</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                We are building our photo gallery to showcase the wonderful moments at Nahem Academy. 
                Check back soon for photos of our campus, classrooms, events, and the amazing learners 
                who make our school special.
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-xl text-primary-950 font-semibold shadow-lg">
                <Sparkles size={18} className="text-accent-gold" />
                Follow us on Facebook for regular updates!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-20 md:py-28 bg-neutral-soft relative overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent-gold/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-primary-950 text-sm font-semibold mb-4 shadow-sm">
              <Sparkles size={16} />
              Featured
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
              School <span className="text-accent-gold">Highlights</span>
            </h2>
            <p className="text-lg text-gray-600">
              Special moments and achievements from Nahem Academy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredSections.map((section, index) => (
              <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className={`aspect-video bg-gradient-to-br ${section.lightBg} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent" />
                  <div className="text-center p-6 relative z-10">
                    <span className="text-7xl mb-4 block group-hover:scale-125 transition-transform duration-500">{section.emoji}</span>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${section.gradient} rounded-full text-white text-sm font-semibold`}>
                      <Camera size={14} />
                      Photos Coming Soon
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-primary-950 mb-3 group-hover:text-accent-gold transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {section.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 rounded-full text-accent-gold text-sm font-semibold mb-6">
              <MapPin size={16} />
              Visit Our Campus
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Want to See Our School <span className="text-accent-gold">in Person?</span>
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              The best way to experience Nahem Academy is to visit us. Contact us to schedule a tour of our campus.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-gold text-white rounded-xl font-semibold text-lg hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <Calendar size={20} />
                Schedule a Visit
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary-950 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Learn About Enrollment
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <div className="glass-dark rounded-xl px-6 py-3 flex items-center gap-3">
                <Phone className="text-accent-gold" size={18} />
                <span className="text-white/90">+260 XXX XXX XXX</span>
              </div>
              <div className="glass-dark rounded-xl px-6 py-3 flex items-center gap-3">
                <MapPin className="text-accent-gold" size={18} />
                <span className="text-white/90">Kasalu, Nangoma – Mumbwa</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
