import { PageHero } from '@/components/ui'
import { Trophy, Music, Palette, Users, Dumbbell, BookOpen } from 'lucide-react'

const activities = [
  { name: 'Football Club', icon: Dumbbell, desc: 'Practice and inter-school matches for boys and girls.' },
  { name: 'Choir & Music', icon: Music, desc: 'Singing, drumming, and traditional Zambian music.' },
  { name: 'Art Club', icon: Palette, desc: 'Drawing, painting, and crafts.' },
  { name: 'Debate Club', icon: Users, desc: 'Public speaking and debate competitions.' },
  { name: 'Quiz Club', icon: BookOpen, desc: 'Academic quizzes and competitions.' },
  { name: 'Athletics', icon: Trophy, desc: 'Track and field events, sports day preparation.' },
]

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        badge="Activities"
        badgeIcon={Trophy}
        title="Extracurricular"
        highlightedText="Programs"
        description="Beyond the classroom—explore clubs, sports, and creative activities at Nahem Academy."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {activities.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 flex gap-4 items-start border border-gray-100">
                <div className="w-12 h-12 bg-accent-gold/10 rounded-xl flex items-center justify-center">
                  <item.icon size={26} className="text-accent-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-primary-950 mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
