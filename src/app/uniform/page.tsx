import { PageHero } from '@/components/ui'
import { Shirt, ShoppingBag, Info } from 'lucide-react'

const uniforms = [
  { item: 'White Shirt (short sleeve)', gender: 'All', note: 'With school badge' },
  { item: 'Navy Blue Trousers', gender: 'Boys', note: '' },
  { item: 'Navy Blue Skirt', gender: 'Girls', note: 'Knee-length' },
  { item: 'Navy Blue Sweater', gender: 'All', note: 'With school badge' },
  { item: 'Black Shoes', gender: 'All', note: 'Closed-toe, polishable' },
  { item: 'White Socks', gender: 'All', note: '' },
  { item: 'PE Kit (T-shirt & Shorts)', gender: 'All', note: 'Navy blue or white' },
]

export default function UniformPage() {
  return (
    <>
      <PageHero
        badge="School Uniform"
        badgeIcon={Shirt}
        title="Uniform"
        highlightedText="Requirements"
        description="All students are expected to wear the official Nahem Academy uniform."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <h2 className="text-xl font-bold text-primary-950 mb-6 flex items-center gap-2">
              <Shirt size={22} className="text-accent-gold" />
              Uniform List
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse mb-8">
                <thead>
                  <tr className="bg-primary-50">
                    <th className="py-3 px-4 font-semibold text-primary-950">Item</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">For</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {uniforms.map((row, i) => (
                    <tr key={i} className="border-b last:border-b-0">
                      <td className="py-3 px-4">{row.item}</td>
                      <td className="py-3 px-4">{row.gender}</td>
                      <td className="py-3 px-4 text-gray-500">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 flex items-start gap-3 mb-4">
              <ShoppingBag size={20} className="text-blue-500 mt-1" />
              <div>
                <span className="font-semibold text-primary-950">Where to Buy:</span>
                <p className="text-sm text-gray-700">Uniforms can be purchased at the school office or from approved vendors in Mumbwa town. Contact the school for details.</p>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 flex items-start gap-3">
              <Info size={20} className="text-amber-500 mt-1" />
              <div>
                <span className="font-semibold text-primary-950">Note:</span>
                <p className="text-sm text-gray-700">Students must be in full uniform every school day. PE kit is required on sports days.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
