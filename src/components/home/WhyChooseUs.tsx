import Link from 'next/link'
import {
  Shield,
  Users,
  Award,
  Heart,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

const reasons = [
  {
    icon: Shield,
    title: 'Safe Learning Environment',
    description: 'A secure and nurturing space where children can learn and thrive.',
  },
  {
    icon: Users,
    title: 'Dedicated Teachers',
    description: 'Qualified educators committed to bringing out the best in every learner.',
  },
  {
    icon: Award,
    title: 'Quality Education',
    description: 'Following the Zambian curriculum with a focus on excellence.',
  },
  {
    icon: Heart,
    title: 'Individual Attention',
    description: 'Small class sizes ensure personalized support and guidance.',
  },
  {
    icon: MapPin,
    title: 'Community Centered',
    description: 'Serving families in Kasalu, Nangoma and surrounding communities.',
  },
  {
    icon: Clock,
    title: 'Consistent Progress',
    description: 'Regular assessments to track and support student growth.',
  },
]

const achievements = [
  '95% Examination Pass Rate',
  '15+ Years of Excellence',
  'ECE to Secondary Programs',
  '25+ Qualified Teachers',
]

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32 bg-primary-950 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container-wide relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content Side */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-accent-gold rounded-full" />
              <span className="text-accent-gold">Why Choose Us</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Education That Makes
              <span className="block text-transparent bg-clip-text bg-gradient-gold">
                a Difference
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              We are committed to providing an environment where every child can 
              discover their potential and build a strong foundation for the future.
            </p>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {achievements.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-accent-gold flex-shrink-0" />
                  <span className="text-white/90 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 bg-accent-gold hover:bg-accent-gold-light text-primary-950 font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              Learn More About Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className={`group p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                  index === 0 ? 'bg-accent-gold text-primary-950' : 'glass-dark text-white'
                }`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                  index === 0 ? 'bg-primary-950/10' : 'bg-white/10'
                }`}>
                  <reason.icon size={28} className={index === 0 ? 'text-primary-950' : 'text-accent-gold'} />
                </div>
                <h4 className="font-bold mb-2">{reason.title}</h4>
                <p className={`text-sm leading-relaxed ${index === 0 ? 'text-primary-950/80' : 'text-white/70'}`}>
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
