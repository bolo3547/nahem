'use client'

import { useStudent } from '@/context/StudentContext'
import { Download, FileText, Book, FileSpreadsheet, File, ExternalLink, Search, FolderOpen } from 'lucide-react'
import { useState } from 'react'

const resources = [
  {
    category: 'Study Materials',
    icon: Book,
    items: [
      { name: 'Mathematics Revision Notes - Term 1', type: 'PDF', size: '2.5 MB', date: '2025-02-15' },
      { name: 'English Grammar Workbook', type: 'PDF', size: '1.8 MB', date: '2025-02-10' },
      { name: 'Science Practical Guide', type: 'PDF', size: '3.2 MB', date: '2025-02-05' },
      { name: 'Social Studies Map Collection', type: 'PDF', size: '5.1 MB', date: '2025-01-28' },
      { name: 'Zambian Languages Vocabulary List', type: 'PDF', size: '890 KB', date: '2025-01-20' },
    ],
  },
  {
    category: 'Examination Resources',
    icon: FileText,
    items: [
      { name: 'Term 1 Exam Timetable', type: 'PDF', size: '245 KB', date: '2025-03-01' },
      { name: 'Exam Rules and Guidelines', type: 'PDF', size: '156 KB', date: '2025-02-28' },
      { name: 'Past Papers - Mathematics 2024', type: 'ZIP', size: '8.5 MB', date: '2025-01-15' },
      { name: 'Past Papers - English 2024', type: 'ZIP', size: '6.2 MB', date: '2025-01-15' },
      { name: 'Past Papers - Science 2024', type: 'ZIP', size: '7.8 MB', date: '2025-01-15' },
    ],
  },
  {
    category: 'School Documents',
    icon: FileSpreadsheet,
    items: [
      { name: 'Student Handbook 2025', type: 'PDF', size: '4.2 MB', date: '2025-01-05' },
      { name: 'School Calendar 2025', type: 'PDF', size: '520 KB', date: '2025-01-02' },
      { name: 'Uniform Guidelines', type: 'PDF', size: '1.1 MB', date: '2024-12-15' },
      { name: 'Code of Conduct', type: 'PDF', size: '380 KB', date: '2024-12-10' },
      { name: 'School Policies', type: 'PDF', size: '2.8 MB', date: '2024-12-05' },
    ],
  },
  {
    category: 'Forms & Templates',
    icon: File,
    items: [
      { name: 'Leave Application Form', type: 'PDF', size: '125 KB', date: '2025-01-10' },
      { name: 'Library Book Request Form', type: 'PDF', size: '98 KB', date: '2025-01-08' },
      { name: 'Club Registration Form', type: 'PDF', size: '112 KB', date: '2025-01-05' },
      { name: 'Sports Permission Slip', type: 'PDF', size: '87 KB', date: '2024-12-20' },
      { name: 'Parent Communication Form', type: 'PDF', size: '145 KB', date: '2024-12-18' },
    ],
  },
]

const getFileIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'pdf':
      return <FileText size={20} className="text-red-500" />
    case 'zip':
      return <FolderOpen size={20} className="text-amber-500" />
    default:
      return <File size={20} className="text-gray-500" />
  }
}

export default function StudentResources() {
  const { student } = useStudent()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  if (!student) return null

  const filteredResources = resources.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category =>
    (selectedCategory === null || category.category === selectedCategory) &&
    category.items.length > 0
  )

  const totalFiles = resources.reduce((acc, cat) => acc + cat.items.length, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <Download size={28} className="text-accent-gold" />
          Resources &amp; Downloads
        </h1>
        <p className="text-gray-500 mt-1">Access study materials, forms, and school documents</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                selectedCategory === null
                  ? 'bg-primary-950 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({totalFiles})
            </button>
            {resources.map(cat => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedCategory === cat.category
                    ? 'bg-primary-950 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.category.split(' ')[0]} ({cat.items.length})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resources List */}
      {filteredResources.map((category) => (
        <div key={category.category} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-xl">
              <category.icon size={24} className="text-primary-950" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-primary-950">{category.category}</h2>
              <p className="text-sm text-gray-500">{category.items.length} files available</p>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {category.items.map((item, i) => (
              <div key={i} className="p-4 hover:bg-gray-50 transition-colors flex items-center gap-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {getFileIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-primary-950 truncate">{item.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                    <span>{item.type}</span>
                    <span>•</span>
                    <span>{item.size}</span>
                    <span>•</span>
                    <span>{new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <ExternalLink size={18} />
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors font-medium text-sm">
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {filteredResources.length === 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <Search size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">No resources found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Help Box */}
      <div className="bg-primary-50 rounded-2xl p-6 border border-primary-100">
        <h3 className="font-semibold text-primary-950 mb-2">Need Help?</h3>
        <p className="text-gray-600 text-sm">
          If you cannot find a resource you need, please contact your class teacher or visit the school library.
          For technical issues with downloads, contact the ICT Department.
        </p>
      </div>
    </div>
  )
}
