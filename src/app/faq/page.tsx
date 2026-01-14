import { PageHero } from '@/components/ui'
import { HelpCircle, ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'What are the school hours?', a: 'ECE: 7:30 AM - 12:30 PM. Primary & Secondary: 7:00 AM - 4:00 PM.' },
  { q: 'How do I enroll my child?', a: 'Visit the Enroll page on our website or come to the school office with the required documents.' },
  { q: 'What is the fee structure?', a: 'See our Fees page for the current fee structure. Fees are payable per term.' },
  { q: 'Is transport available?', a: 'Transport is available for students in nearby areas. Contact the school office for details.' },
  { q: 'What curriculum does Nahem Academy follow?', a: 'We follow the Zambian National Curriculum as set by the Ministry of Education.' },
  { q: 'Are meals provided?', a: 'ECE students receive snacks. Primary and secondary students should bring their own lunch or buy from the school canteen.' },
  { q: 'How can I contact the school?', a: 'Visit our Contact page or call us at +260 XXX XXX XXX.' },
]

export default function FaqPage() {
  return (
    <>
      <PageHero
        badge="FAQ"
        badgeIcon={HelpCircle}
        title="Frequently Asked"
        highlightedText="Questions"
        description="Find answers to common questions about Nahem Academy."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="space-y-6">
              {faqs.map((item, i) => (
                <details key={i} className="group bg-primary-50 rounded-xl p-5 open:bg-primary-100 transition-all">
                  <summary className="flex items-center justify-between cursor-pointer font-semibold text-primary-950 list-none">
                    {item.q}
                    <ChevronDown size={20} className="ml-2 group-open:rotate-180 transition-transform text-accent-gold" />
                  </summary>
                  <p className="mt-3 text-gray-700 text-sm">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
