import { GraduationCap, Users, BookOpen, Heart } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Quality Education',
    description: 'Committed to academic excellence and holistic child development',
  },
  {
    icon: Users,
    title: 'ECE to Secondary',
    description: 'Complete educational journey from Early Childhood to Form 1',
  },
  {
    icon: BookOpen,
    title: 'Modern Curriculum',
    description: 'Following the Zambian curriculum with innovative teaching methods',
  },
  {
    icon: Heart,
    title: 'Community Focused',
    description: 'Serving families in Kasalu, Nangoma and surrounding areas',
  },
]

export default function HighlightsSection() {
  return (
    <section className="py-16 bg-white relative -mt-1">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-accent-gold/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-100 group-hover:bg-accent-gold/10 flex items-center justify-center mb-4 transition-colors">
                <item.icon
                  size={28}
                  className="text-primary-950 group-hover:text-accent-gold transition-colors"
                />
              </div>
              <h3 className="text-lg font-bold text-primary-950 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
