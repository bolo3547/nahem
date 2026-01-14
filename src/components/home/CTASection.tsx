import Link from 'next/link'
import { Phone, ArrowRight, MessageCircle, MapPin, Mail } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background - Split Design */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-primary-950" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-800 to-primary-950 hidden lg:block" />
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-wide relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
              <span className="text-accent-gold">Enrollment Open for 2024</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
              Give Your Child the Gift of
              <span className="block text-transparent bg-clip-text bg-gradient-gold mt-2">
                Quality Education
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-lg">
              Join the Nahem Academy family today. We welcome learners for Early
              Childhood Education, Primary School, and Secondary School.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/admissions"
                className="group inline-flex items-center gap-3 bg-accent-gold hover:bg-accent-gold-light text-primary-950 font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-glow text-lg"
              >
                Start Enrollment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-primary-950 font-semibold px-8 py-4 rounded-full transition-colors text-lg"
              >
                <Phone size={20} />
                Contact Us
              </Link>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/260000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white/70 hover:text-accent-gold transition-colors"
            >
              <MessageCircle size={20} />
              <span>Or reach us on WhatsApp for quick inquiries</span>
            </a>
          </div>

          {/* Right - Contact Card */}
          <div className="lg:pl-8">
            <div className="glass p-8 lg:p-10 rounded-3xl">
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-accent-gold" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Visit Us</h4>
                    <p className="text-white/70 text-sm leading-relaxed">
                      East of Kasalu Primary School,<br />
                      Nangoma, Mumbwa District, Zambia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-accent-gold" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Call Us</h4>
                    <a href="tel:+260000000000" className="text-white/70 text-sm hover:text-accent-gold transition-colors">
                      +260 XXX XXX XXX
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-accent-gold" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Email Us</h4>
                    <a href="mailto:info@nahemacademy.com" className="text-white/70 text-sm hover:text-accent-gold transition-colors">
                      info@nahemacademy.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm text-white/60 mb-4">Office Hours</p>
                <p className="text-white/90">Monday - Friday: 7:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
