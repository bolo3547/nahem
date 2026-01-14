'use client'

import { useState } from 'react'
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
} from 'lucide-react'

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

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('users')
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(mockAdminUsers)
  const [showAddUserModal, setShowAddUserModal] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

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

  return (
    <div className="space-y-6">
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
                  ? 'bg-primary-950 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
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
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors"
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
                          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-950 font-medium">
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
                    <button className="text-sm text-primary-600 hover:underline">Edit</button>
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
              <button type="button" className="px-6 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 flex items-center gap-2">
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
                  className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"
                />
              </label>
            ))}
            <div className="flex justify-end pt-4">
              <button className="px-6 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 flex items-center gap-2">
                <Save size={18} />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appearance Tab */}
      {activeTab === 'appearance' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-primary-950 mb-6">Appearance Settings</h2>
          <div className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
              <div className="flex gap-3">
                {['#0a1628', '#1e3a5f', '#2d5a87', '#0d9488', '#7c3aed'].map(color => (
                  <button
                    key={color}
                    className="w-10 h-10 rounded-xl border-2 border-white shadow-md hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Accent Color</label>
              <div className="flex gap-3">
                {['#d4af37', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981'].map(color => (
                  <button
                    key={color}
                    className="w-10 h-10 rounded-xl border-2 border-white shadow-md hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Logo</label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-primary-100 rounded-xl flex items-center justify-center">
                  <School size={40} className="text-primary-950" />
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                  Upload New Logo
                </button>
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
              <button className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                Create User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
