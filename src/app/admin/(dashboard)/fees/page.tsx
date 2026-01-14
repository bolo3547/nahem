'use client'

import { useState } from 'react'
import {
  DollarSign,
  Search,
  Plus,
  Download,
  Eye,
  Check,
  X,
  Clock,
  AlertCircle,
  Filter,
  CreditCard,
  Wallet,
  Building,
  TrendingUp,
} from 'lucide-react'

type FeeRecord = {
  id: string
  studentId: string
  studentName: string
  grade: string
  term: string
  year: string
  totalAmount: number
  paidAmount: number
  balance: number
  status: 'paid' | 'partial' | 'unpaid' | 'overdue'
  dueDate: string
  lastPaymentDate: string | null
  payments: { date: string; amount: number; method: string; reference: string }[]
}

const mockFeeRecords: FeeRecord[] = [
  {
    id: '1',
    studentId: 'NAH2026001',
    studentName: 'David Mwamba',
    grade: 'Grade 7',
    term: 'Term 1',
    year: '2026',
    totalAmount: 5500,
    paidAmount: 5500,
    balance: 0,
    status: 'paid',
    dueDate: '2026-01-15',
    lastPaymentDate: '2026-01-10',
    payments: [
      { date: '2026-01-10', amount: 5500, method: 'Bank Transfer', reference: 'TXN001234' },
    ],
  },
  {
    id: '2',
    studentId: 'NAH2026002',
    studentName: 'Sarah Banda',
    grade: 'Grade 7',
    term: 'Term 1',
    year: '2026',
    totalAmount: 5500,
    paidAmount: 3000,
    balance: 2500,
    status: 'partial',
    dueDate: '2026-01-15',
    lastPaymentDate: '2026-01-08',
    payments: [
      { date: '2026-01-08', amount: 3000, method: 'Mobile Money', reference: 'MM987654' },
    ],
  },
  {
    id: '3',
    studentId: 'NAH2025015',
    studentName: 'Michael Zulu',
    grade: 'Grade 8',
    term: 'Term 1',
    year: '2026',
    totalAmount: 6000,
    paidAmount: 0,
    balance: 6000,
    status: 'unpaid',
    dueDate: '2026-01-15',
    lastPaymentDate: null,
    payments: [],
  },
  {
    id: '4',
    studentId: 'NAH2025020',
    studentName: 'Grace Phiri',
    grade: 'Grade 6',
    term: 'Term 1',
    year: '2026',
    totalAmount: 5000,
    paidAmount: 5000,
    balance: 0,
    status: 'paid',
    dueDate: '2026-01-15',
    lastPaymentDate: '2026-01-05',
    payments: [
      { date: '2026-01-05', amount: 5000, method: 'Cash', reference: 'RCP00456' },
    ],
  },
  {
    id: '5',
    studentId: 'NAH2024008',
    studentName: 'Joseph Tembo',
    grade: 'Grade 9',
    term: 'Term 1',
    year: '2026',
    totalAmount: 6500,
    paidAmount: 2000,
    balance: 4500,
    status: 'overdue',
    dueDate: '2026-01-10',
    lastPaymentDate: '2025-12-20',
    payments: [
      { date: '2025-12-20', amount: 2000, method: 'Bank Transfer', reference: 'TXN998877' },
    ],
  },
]

export default function FeesPage() {
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>(mockFeeRecords)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterGrade, setFilterGrade] = useState('')
  const [showViewModal, setShowViewModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<FeeRecord | null>(null)

  const filteredRecords = feeRecords.filter(record => {
    const matchesSearch = 
      record.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.studentId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !filterStatus || record.status === filterStatus
    const matchesGrade = !filterGrade || record.grade === filterGrade
    return matchesSearch && matchesStatus && matchesGrade
  })

  const stats = {
    totalExpected: feeRecords.reduce((acc, r) => acc + r.totalAmount, 0),
    totalCollected: feeRecords.reduce((acc, r) => acc + r.paidAmount, 0),
    totalOutstanding: feeRecords.reduce((acc, r) => acc + r.balance, 0),
    collectionRate: ((feeRecords.reduce((acc, r) => acc + r.paidAmount, 0) / feeRecords.reduce((acc, r) => acc + r.totalAmount, 0)) * 100).toFixed(1),
  }

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
            <DollarSign size={28} className="text-accent-gold" />
            Fee Management
          </h1>
          <p className="text-gray-500 mt-1">Track and manage student fee payments</p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <Download size={18} />
            Export Report
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-950 text-white rounded-xl hover:bg-primary-900 transition-colors font-medium">
            <Plus size={20} />
            Record Payment
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Wallet size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Expected</p>
              <p className="text-xl font-bold text-primary-950">K {stats.totalExpected.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Check size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Collected</p>
              <p className="text-xl font-bold text-emerald-600">K {stats.totalCollected.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertCircle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Outstanding</p>
              <p className="text-xl font-bold text-red-600">K {stats.totalOutstanding.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-lg">
              <TrendingUp size={20} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Collection Rate</p>
              <p className="text-xl font-bold text-violet-600">{stats.collectionRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by student name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="partial">Partial</option>
            <option value="unpaid">Unpaid</option>
            <option value="overdue">Overdue</option>
          </select>
          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          >
            <option value="">All Grades</option>
            {grades.map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Fee Records Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Student</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Grade</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Term</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Total</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Paid</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Balance</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-primary-950">{record.studentName}</p>
                      <p className="text-sm text-gray-500">{record.studentId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{record.grade}</td>
                  <td className="py-4 px-6 text-gray-600">{record.term} {record.year}</td>
                  <td className="py-4 px-6 text-right font-medium text-gray-900">K {record.totalAmount.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right font-medium text-emerald-600">K {record.paidAmount.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right font-medium text-red-600">
                    {record.balance > 0 ? `K ${record.balance.toLocaleString()}` : '-'}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      record.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                      record.status === 'partial' ? 'bg-amber-100 text-amber-700' :
                      record.status === 'overdue' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setSelectedRecord(record); setShowViewModal(true) }}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </button>
                      {record.balance > 0 && (
                        <button
                          onClick={() => { setSelectedRecord(record); setShowPaymentModal(true) }}
                          className="px-3 py-1.5 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                        >
                          Pay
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

      {/* View Details Modal */}
      {showViewModal && selectedRecord && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-primary-950">Fee Details</h2>
                <p className="text-sm text-gray-500">{selectedRecord.term} {selectedRecord.year}</p>
              </div>
              <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Student Info */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-950 font-bold text-lg">
                  {selectedRecord.studentName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-bold text-primary-950">{selectedRecord.studentName}</h3>
                  <p className="text-gray-500">{selectedRecord.studentId} • {selectedRecord.grade}</p>
                </div>
              </div>

              {/* Fee Summary */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-sm text-gray-500">Total Fee</p>
                  <p className="text-xl font-bold text-primary-950">K {selectedRecord.totalAmount.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl text-center">
                  <p className="text-sm text-emerald-600">Paid</p>
                  <p className="text-xl font-bold text-emerald-700">K {selectedRecord.paidAmount.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-red-50 rounded-xl text-center">
                  <p className="text-sm text-red-600">Balance</p>
                  <p className="text-xl font-bold text-red-700">K {selectedRecord.balance.toLocaleString()}</p>
                </div>
              </div>

              {/* Payment History */}
              <div>
                <h4 className="font-semibold text-primary-950 mb-3">Payment History</h4>
                {selectedRecord.payments.length > 0 ? (
                  <div className="space-y-2">
                    {selectedRecord.payments.map((payment, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-emerald-100 rounded-lg">
                            {payment.method === 'Bank Transfer' && <Building size={16} className="text-emerald-600" />}
                            {payment.method === 'Mobile Money' && <Wallet size={16} className="text-emerald-600" />}
                            {payment.method === 'Cash' && <CreditCard size={16} className="text-emerald-600" />}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{payment.method}</p>
                            <p className="text-sm text-gray-500">{payment.date} • Ref: {payment.reference}</p>
                          </div>
                        </div>
                        <span className="font-bold text-emerald-600">K {payment.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No payments recorded yet</p>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-between">
              <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2">
                <Download size={18} />
                Download Receipt
              </button>
              <button onClick={() => setShowViewModal(false)} className="px-4 py-2 bg-primary-950 text-white rounded-xl hover:bg-primary-900">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {showPaymentModal && selectedRecord && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-950">Record Payment</h2>
              <button onClick={() => setShowPaymentModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <form className="p-6 space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500">Student</p>
                <p className="font-semibold text-primary-950">{selectedRecord.studentName}</p>
                <p className="text-sm text-gray-500 mt-1">Balance: K {selectedRecord.balance.toLocaleString()}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (K)</label>
                <input 
                  type="number" 
                  max={selectedRecord.balance}
                  placeholder="Enter amount"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none">
                  <option value="bank">Bank Transfer</option>
                  <option value="mobile">Mobile Money</option>
                  <option value="cash">Cash</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reference Number</label>
                <input 
                  type="text" 
                  placeholder="Transaction reference"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
                <input 
                  type="date" 
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              </div>
            </form>

            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowPaymentModal(false)} className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50">
                Cancel
              </button>
              <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700">
                Record Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
