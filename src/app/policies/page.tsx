import { PageHero } from '@/components/ui'
import { ShieldCheck, FileText, Lock } from 'lucide-react'

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        badge="School Policies"
        badgeIcon={ShieldCheck}
        title="Rules &"
        highlightedText="Policies"
        description="Our policies ensure a safe, respectful, and productive learning environment for all."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 space-y-10">
            {/* Code of Conduct */}
            <div>
              <h2 className="text-xl font-bold text-primary-950 mb-4 flex items-center gap-2">
                <FileText size={22} className="text-accent-gold" />
                Student Code of Conduct
              </h2>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Respect all teachers, staff, and fellow students.</li>
                <li>Attend school regularly and on time.</li>
                <li>Wear the correct school uniform at all times.</li>
                <li>Complete all assignments and homework on time.</li>
                <li>No bullying, fighting, or disrespectful behavior.</li>
                <li>Take care of school property and keep the environment clean.</li>
              </ul>
            </div>
            {/* Privacy Policy */}
            <div>
              <h2 className="text-xl font-bold text-primary-950 mb-4 flex items-center gap-2">
                <Lock size={22} className="text-accent-gold" />
                Privacy Policy
              </h2>
              <p className="text-gray-700 mb-2">
                Nahem Academy is committed to protecting the privacy of our students and families. Personal information collected during enrollment and school activities is used only for educational purposes and will not be shared with third parties without consent.
              </p>
              <p className="text-gray-700">
                For questions about our privacy practices, please <a href="/contact" className="text-primary-950 underline font-semibold">contact the school office</a>.
              </p>
            </div>
            {/* Discipline Policy */}
            <div>
              <h2 className="text-xl font-bold text-primary-950 mb-4 flex items-center gap-2">
                <ShieldCheck size={22} className="text-accent-gold" />
                Discipline Policy
              </h2>
              <p className="text-gray-700">
                Discipline at Nahem Academy is fair and constructive. Minor offenses are handled with warnings and counseling. Repeated or serious offenses may result in suspension or expulsion, following due process and parental involvement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
