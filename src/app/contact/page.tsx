import { Metadata } from 'next'
import { PageHero } from '@/components/ui'
import ContactForm from '@/components/contact/ContactForm'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Facebook,
  Send,
  ArrowRight,
  Sparkles,
  Navigation,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Nahem Academy - reach us by phone, WhatsApp, or visit our campus in Kasalu, Nangoma, Mumbwa District, Zambia.',
}

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    details: [
      'East of Kasalu Primary School',
      'Nangoma, Mumbwa District',
      'Zambia',
    ],
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Phone,
    title: 'Phone',
    details: ['+260 XXX XXX XXX'],
    action: {
      type: 'tel',
      href: 'tel:+260000000000',
      label: 'Call Now',
    },
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    details: ['+260 XXX XXX XXX'],
    action: {
      type: 'whatsapp',
      href: 'https://wa.me/260000000000',
      label: 'Send Message',
    },
    gradient: 'from-green-500 to-teal-600',
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['info@nahemacademy.com'],
    action: {
      type: 'email',
      href: 'mailto:info@nahemacademy.com',
      label: 'Send Email',
    },
    gradient: 'from-violet-500 to-purple-600',
  },
]

const officeHours = [
  { day: 'Monday - Friday', time: '7:00 AM - 5:00 PM', open: true },
  { day: 'Saturday', time: '8:00 AM - 12:00 PM', open: true },
  { day: 'Sunday', time: 'Closed', open: false },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        badge="Get In Touch"
        badgeIcon={Send}
        title="Contact"
        highlightedText="Nahem Academy"
        description="We'd love to hear from you! Whether you have questions about enrollment, want to schedule a visit, or just want to learn more about our school, please reach out."
      />

      {/* Contact Info Cards */}
      <div className="relative -mt-8 z-20">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <item.icon size={28} className="text-white" />
                </div>
                <h3 className="font-bold text-primary-950 mb-3 text-lg">{item.title}</h3>
                <div className="space-y-1 mb-4">
                  {item.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
                {item.action && (
                  <a
                    href={item.action.href}
                    target={item.action.type === 'whatsapp' ? '_blank' : undefined}
                    rel={item.action.type === 'whatsapp' ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 text-accent-gold hover:text-amber-600 font-semibold transition-colors group-hover:gap-3"
                  >
                    {item.action.label}
                    <ArrowRight size={16} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form & Map Section */}
      <section className="py-20 md:py-28 bg-neutral-soft relative overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent-gold/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-primary-950 text-sm font-semibold mb-4 shadow-sm">
                <Send size={16} />
                Send a Message
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
                We&apos;re Here to <span className="text-accent-gold">Help</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <ContactForm />
              </div>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-blue-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iLjA1Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLThoLTJ2LTRoMnY0em0wLThoLTJWMTRoMnY0em0wLThoLTJWNmgydjR6bTQgMjBoLTJ2LTRoMnY0em0wLThoLTJ2LTRoMnY0em0wLThoLTJ2LTRoMnY0em0wLThoLTJ2LTRoMnY0em00IDI0aC0ydi00aDJ2NHptMC04aC0ydi00aDJ2NHptMC04aC0ydi00aDJ2NHptMC04aC0ydi00aDJ2NHptNC0xMmgtMnYtNGgydjR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
                  <div className="text-center p-6 relative z-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                      <Navigation size={40} className="text-white" />
                    </div>
                    <h4 className="font-bold text-primary-950 text-xl mb-2">
                      Find Us Here
                    </h4>
                    <p className="text-gray-600">
                      East of Kasalu Primary School
                      <br />
                      Nangoma, Mumbwa District
                    </p>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                      <MapPin size={20} className="text-primary-950" />
                    </div>
                    <h4 className="font-bold text-primary-950 text-lg">Directions</h4>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Nahem Academy is located in Kasalu, Nangoma area of Mumbwa District. 
                    The school is situated east of Kasalu Primary School. When you reach 
                    Kasalu, ask for Nahem Academy and locals will guide you to our location.
                  </p>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-gradient-to-br from-primary-950 to-primary-900 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent-gold/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-accent-gold/20 rounded-2xl flex items-center justify-center">
                      <Clock size={28} className="text-accent-gold" />
                    </div>
                    <h4 className="font-bold text-2xl">Office Hours</h4>
                  </div>

                  <div className="space-y-4 mb-8">
                    {officeHours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center pb-4 border-b border-white/10 last:border-0 last:pb-0"
                      >
                        <span className="text-white/80 font-medium">{schedule.day}</span>
                        <span
                          className={`font-semibold px-4 py-1 rounded-full ${
                            schedule.open
                              ? 'bg-accent-gold/20 text-accent-gold'
                              : 'bg-white/10 text-gray-400'
                          }`}
                        >
                          {schedule.time}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <p className="text-white/70 mb-4">
                      Follow us on social media for updates:
                    </p>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-5 py-3 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-colors"
                    >
                      <Facebook size={22} className="text-accent-gold" />
                      <span className="font-semibold">Nahem Academy on Facebook</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="relative py-24 md:py-32 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-10 md:p-14 border border-white/10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold/20 rounded-full text-accent-gold text-sm font-semibold mb-4">
                    <Sparkles size={16} />
                    Quick Contact
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Prefer to Talk <span className="text-accent-gold">Directly?</span>
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    Call us or send a WhatsApp message for immediate assistance. 
                    We&apos;re happy to answer your questions about enrollment, academics, 
                    or scheduling a visit.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <a
                    href="tel:+260000000000"
                    className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-accent-gold text-white rounded-xl font-semibold hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    <Phone size={22} />
                    Call Us Now
                    <ArrowRight size={18} />
                  </a>
                  <a
                    href="https://wa.me/260000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    <MessageCircle size={22} />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
