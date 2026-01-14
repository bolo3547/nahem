'use client'

import { useEffect, ReactNode, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { StudentProvider, useStudent } from '@/context/StudentContext'
import {
  LayoutDashboard,
  FileText,
  Coins,
  Calendar,
  Bell,
  User,
  LogOut,
  GraduationCap,
  Menu,
  X,
  ChevronRight,
  BookOpen,
  Clock,
  HelpCircle,
  Download,
} from 'lucide-react'

const navItems = [
  { href: '/student-portal/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/student-portal/results', label: 'My Results', icon: FileText },
  { href: '/student-portal/fees', label: 'Fees & Payments', icon: Coins },
  { href: '/student-portal/timetable', label: 'Timetable', icon: Calendar },
  { href: '/student-portal/announcements', label: 'Announcements', icon: Bell },
  { href: '/student-portal/resources', label: 'Resources', icon: Download },
  { href: '/student-portal/profile', label: 'My Profile', icon: User },
]

const quickLinks = [
  { href: '/academics', label: 'Academics', icon: BookOpen },
  { href: '/calendar', label: 'School Calendar', icon: Clock },
  { href: '/faq', label: 'FAQ', icon: HelpCircle },
]

function PortalLayoutContent({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { student, isLoading, isAuthenticated, logout } = useStudent()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/student-portal')
    }
  }, [isLoading, isAuthenticated, router])

  const handleLogout = () => {
    logout()
    router.push('/student-portal')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-950 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !student) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-primary-950 transform transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <GraduationCap size={28} className="text-accent-gold" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Nahem Academy</h1>
                <p className="text-xs text-accent-gold font-semibold">Student Portal</p>
              </div>
            </Link>
          </div>

          {/* Student Info */}
          <div className="p-4 mx-4 mt-4 bg-white/5 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-gold to-amber-500 rounded-xl flex items-center justify-center text-primary-950 font-bold text-lg">
                {student.firstName[0]}{student.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold truncate">{student.firstName} {student.lastName}</p>
                <p className="text-white/60 text-sm">{student.grade} - {student.class}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider px-3 mb-2">Menu</p>
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-accent-gold text-primary-950 font-semibold'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <item.icon size={20} />
                  {item.label}
                  {isActive && <ChevronRight size={16} className="ml-auto" />}
                </Link>
              )
            })}

            <div className="pt-4 mt-4 border-t border-white/10">
              <p className="text-white/40 text-xs font-semibold uppercase tracking-wider px-3 mb-2">Quick Links</p>
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/50 hover:bg-white/5 hover:text-white/70 transition-all text-sm"
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all w-full"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            
            <div className="hidden lg:block">
              <p className="text-sm text-gray-500">Welcome back,</p>
              <p className="font-semibold text-primary-950">{student.firstName} {student.lastName}</p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/student-portal/announcements"
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </Link>
              <div className="w-10 h-10 bg-gradient-to-br from-primary-950 to-primary-800 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                {student.firstName[0]}{student.lastName[0]}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-4 px-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Nahem Academy - Student Portal
        </footer>
      </div>
    </div>
  )
}

export default function StudentPortalLayout({ children }: { children: ReactNode }) {
  return (
    <StudentProvider>
      <PortalLayoutContent>{children}</PortalLayoutContent>
    </StudentProvider>
  )
}
