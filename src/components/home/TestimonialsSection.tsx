'use client'

import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    quote:
      'Nahem Academy has provided my children with a strong foundation. The teachers are caring and dedicated to helping every child succeed.',
    author: 'Parent',
    role: 'Kasalu Community',
    rating: 5,
  },
  {
    quote:
      'The school focuses on both academics and character development. My child has grown so much since joining Nahem Academy.',
    author: 'Guardian',
    role: 'Nangoma Area',
    rating: 5,
  },
  {
    quote:
      'I appreciate how the school keeps us informed about our children\'s progress. The teachers truly care about each learner.',
    author: 'Parent',
    role: 'Mumbwa District',
    rating: 5,
  },
]

const stats = [
  { value: '500+', label: 'Students Enrolled' },
  { value: '95%', label: 'Pass Rate' },
  { value: '15+', label: 'Years Experience' },
  { value: '100%', label: 'Parent Satisfaction' },
]

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-gray-50 to-transparent" />

      <div className="container-wide relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full text-sm font-semibold text-primary-700 mb-6">
            <span className="w-2 h-2 bg-primary-500 rounded-full" />
            Community Voices
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-950 mb-6">
            What Parents Say
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Hear from families in our community about their experience with Nahem Academy.
          </p>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="relative bg-primary-950 rounded-3xl p-8 lg:p-12 text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote size={120} />
            </div>

            <div className="relative">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-accent-gold fill-accent-gold" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl lg:text-2xl leading-relaxed mb-8">
                &quot;{testimonials[activeIndex].quote}&quot;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">{testimonials[activeIndex].author}</p>
                    <p className="text-white/70">{testimonials[activeIndex].role}</p>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-12 h-12 rounded-full bg-accent-gold hover:bg-accent-gold-light text-primary-950 flex items-center justify-center transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === activeIndex 
                        ? 'w-8 bg-accent-gold' 
                        : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-card transition-all duration-300"
            >
              <div className="text-4xl lg:text-5xl font-bold text-primary-950 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
