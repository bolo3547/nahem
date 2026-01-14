import { PageHero } from '@/components/ui'
import { BarChart3, TrendingUp, Award, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const results = [
  { year: '2025', grade: 'Grade 7', passRate: '100%', distinction: 12, merit: 18, pass: 10 },
  { year: '2024', grade: 'Grade 7', passRate: '98%', distinction: 10, merit: 15, pass: 12 },
  { year: '2023', grade: 'Grade 7', passRate: '95%', distinction: 8, merit: 14, pass: 15 },
]

export default function ResultsPage() {
  return (
    <>
      <PageHero
        badge="Results"
        badgeIcon={BarChart3}
        title="Exam Performance"
        highlightedText="Dashboard"
        description="See our students' academic performance and examination results."
      />
      
      {/* Student Portal Link */}
      <section className="py-8 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white">
              <h2 className="text-xl font-bold">Looking for your personal results?</h2>
              <p className="text-primary-200">Login to the Student Portal to view your report card</p>
            </div>
            <Link
              href="/portal"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 rounded-xl font-semibold hover:bg-primary-50 transition-all"
            >
              Go to Student Portal
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <h2 className="text-xl font-bold text-primary-950 mb-6 flex items-center gap-2">
              <TrendingUp size={22} className="text-accent-gold" />
              Grade 7 Exam Results
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse mb-8">
                <thead>
                  <tr className="bg-primary-50">
                    <th className="py-3 px-4 font-semibold text-primary-950">Year</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Pass Rate</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Distinctions</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Merits</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Passes</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, i) => (
                    <tr key={i} className="border-b last:border-b-0">
                      <td className="py-3 px-4 font-semibold">{row.year}</td>
                      <td className="py-3 px-4 text-emerald-600 font-bold">{row.passRate}</td>
                      <td className="py-3 px-4">{row.distinction}</td>
                      <td className="py-3 px-4">{row.merit}</td>
                      <td className="py-3 px-4">{row.pass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-emerald-50 rounded-xl p-6 text-center">
                <Award size={32} className="mx-auto text-emerald-500 mb-2" />
                <div className="text-2xl font-bold text-primary-950">100%</div>
                <div className="text-gray-600 text-sm">2025 Pass Rate</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <TrendingUp size={32} className="mx-auto text-blue-500 mb-2" />
                <div className="text-2xl font-bold text-primary-950">12</div>
                <div className="text-gray-600 text-sm">Distinctions (2025)</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-6 text-center">
                <Users size={32} className="mx-auto text-amber-500 mb-2" />
                <div className="text-2xl font-bold text-primary-950">40</div>
                <div className="text-gray-600 text-sm">Total Candidates (2025)</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
