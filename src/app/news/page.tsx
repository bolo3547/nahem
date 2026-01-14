import { PageHero } from '@/components/ui'
import { Newspaper, Calendar, Megaphone } from 'lucide-react'

const news = [
  { date: '10 Jan 2026', title: 'Term 1 Opening', desc: 'School opens for Term 1 on 13th January 2026. All students are expected to report by 7:00 AM.' },
  { date: '20 Dec 2025', title: '2025 Grade 7 Results', desc: 'Congratulations to our Grade 7 class for a 100% pass rate!' },
  { date: '5 Dec 2025', title: 'Christmas Break', desc: 'School closes for Christmas break on 8th December 2025. Happy holidays!' },
]

export default function NewsPage() {
  return (
    <>
      <PageHero
        badge="News & Events"
        badgeIcon={Newspaper}
        title="Latest"
        highlightedText="Updates"
        description="Stay informed about school news, announcements, and upcoming events."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <ul className="space-y-8">
              {news.map((item, i) => (
                <li key={i} className="border-l-4 border-accent-gold pl-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                    <Calendar size={16} />
                    {item.date}
                  </div>
                  <h3 className="text-lg font-bold text-primary-950 mb-1 flex items-center gap-2">
                    <Megaphone size={18} className="text-accent-gold" />
                    {item.title}
                  </h3>
                  <p className="text-gray-700 text-sm">{item.desc}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 text-sm text-gray-500">
              <p>Want to share news or events? <a href="/contact" className="text-primary-950 underline font-semibold">Contact the school office</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
