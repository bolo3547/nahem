import { PageHero } from '@/components/ui'
import { MessageCircle, Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Mrs. Bwalya Chanda',
    role: 'Parent',
    text: 'Nahem Academy has transformed my daughter. The teachers truly care about each child and the environment is safe and welcoming.',
    rating: 5,
  },
  {
    name: 'Peter Mwale',
    role: 'Grade 7 Graduate',
    text: 'I loved my time at Nahem Academy. The teachers helped me pass my exams and I made great friends. Thank you Nahem!',
    rating: 5,
  },
  {
    name: 'Mr. David Phiri',
    role: 'Parent',
    text: 'The school fees are affordable and the quality of education is excellent. I recommend Nahem Academy to all parents in the area.',
    rating: 5,
  },
]

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        badge="Testimonials"
        badgeIcon={MessageCircle}
        title="What Parents &"
        highlightedText="Students Say"
        description="Hear from our community about their experience at Nahem Academy."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="space-y-8">
            {testimonials.map((item, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 relative">
                <Quote size={36} className="absolute top-6 right-6 text-primary-100" />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating)].map((_, j) => (
                    <Star key={j} size={18} className="text-accent-gold fill-accent-gold" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">&ldquo;{item.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-950 font-bold text-lg">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-950">{item.name}</h4>
                    <p className="text-gray-500 text-sm">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
