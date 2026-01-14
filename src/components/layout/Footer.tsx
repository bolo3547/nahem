'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Clock,
  ArrowRight,
  ChevronRight,
} from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Academics', href: '/academics' },
  { name: 'Admissions', href: '/admissions' },
  { name: 'Enroll Now', href: '/enroll' },
  { name: 'Fees', href: '/fees' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
]

const academicLinks = [
  { name: 'Early Childhood Education', href: '/academics#ece' },
  { name: 'Primary School', href: '/academics#primary' },
  { name: 'Secondary School', href: '/academics#secondary' },
  { name: 'Teaching Vacancies', href: '/careers' },
]

const resourceLinks = [
  { name: 'School Calendar', href: '/calendar' },
  { name: 'Downloads', href: '/downloads' },
  { name: 'FAQ', href: '/faq' },
  { name: 'News & Events', href: '/news' },
  { name: 'Results', href: '/results' },
  { name: 'Parent Portal', href: '/portal' },
]

export default function Footer() {
  const { theme } = useTheme()
  
  return (
    <footer className="bg-primary-950 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      {/* CTA Banner */}
      <div className="relative bg-gradient-gold">
        <div className="container-wide py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-primary-950 mb-2">
                Ready to Join Nahem Academy?
              </h3>
              <p className="text-primary-950/80">
                Start your child&apos;s journey to excellence today.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 bg-primary-950 text-white font-semibold px-8 py-4 rounded-full hover:bg-primary-800 transition-colors"
              >
                Apply Now
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-primary-950 font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* School Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white/10 rounded-2xl">
                {theme.logo ? (
                  <Image
                    src={theme.logo}
                    alt={theme.schoolName || 'Nahem Academy'}
                    width={36}
                    height={36}
                    className="rounded-lg object-contain"
                  />
                ) : (
                  <GraduationCap size={36} className="text-accent-gold" />
                )}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{theme.schoolName || 'Nahem Academy'}</h3>
                <p className="text-sm text-accent-gold font-semibold tracking-wide">QUALITY & EXCELLENCE</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Nahem Academy is a private school dedicated to providing quality
              education to children in Kasalu, Nangoma and the surrounding
              communities in Mumbwa District, Zambia.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-accent-gold hover:text-primary-950 rounded-xl flex items-center justify-center transition-all duration-300"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-accent-gold"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    <ChevronRight size={14} className="text-accent-gold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-accent-gold"></span>
              Resources
            </h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    <ChevronRight size={14} className="text-accent-gold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-accent-gold"></span>
              Contact Us
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-accent-gold" />
                </div>
                <span className="text-gray-400 text-sm leading-relaxed">
                  East of Kasalu Primary School,<br />
                  Nangoma, Mumbwa District,<br />
                  Zambia
                </span>
              </li>
              <li>
                <a
                  href="tel:+260000000000"
                  className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-accent-gold" />
                  </div>
                  <span className="text-sm">+260 XXX XXX XXX</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@nahemacademy.com"
                  className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-accent-gold" />
                  </div>
                  <span className="text-sm">info@nahemacademy.com</span>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-accent-gold" />
                </div>
                <span className="text-gray-400 text-sm leading-relaxed">
                  Monday - Friday<br />
                  7:00 AM - 5:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative">
        <div className="container-wide py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center lg:text-left">
              © {new Date().getFullYear()} Nahem Academy. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/admissions"
                className="text-gray-500 hover:text-accent-gold text-sm transition-colors"
              >
                Enroll Now
              </Link>
              <Link
                href="/careers"
                className="text-gray-500 hover:text-accent-gold text-sm transition-colors"
              >
                Work With Us
              </Link>
              <Link
                href="/contact"
                className="text-gray-500 hover:text-accent-gold text-sm transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
