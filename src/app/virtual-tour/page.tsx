import { PageHero } from '@/components/ui'
import { Video, Camera, Play } from 'lucide-react'

const tourSpots = [
  { name: 'Main Building', img: '🏫', desc: 'Our central building with classrooms and offices.' },
  { name: 'ECE Playground', img: '🎠', desc: 'A safe play area for our youngest learners.' },
  { name: 'Library', img: '📚', desc: 'A quiet space for reading and learning.' },
  { name: 'Science Lab', img: '🔬', desc: 'Hands-on experiments for curious minds.' },
  { name: 'Sports Field', img: '⚽', desc: 'Football, athletics, and outdoor activities.' },
  { name: 'Assembly Hall', img: '🎤', desc: 'Events, performances, and gatherings.' },
]

export default function VirtualTourPage() {
  return (
    <>
      <PageHero
        badge="Virtual Tour"
        badgeIcon={Video}
        title="Explore Our"
        highlightedText="Campus"
        description="Take a virtual tour of Nahem Academy's facilities and campus."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-4xl mx-auto">
          {/* Video Placeholder */}
          <div className="bg-primary-950 rounded-3xl flex items-center justify-center h-64 md:h-80 mb-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 to-primary-950/90" />
            <div className="relative z-10 text-center text-white">
              <Play size={56} className="mx-auto mb-4 text-accent-gold" />
              <p className="text-lg font-semibold">Video Tour Coming Soon</p>
              <p className="text-white/70 text-sm">We are preparing a video tour of our campus.</p>
            </div>
          </div>
          {/* Photo Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {tourSpots.map((spot, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center border border-gray-100">
                <div className="text-5xl mb-4">{spot.img}</div>
                <h3 className="font-bold text-primary-950 mb-1">{spot.name}</h3>
                <p className="text-gray-600 text-sm">{spot.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
