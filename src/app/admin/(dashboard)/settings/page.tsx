'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import {
  Settings,
  User,
  Shield,
  School,
  Bell,
  Palette,
  Database,
  Key,
  Plus,
  Edit,
  Trash2,
  X,
  Save,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  Upload,
  RotateCcw,
} from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

type AdminUser = {
  id: string
  name: string
  email: string
  username: string
  role: 'super_admin' | 'admin' | 'staff' | 'accountant' | 'teacher'
  status: 'active' | 'inactive'
  lastLogin: string
  createdAt: string
}

const mockAdminUsers: AdminUser[] = [
  {
    id: '1',
    name: 'John Administrator',
    email: 'admin@nahemacademy.edu.zm',
    username: 'admin',
    role: 'super_admin',
    status: 'active',
    lastLogin: '2026-01-08 10:30',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Mary Staff',
    email: 'mary@nahemacademy.edu.zm',
    username: 'staff',
    role: 'staff',
    status: 'active',
    lastLogin: '2026-01-07 14:15',
    createdAt: '2024-06-20',
  },
  {
    id: '3',
    name: 'Peter Accountant',
    email: 'peter@nahemacademy.edu.zm',
    username: 'accountant',
    role: 'accountant',
    status: 'active',
    lastLogin: '2026-01-08 09:00',
    createdAt: '2024-09-10',
  },
  {
    id: '4',
    name: 'Grace Teacher',
    email: 'grace@nahemacademy.edu.zm',
    username: 'teacher1',
    role: 'teacher',
    status: 'active',
    lastLogin: '2026-01-06 11:45',
    createdAt: '2025-02-01',
  },
  {
    id: '5',
    name: 'James Former Staff',
    email: 'james@nahemacademy.edu.zm',
    username: 'jamesf',
    role: 'staff',
    status: 'inactive',
    lastLogin: '2025-11-20 16:00',
    createdAt: '2024-03-15',
  },
]

const primaryColors = [
  { color: '#0a1628', name: 'Navy Blue' },
  { color: '#1e3a5f', name: 'Ocean Blue' },
  { color: '#2d5a87', name: 'Sky Blue' },
  { color: '#0d9488', name: 'Teal' },
  { color: '#7c3aed', name: 'Purple' },
  { color: '#dc2626', name: 'Red' },
  { color: '#16a34a', name: 'Green' },
  { color: '#0369a1', name: 'Cyan' },
]

const accentColors = [
  { color: '#d4af37', name: 'Gold' },
  { color: '#f59e0b', name: 'Amber' },
  { color: '#ef4444', name: 'Red' },
  { color: '#8b5cf6', name: 'Violet' },
  { color: '#10b981', name: 'Emerald' },
  { color: '#ec4899', name: 'Pink' },
  { color: '#06b6d4', name: 'Cyan' },
  { color: '#f97316', name: 'Orange' },
]

export default function SettingsPage() {
  const { theme, updateTheme, resetTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('users')
  const [adminUsers] = useState<AdminUser[]>(mockAdminUsers)
  const [showAddUserModal, setShowAddUserModal] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const tabs = [
    { id: 'users', label: 'User Management', icon: User },
    { id: 'roles', label: 'Roles & Permissions', icon: Shield },
    { id: 'school', label: 'School Info', icon: School },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'system', label: 'System', icon: Database },
  ]

  const roleColors: Record<string, string> = {
    super_admin: 'bg-red-100 text-red-700',
    admin: 'bg-violet-100 text-violet-700',
    staff: 'bg-blue-100 text-blue-700',
    accountant: 'bg-emerald-100 text-emerald-700',
    teacher: 'bg-amber-100 text-amber-700',
  }

  const rolePermissions = {
    super_admin: ['All Access', 'User Management', 'System Settings', 'Data Backup', 'Role Management'],
    admin: ['Student Management', 'Fee Management', 'Results', 'Announcements', 'Messages', 'Calendar'],
    staff: ['Student Records (View)', 'Enrollment Review', 'Messages', 'Announcements (View)'],
    accountant: ['Fee Management', 'Payment Recording', 'Financial Reports'],
    teacher: ['Class Results', 'Student Progress', 'Announcements (View)', 'Calendar (View)'],
  }

  const handlePrimaryColorChange = (color: string) => {
    updateTheme({ primaryColor: color })
    showSaveMessage('Primary color updated!')
  }

  const handleAccentColorChange = (color: string) => {
    updateTheme({ accentColor: color })
    showSaveMessage('Accent color updated!')
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file')
        return
      }
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB')
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        updateTheme({ logo: result })
        showSaveMessage('Logo uploaded successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveLogo = () => {
    updateTheme({ logo: null })
    showSaveMessage('Logo removed')
  }

  const handleResetTheme = () => {
    if (confirm('Are you sure you want to reset all theme settings to default?')) {
      resetTheme()
      showSaveMessage('Theme reset to default!')
    }
  }

  const showSaveMessage = (message: string) => {
    setSaveMessage(message)
    setTimeout(() => setSaveMessage(''), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Save Message Toast */}
      {saveMessage && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-slide-down">
          <Check size={20} />
          {saveMessage}
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <Settings size={28} className="text-accent-gold" />
          Settings
        </h1>
        <p className="text-gray-500 mt-1">Manage system settings and user access</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              style={activeTab === tab.id ? { backgroundColor: theme.primaryColor } : {}}
            >
              <tab.icon size={18} />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* User Management Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-primary-950">Admin Users</h2>
            <button
              onClick={() => setShowAddUserModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-white rounded-xl hover:opacity-90 transition-colors"
              style={{ backgroundColor: theme.primaryColor }}
            >
              <Plus size={18} />
              Add User
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">User</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Username</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Role</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Last Login</th>
                    <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {adminUsers.map(user => (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center font-medium"
                            style={{ backgroundColor: theme.primaryColor + '20', color: theme.primaryColor }}
                          >
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">{user.username}</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${roleColors[user.role]}`}>
                          {user.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-500 text-sm">{user.lastLogin}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded-lg">
                            <Edit size={18} />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-amber-600 hover:bg-gray-100 rounded-lg">
                            <Key size={18} />
                          </button>
                          {user.role !== 'super_admin' && (
                            <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg">
                              <Trash2 size={18} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Roles & Permissions Tab */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-primary-950">Role Permissions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(rolePermissions).map(([role, permissions]) => (
              <div key={role} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${roleColors[role]}`}>
                    {role.replace('_', ' ')}
                  </span>
                  {role !== 'super_admin' && (
                    <button className="text-sm hover:underline" style={{ color: theme.primaryColor }}>Edit</button>
                  )}
                </div>
                <div className="space-y-2">
                  {permissions.map(permission => (
                    <div key={permission} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check size={16} className="text-emerald-500" />
                      {permission}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* School Info Tab */}
      {activeTab === 'school' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-primary-950 mb-6">School Information</h2>
          <form className="space-y-6 max-w-2xl">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
                <input 
                  type="text" 
                  defaultValue="Nahem Academy"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Motto</label>
                <input 
                  type="text" 
                  defaultValue="Excellence Through Education"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input 
                type="text" 
                defaultValue="Chongwe District, Lusaka Province, Zambia"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input 
                  type="text" 
                  defaultValue="+260 97 123 4567"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  defaultValue="info@nahemacademy.edu.zm"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">About</label>
              <textarea 
                rows={4}
                defaultValue="Nahem Academy is a premier private school in rural Zambia, dedicated to providing quality education that transforms lives and builds futures."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
              />
            </div>
            <div className="flex justify-end">
              <button 
                type="button" 
                className="px-6 py-2.5 text-white rounded-xl hover:opacity-90 flex items-center gap-2"
                style={{ backgroundColor: theme.primaryColor }}
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-primary-950 mb-6">Notification Settings</h2>
          <div className="space-y-4 max-w-2xl">
            {[
              { label: 'Email notifications for new enrollments', checked: true },
              { label: 'Email notifications for fee payments', checked: true },
              { label: 'Email notifications for new messages', checked: true },
              { label: 'SMS alerts for urgent announcements', checked: false },
              { label: 'Daily summary email', checked: true },
              { label: 'Weekly reports', checked: false },
            ].map((item, i) => (
              <label key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer">
                <span className="text-gray-700">{item.label}</span>
                <input 
                  type="checkbox" 
                  defaultChecked={item.checked}
                  className="w-5 h-5 rounded focus:ring-2"
                  style={{ accentColor: theme.primaryColor }}
                />
              </label>
            ))}
            <div className="flex justify-end pt-4">
              <button 
                className="px-6 py-2.5 text-white rounded-xl hover:opacity-90 flex items-center gap-2"
                style={{ backgroundColor: theme.primaryColor }}
              >
                <Save size={18} />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appearance Tab */}
      {activeTab === 'appearance' && (
        <div className="space-y-6">
          {/* Current Theme Preview */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-primary-950">Current Theme Preview</h2>
              <button
                onClick={handleResetTheme}
                className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2 text-gray-600"
              >
                <RotateCcw size={18} />
                Reset to Default
              </button>
            </div>
            
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Primary:</span>
                <div 
                  className="w-12 h-12 rounded-xl shadow-md border-2 border-white"
                  style={{ backgroundColor: theme.primaryColor }}
                />
                <span className="font-mono text-sm text-gray-600">{theme.primaryColor}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Accent:</span>
                <div 
                  className="w-12 h-12 rounded-xl shadow-md border-2 border-white"
                  style={{ backgroundColor: theme.accentColor }}
                />
                <span className="font-mono text-sm text-gray-600">{theme.accentColor}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Logo:</span>
                {theme.logo ? (
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100">
                    <Image src={theme.logo} alt="Logo" width={48} height={48} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                    <School size={24} className="text-gray-400" />
                  </div>
                )}
              </div>
            </div>

            {/* Preview Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button 
                className="px-5 py-2.5 rounded-xl text-white font-medium"
                style={{ backgroundColor: theme.primaryColor }}
              >
                Primary Button
              </button>
              <button 
                className="px-5 py-2.5 rounded-xl text-white font-medium"
                style={{ backgroundColor: theme.accentColor }}
              >
                Accent Button
              </button>
              <button 
                className="px-5 py-2.5 rounded-xl font-medium border-2"
                style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
              >
                Outline Button
              </button>
            </div>
          </div>

          {/* Primary Color Selection */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-primary-950 mb-4">Primary Color</h3>
            <p className="text-gray-500 text-sm mb-4">This color is used for headers, navigation, and primary buttons</p>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {primaryColors.map(({ color, name }) => (
                <button
                  key={color}
                  onClick={() => handlePrimaryColorChange(color)}
                  className={`group relative w-full aspect-square rounded-xl shadow-md hover:scale-110 transition-all ${
                    theme.primaryColor === color ? 'ring-4 ring-offset-2 ring-gray-400' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  title={name}
                >
                  {theme.primaryColor === color && (
                    <Check className="absolute inset-0 m-auto text-white" size={24} />
                  )}
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {name}
                  </span>
                </button>
              ))}
            </div>
            
            {/* Custom Color Picker */}
            <div className="mt-8 flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Custom Color:</label>
              <input 
                type="color" 
                value={theme.primaryColor}
                onChange={(e) => handlePrimaryColorChange(e.target.value)}
                className="w-12 h-12 rounded-lg cursor-pointer border-0"
              />
              <input 
                type="text" 
                value={theme.primaryColor}
                onChange={(e) => {
                  if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                    handlePrimaryColorChange(e.target.value)
                  }
                }}
                className="px-3 py-2 rounded-lg border border-gray-200 font-mono text-sm w-28"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Accent Color Selection */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-primary-950 mb-4">Accent Color</h3>
            <p className="text-gray-500 text-sm mb-4">This color is used for highlights, links, and call-to-action elements</p>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {accentColors.map(({ color, name }) => (
                <button
                  key={color}
                  onClick={() => handleAccentColorChange(color)}
                  className={`group relative w-full aspect-square rounded-xl shadow-md hover:scale-110 transition-all ${
                    theme.accentColor === color ? 'ring-4 ring-offset-2 ring-gray-400' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  title={name}
                >
                  {theme.accentColor === color && (
                    <Check className="absolute inset-0 m-auto text-white" size={24} />
                  )}
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {name}
                  </span>
                </button>
              ))}
            </div>
            
            {/* Custom Color Picker */}
            <div className="mt-8 flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Custom Color:</label>
              <input 
                type="color" 
                value={theme.accentColor}
                onChange={(e) => handleAccentColorChange(e.target.value)}
                className="w-12 h-12 rounded-lg cursor-pointer border-0"
              />
              <input 
                type="text" 
                value={theme.accentColor}
                onChange={(e) => {
                  if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                    handleAccentColorChange(e.target.value)
                  }
                }}
                className="px-3 py-2 rounded-lg border border-gray-200 font-mono text-sm w-28"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Logo Upload */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-primary-950 mb-4">School Logo</h3>
            <p className="text-gray-500 text-sm mb-4">Upload your school logo (PNG, JPG, or SVG, max 2MB)</p>
            
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Current Logo Preview */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
                  {theme.logo ? (
                    <Image src={theme.logo} alt="School Logo" width={128} height={128} className="w-full h-full object-contain p-2" />
                  ) : (
                    <School size={48} className="text-gray-300" />
                  )}
                </div>
                <span className="text-sm text-gray-500">Current Logo</span>
              </div>

              {/* Upload Controls */}
              <div className="flex-1 space-y-4">
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleLogoUpload}
                  accept="image/*"
                  className="hidden"
                />
                
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  <Upload className="mx-auto text-gray-400 mb-3" size={32} />
                  <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-400 mt-1">PNG, JPG, SVG up to 2MB</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 text-white rounded-xl hover:opacity-90 flex items-center gap-2"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    <Upload size={18} />
                    Upload New Logo
                  </button>
                  {theme.logo && (
                    <button
                      onClick={handleRemoveLogo}
                      className="px-4 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 size={18} />
                      Remove Logo
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Tab */}
      {activeTab === 'system' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-primary-950 mb-6">System Information</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500">Version</p>
                <p className="font-medium text-gray-900">v1.0.0</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500">Last Backup</p>
                <p className="font-medium text-gray-900">2026-01-07 23:00</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500">Storage Used</p>
                <p className="font-medium text-gray-900">2.4 GB / 10 GB</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500">Active Users</p>
                <p className="font-medium text-gray-900">4 admins</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-primary-950 mb-4">Danger Zone</h2>
            <div className="space-y-4">
              <div className="p-4 border border-amber-200 bg-amber-50 rounded-xl">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-amber-600 shrink-0" />
                  <div>
                    <p className="font-medium text-amber-800">Backup Database</p>
                    <p className="text-sm text-amber-700 mt-1">Create a full backup of all school data</p>
                    <button className="mt-3 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 text-sm">
                      Create Backup
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4 border border-red-200 bg-red-50 rounded-xl">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-600 shrink-0" />
                  <div>
                    <p className="font-medium text-red-800">Reset Demo Data</p>
                    <p className="text-sm text-red-700 mt-1">This will reset all data to default demo values. This action cannot be undone.</p>
                    <button className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm">
                      Reset Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Add Admin User</h2>
              <button onClick={() => setShowAddUserModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  placeholder="Enter full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input 
                  type="email" 
                  placeholder="user@nahemacademy.edu.zm"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username *</label>
                <input 
                  type="text" 
                  placeholder="username"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                  <option value="admin">Admin</option>
                  <option value="staff">Staff</option>
                  <option value="accountant">Accountant</option>
                  <option value="teacher">Teacher</option>
                </select>
              </div>
            </form>

            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowAddUserModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Cancel
              </button>
              <button 
                className="px-4 py-2 text-white rounded-xl hover:opacity-90"
                style={{ backgroundColor: theme.primaryColor }}
              >
                Create User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
