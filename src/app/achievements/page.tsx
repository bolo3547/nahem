import { PageHero } from '@/components/ui'
import { Award, Trophy, Star, Medal } from 'lucide-react'

const achievements = [
  { year: '2025', title: '100% Grade 7 Pass Rate', desc: 'All Grade 7 students passed their final exams with flying colors.', icon: Trophy },
  { year: '2025', title: 'District Science Fair Winner', desc: 'Our student, Mary Mulenga, won 1st place in the Mumbwa District Science Fair.', icon: Medal },
  { year: '2024', title: 'Best Improved School', desc: 'Nahem Academy recognized as the most improved school in the district.', icon: Award },
  { year: '2024', title: 'Sports Day Champions', desc: 'Our athletics team won the inter-school sports competition.', icon: Star },
]

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        badge="Achievements"
        badgeIcon={Award}
        title="Student"
        highlightedText="Success Stories"
        description="Celebrating the achievements of our students and school community."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="space-y-8">
              {achievements.map((item, i) => (
                <div key={i} className="flex gap-6 items-start bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-6 border-l-4 border-accent-gold">
                  <div className="w-14 h-14 bg-accent-gold/20 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon size={28} className="text-accent-gold" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-accent-gold bg-accent-gold/10 px-2 py-1 rounded">{item.year}</span>
                    <h3 className="text-lg font-bold text-primary-950 mt-2 mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
