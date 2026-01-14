'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, GraduationCap, Phone, ChevronDown, MapPin, Clock, Facebook } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Academics', href: '/academics' },
  { name: 'Admissions', href: '/admissions' },
  { name: 'Enroll', href: '/enroll' },
  { name: 'Resources', href: '#', dropdown: [
    { name: 'School Calendar', href: '/calendar' },
    { name: 'Fees', href: '/fees' },
    { name: 'Downloads', href: '/downloads' },
    { name: 'FAQ', href: '/faq' },
    { name: 'News & Events', href: '/news' },
    { name: 'Results', href: '/results' },
  ]},
  { name: 'More', href: '#', dropdown: [
    { name: 'Gallery', href: '/gallery' },
    { name: 'Staff', href: '/staff' },
    { name: 'Achievements', href: '/achievements' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Uniform', href: '/uniform' },
    { name: 'Activities', href: '/activities' },
    { name: 'Virtual Tour', href: '/virtual-tour' },
    { name: 'Policies', href: '/policies' },
    { name: 'Parent Portal', href: '/portal' },
    { name: 'Careers', href: '/careers' },
  ]},
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Top Utility Bar - Finalsite Style */}
      <div className={`hidden lg:block transition-all duration-500 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'}`}>
        <div className="bg-primary-950 text-white">
          <div className="container-wide py-2.5">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-2 text-white/80">
                  <MapPin size={14} className="text-accent-gold" />
                  Kasalu, Nangoma – Mumbwa District
                </span>
                <span className="flex items-center gap-2 text-white/80">
                  <Clock size={14} className="text-accent-gold" />
                  Mon - Fri: 7:00 AM - 5:00 PM
                </span>
              </div>
              <div className="flex items-center gap-6">
                <a
                  href="tel:+260000000000"
                  className="flex items-center gap-2 text-white/80 hover:text-accent-gold transition-colors"
                >
                  <Phone size={14} />
                  <span>+260 XXX XXX XXX</span>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-accent-gold transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'top-0 bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-900/5'
            : 'top-0 lg:top-[44px] bg-transparent'
        }`}
      >
        <nav className="container-wide" aria-label="Main navigation">
          <div className="flex items-center justify-between py-4 lg:py-5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`relative p-2.5 rounded-2xl transition-all duration-300 ${
                scrolled 
                  ? 'bg-primary-950 shadow-lg' 
                  : 'bg-white/10 backdrop-blur-sm group-hover:bg-white/20'
              }`}>
                {theme.logo ? (
                  <Image
                    src={theme.logo}
                    alt={theme.schoolName || 'Nahem Academy'}
                    width={36}
                    height={36}
                    className="rounded-lg object-contain"
                  />
                ) : (
                  <GraduationCap
                    size={36}
                    className={`transition-colors ${scrolled ? 'text-accent-gold' : 'text-white'}`}
                  />
                )}
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-2xl transition-opacity ${
                  scrolled ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
                } bg-accent-gold/20 blur-xl`} />
              </div>
              <div>
                <h1
                  className={`text-xl lg:text-2xl font-bold transition-colors ${
                    scrolled ? 'text-primary-950' : 'text-white'
                  }`}
                >
                  {theme.schoolName || 'Nahem Academy'}
                </h1>
                <p
                  className={`text-xs lg:text-sm font-semibold tracking-wide transition-colors ${
                    scrolled ? 'text-accent-gold' : 'text-accent-gold'
                  }`}
                >
                  QUALITY & EXCELLENCE
                </p>
              </div>
            </Link>

            {/* Desktop Navigation - Finalsite Style */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.dropdown ? (
                    <>
                      <button
                        className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full flex items-center gap-1 ${
                          scrolled 
                            ? 'text-gray-700 hover:text-primary-950 hover:bg-gray-100' 
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {item.name}
                        <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                      </button>
                      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[180px]">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-4 py-2 text-sm text-gray-700 hover:text-primary-950 hover:bg-gray-50 transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                        scrolled 
                          ? 'text-gray-700 hover:text-primary-950 hover:bg-gray-100' 
                          : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link 
                href="/enroll" 
                className="ml-4 btn-accent text-sm py-2.5 px-6"
              >
                Enroll Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
                scrolled
                  ? 'text-primary-950 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* Mobile Menu - Premium Style */}
          <div
            id="mobile-menu"
            className={`lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-white transition-all duration-500 ${
              mobileMenuOpen 
                ? 'opacity-100 visible translate-y-0' 
                : 'opacity-0 invisible -translate-y-4'
            }`}
          >
            <div className="h-full overflow-y-auto pb-20">
              <div className="container-custom py-6">
                {/* Mobile Nav Links */}
                <div className="space-y-1">
                  {navigation.map((item) => (
                    <div key={item.name}>
                      {item.dropdown ? (
                        <details className="group">
                          <summary className="flex items-center justify-between py-4 px-4 text-lg font-medium text-gray-800 hover:text-primary-950 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer list-none">
                            {item.name}
                            <ChevronDown size={20} className="text-gray-400 transition-transform group-open:rotate-180" />
                          </summary>
                          <div className="pl-4 pb-2">
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="block py-3 px-4 text-base text-gray-600 hover:text-primary-950 hover:bg-gray-50 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </details>
                      ) : (
                        <Link
                          href={item.href}
                          className="flex items-center justify-between py-4 px-4 text-lg font-medium text-gray-800 hover:text-primary-950 hover:bg-gray-50 rounded-xl transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                          <ChevronDown size={20} className="text-gray-400 -rotate-90" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-8 space-y-4">
                  <Link
                    href="/admissions"
                    className="btn-accent w-full text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Enroll Now
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-secondary w-full text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contact Us
                  </Link>
                </div>

                {/* Mobile Contact Info */}
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <div className="space-y-4 text-sm text-gray-600">
                    <a href="tel:+260000000000" className="flex items-center gap-3">
                      <Phone size={18} className="text-accent-gold" />
                      +260 XXX XXX XXX
                    </a>
                    <div className="flex items-center gap-3">
                      <MapPin size={18} className="text-accent-gold" />
                      Kasalu, Nangoma – Mumbwa District
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  )
}
