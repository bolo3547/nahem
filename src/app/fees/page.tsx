import { PageHero } from '@/components/ui'
import { FileText, Coins, Info, AlertCircle } from 'lucide-react'

export default function FeesPage() {
  return (
    <>
      <PageHero
        badge="Fee Structure"
        badgeIcon={Coins}
        title="School Fees at"
        highlightedText="Nahem Academy"
        description="Transparent and affordable tuition for every family. See the current fee structure for all grades."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <h2 className="text-xl font-bold text-primary-950 mb-6 flex items-center gap-2">
              <FileText size={22} className="text-accent-gold" />
              2026 Fee Structure
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse mb-8">
                <thead>
                  <tr className="bg-primary-50">
                    <th className="py-3 px-4 font-semibold text-primary-950">Grade/Class</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Tuition (per term)</th>
                    <th className="py-3 px-4 font-semibold text-primary-950">Other Fees</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { grade: 'ECE - Baby Class', tuition: 'K1,200', other: 'K200 (snacks/materials)' },
                    { grade: 'ECE - Middle Class', tuition: 'K1,200', other: 'K200 (snacks/materials)' },
                    { grade: 'ECE - Reception', tuition: 'K1,200', other: 'K200 (snacks/materials)' },
                    { grade: 'Grade 1 - 4', tuition: 'K1,500', other: 'K250 (books)' },
                    { grade: 'Grade 5 - 7', tuition: 'K1,700', other: 'K250 (books)' },
                    { grade: 'Form 1 (Grade 8)', tuition: 'K2,000', other: 'K300 (science/lab)' },
                  ].map((row, i) => (
                    <tr key={i} className="border-b last:border-b-0">
                      <td className="py-3 px-4">{row.grade}</td>
                      <td className="py-3 px-4">{row.tuition}</td>
                      <td className="py-3 px-4">{row.other}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 flex items-center gap-3 mb-4">
              <AlertCircle size={20} className="text-amber-500" />
              <span className="text-sm text-gray-700">
                <strong>Note:</strong> Fees are payable at the start of each term. Additional charges may apply for uniforms, transport, and extracurricular activities.
              </span>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-3">
              <Info size={20} className="text-blue-500" />
              <span className="text-sm text-gray-700">
                For payment details or financial assistance, please <a href="/contact" className="text-primary-950 underline font-semibold">contact the school office</a>.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
