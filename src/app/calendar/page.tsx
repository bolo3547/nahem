import { PageHero } from '@/components/ui'
import { Calendar, Clock, Star } from 'lucide-react'

const terms = [
  { name: 'Term 1', start: '13 Jan 2026', end: '8 Apr 2026', events: [
    { date: '13 Jan', event: 'Term 1 Begins' },
    { date: '8 Apr', event: 'Term 1 Ends' },
    { date: '15 Mar', event: 'Midterm Break' },
  ]},
  { name: 'Term 2', start: '2 May 2026', end: '5 Aug 2026', events: [
    { date: '2 May', event: 'Term 2 Begins' },
    { date: '5 Aug', event: 'Term 2 Ends' },
    { date: '15 Jun', event: 'Midterm Break' },
  ]},
  { name: 'Term 3', start: '1 Sep 2026', end: '30 Nov 2026', events: [
    { date: '1 Sep', event: 'Term 3 Begins' },
    { date: '30 Nov', event: 'Term 3 Ends' },
    { date: '15 Oct', event: 'Midterm Break' },
  ]},
]

export default function CalendarPage() {
  return (
    <>
      <PageHero
        badge="School Calendar"
        badgeIcon={Calendar}
        title="Academic Year"
        highlightedText="2026"
        description="See all term dates, holidays, and important school events."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <h2 className="text-xl font-bold text-primary-950 mb-6 flex items-center gap-2">
              <Clock size={22} className="text-accent-gold" />
              2026 Term Dates
            </h2>
            <div className="space-y-8">
              {terms.map((term, i) => (
                <div key={i} className="bg-primary-50 rounded-xl p-6 mb-2">
                  <h3 className="font-bold text-primary-950 mb-2 flex items-center gap-2">
                    <Star size={18} className="text-accent-gold" />
                    {term.name}: <span className="font-normal text-gray-600 ml-2">{term.start} - {term.end}</span>
                  </h3>
                  <ul className="list-disc pl-6 text-gray-700">
                    {term.events.map((ev, j) => (
                      <li key={j}><span className="font-semibold text-primary-950">{ev.date}:</span> {ev.event}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 text-sm text-gray-500">
              <p>Public holidays and exam dates will be communicated via the <a href="/news" className="text-primary-950 underline font-semibold">News & Events</a> page.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
