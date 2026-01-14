import { PageHero } from '@/components/ui'
import { Download, FileText, BookOpen } from 'lucide-react'

const downloads = [
  { name: 'Enrollment Form', url: '/docs/enrollment-form.pdf', icon: FileText },
  { name: 'Parent Handbook', url: '/docs/parent-handbook.pdf', icon: BookOpen },
  { name: 'School Rules & Policies', url: '/docs/school-policies.pdf', icon: FileText },
]

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        badge="Downloads"
        badgeIcon={Download}
        title="Forms &"
        highlightedText="Documents"
        description="Download important school forms, handbooks, and policies."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <ul className="space-y-6">
              {downloads.map((doc, i) => (
                <li key={i} className="flex items-center gap-4 bg-primary-50 rounded-xl p-5">
                  <doc.icon size={28} className="text-accent-gold" />
                  <span className="flex-1 font-semibold text-primary-950">{doc.name}</span>
                  <a
                    href={doc.url}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold text-white rounded-lg font-semibold hover:bg-amber-500 transition-all"
                  >
                    <Download size={18} />
                    Download
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 text-sm text-gray-500">
              <p>Can’t find what you need? <a href="/contact" className="text-primary-950 underline font-semibold">Contact the school office</a> for assistance.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
