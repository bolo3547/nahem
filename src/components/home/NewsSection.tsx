'use client'

import Link from 'next/link'
import { ArrowRight, Calendar, Clock } from 'lucide-react'

const newsItems = [
  {
    id: 1,
    title: '2024 Academic Year Enrollment Now Open',
    excerpt: 'We are excited to announce that enrollment for the 2024 academic year is now open. Secure your child\'s spot today!',
    date: '2024-01-15',
    category: 'Admissions',
    image: null,
  },
  {
    id: 2,
    title: 'New Science Lab Equipment Arrives',
    excerpt: 'Nahem Academy has received new science laboratory equipment to enhance practical learning experiences for our students.',
    date: '2024-01-10',
    category: 'School Updates',
    image: null,
  },
  {
    id: 3,
    title: 'Parent-Teacher Conference Scheduled',
    excerpt: 'Mark your calendars! Our annual parent-teacher conference will be held next month. More details coming soon.',
    date: '2024-01-05',
    category: 'Events',
    image: null,
  },
]

const upcomingEvents = [
  { title: 'School Opens', date: 'January 8, 2024', time: '7:00 AM' },
  { title: 'Parent Meeting', date: 'January 20, 2024', time: '10:00 AM' },
  { title: 'Sports Day', date: 'February 15, 2024', time: '8:00 AM' },
]

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric' 
  })
}

export default function NewsSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-gray-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="container-wide relative">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-semibold text-primary-950 shadow-sm mb-4">
              <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
              Latest Updates
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-950">
              News &amp; Announcements
            </h2>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-primary-950 font-semibold hover:text-accent-gold transition-colors"
          >
            View All News
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {newsItems.slice(0, 2).map((item) => (
              <article 
                key={item.id} 
                className="news-card group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-premium transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl">📰</span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent-gold text-primary-950 text-xs font-bold rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Calendar size={14} />
                    {formatDate(item.date)}
                  </div>
                  <h3 className="text-lg font-bold text-primary-950 mb-2 group-hover:text-primary-700 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">
                    {item.excerpt}
                  </p>
                  <Link 
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-950 hover:text-accent-gold transition-colors"
                  >
                    Read More
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}

            {/* Third News - Full Width */}
            <article className="sm:col-span-2 group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-premium transition-all duration-300">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-1/3 aspect-video sm:aspect-auto bg-gradient-to-br from-primary-100 to-primary-200 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl">📰</span>
                  </div>
                </div>
                <div className="p-6 sm:w-2/3">
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded-full mb-3">
                    {newsItems[2].category}
                  </span>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar size={14} />
                    {formatDate(newsItems[2].date)}
                  </div>
                  <h3 className="text-lg font-bold text-primary-950 mb-2 group-hover:text-primary-700 transition-colors">
                    {newsItems[2].title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {newsItems[2].excerpt}
                  </p>
                  <Link 
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-950 hover:text-accent-gold transition-colors"
                  >
                    Read More
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Upcoming Events Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-primary-950 rounded-2xl p-6 lg:p-8 text-white sticky top-24">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="text-accent-gold" size={24} />
                Upcoming Events
              </h3>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div 
                    key={index}
                    className="group p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
                  >
                    <h4 className="font-semibold text-white group-hover:text-accent-gold transition-colors">
                      {event.title}
                    </h4>
                    <div className="flex items-center gap-4 mt-2 text-sm text-white/70">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {event.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-accent-gold text-primary-950 font-semibold py-3 rounded-xl hover:bg-accent-gold-light transition-colors"
              >
                View Full Calendar
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
