import Image from 'next/image'
import { PageHero } from '@/components/ui'
import { Users, GraduationCap } from 'lucide-react'

const staff = [
  {
    name: 'Mrs. Grace Mwansa',
    title: 'Head Teacher',
    photo: '/images/staff1.jpg',
    bio: 'B.Ed. in Primary Education, 15+ years experience. Passionate about rural education and child development.'
  },
  {
    name: 'Mr. John Zulu',
    title: 'Deputy Head',
    photo: '/images/staff2.jpg',
    bio: 'B.A. in English, 10 years teaching. Loves literature and drama.'
  },
  {
    name: 'Ms. Charity Banda',
    title: 'Science Teacher',
    photo: '/images/staff3.jpg',
    bio: 'B.Sc. in Biology, 8 years experience. Inspires curiosity in science.'
  },
  {
    name: 'Mr. Peter Phiri',
    title: 'Mathematics Teacher',
    photo: '/images/staff4.jpg',
    bio: 'B.Sc. in Mathematics, 12 years teaching. Makes math fun and practical.'
  },
]

export default function StaffPage() {
  return (
    <>
      <PageHero
        badge="Our Team"
        badgeIcon={Users}
        title="Meet the"
        highlightedText="Nahem Staff"
        description="Dedicated educators and staff committed to your child's success."
      />
      <section className="py-16 bg-neutral-soft">
        <div className="container-custom max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {staff.map((member, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-xl p-8 flex gap-6 items-center border border-gray-100">
                <div className="w-28 h-28 rounded-2xl overflow-hidden bg-primary-100 flex items-center justify-center relative">
                  <div className="w-full h-full bg-gradient-to-br from-primary-200 to-primary-300 flex items-center justify-center">
                    <GraduationCap size={40} className="text-primary-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary-950 mb-1 flex items-center gap-2">
                    <GraduationCap size={18} className="text-accent-gold" />
                    {member.name}
                  </h3>
                  <p className="text-primary-700 font-semibold mb-2">{member.title}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
