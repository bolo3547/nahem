'use client'

import { useStudent } from '@/context/StudentContext'
import {
  Coins,
  CheckCircle2,
  AlertCircle,
  Clock,
  CreditCard,
  Download,
  Receipt,
  Phone,
} from 'lucide-react'
import Link from 'next/link'

export default function StudentFees() {
  const { student, fees } = useStudent()

  if (!student) return null

  // Calculate totals
  const totalFees = fees.reduce((acc, f) => acc + f.amount, 0)
  const totalPaid = fees.reduce((acc, f) => acc + f.paid, 0)
  const totalBalance = totalFees - totalPaid

  const paidFees = fees.filter(f => f.status === 'paid')
  const unpaidFees = fees.filter(f => f.status !== 'paid')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-950 flex items-center gap-2">
          <Coins size={28} className="text-accent-gold" />
          Fees & Payments
        </h1>
        <p className="text-gray-500 mt-1">View your fee balance and payment history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Coins size={24} className="text-blue-600" />
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">Total</span>
          </div>
          <p className="text-3xl font-bold text-primary-950">K{totalFees.toLocaleString()}</p>
          <p className="text-gray-500 text-sm mt-1">Total Fees Due</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <CheckCircle2 size={24} className="text-emerald-600" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Paid</span>
          </div>
          <p className="text-3xl font-bold text-emerald-600">K{totalPaid.toLocaleString()}</p>
          <p className="text-gray-500 text-sm mt-1">Amount Paid</p>
        </div>

        <div className={`bg-white rounded-2xl p-6 shadow-sm border ${totalBalance > 0 ? 'border-red-200' : 'border-gray-100'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${totalBalance > 0 ? 'bg-red-100' : 'bg-emerald-100'} rounded-xl flex items-center justify-center`}>
              {totalBalance > 0 ? <AlertCircle size={24} className="text-red-600" /> : <CheckCircle2 size={24} className="text-emerald-600" />}
            </div>
            <span className={`text-xs font-semibold ${totalBalance > 0 ? 'text-red-600 bg-red-50' : 'text-emerald-600 bg-emerald-50'} px-2 py-1 rounded`}>
              {totalBalance > 0 ? 'Outstanding' : 'Clear'}
            </span>
          </div>
          <p className={`text-3xl font-bold ${totalBalance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>K{totalBalance.toLocaleString()}</p>
          <p className="text-gray-500 text-sm mt-1">Balance Due</p>
        </div>
      </div>

      {/* Outstanding Fees Alert */}
      {totalBalance > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
              <AlertCircle size={24} className="text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-800">Outstanding Balance</h3>
              <p className="text-amber-700 text-sm mt-1">
                You have an outstanding balance of <strong>K{totalBalance.toLocaleString()}</strong>. 
                Please make payment to avoid any interruption to your studies.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-all shrink-0"
          >
            <Phone size={18} />
            Contact Office
          </Link>
        </div>
      )}

      {/* Payment Methods */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-primary-950 mb-4 flex items-center gap-2">
          <CreditCard size={20} className="text-accent-gold" />
          Payment Methods
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-primary-950 mb-2">Bank Deposit</h3>
            <p className="text-sm text-gray-600">Account Name: Nahem Academy</p>
            <p className="text-sm text-gray-600">Bank: Zanaco</p>
            <p className="text-sm text-gray-600">Account: 0000-0000-0000</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-primary-950 mb-2">Mobile Money</h3>
            <p className="text-sm text-gray-600">MTN: 0977 XXX XXX</p>
            <p className="text-sm text-gray-600">Airtel: 0977 XXX XXX</p>
            <p className="text-sm text-gray-600">Zamtel: 0955 XXX XXX</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-primary-950 mb-2">Cash Payment</h3>
            <p className="text-sm text-gray-600">Visit the school office during working hours.</p>
            <p className="text-sm text-gray-600">Mon-Fri: 7:00 AM - 5:00 PM</p>
          </div>
        </div>
      </div>

      {/* Fee Details Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-primary-950 flex items-center gap-2">
            <Receipt size={20} className="text-accent-gold" />
            Fee Details
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Description</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Term</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Amount</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Paid</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">Balance</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Due Date</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((fee) => (
                <tr key={fee.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-primary-950">{fee.description}</td>
                  <td className="py-4 px-6 text-gray-600">{fee.term} {fee.year}</td>
                  <td className="py-4 px-6 text-right">K{fee.amount.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right text-emerald-600">K{fee.paid.toLocaleString()}</td>
                  <td className={`py-4 px-6 text-right font-semibold ${fee.balance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    K{fee.balance.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-gray-600">{fee.dueDate}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      fee.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                      fee.status === 'partial' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {fee.status === 'paid' && <CheckCircle2 size={14} />}
                      {fee.status === 'partial' && <Clock size={14} />}
                      {fee.status === 'unpaid' && <AlertCircle size={14} />}
                      {fee.status === 'paid' ? 'Paid' : fee.status === 'partial' ? 'Partial' : 'Unpaid'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-primary-50">
              <tr>
                <td colSpan={2} className="py-4 px-6 font-bold text-primary-950">Total</td>
                <td className="py-4 px-6 text-right font-bold text-primary-950">K{totalFees.toLocaleString()}</td>
                <td className="py-4 px-6 text-right font-bold text-emerald-600">K{totalPaid.toLocaleString()}</td>
                <td className={`py-4 px-6 text-right font-bold ${totalBalance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  K{totalBalance.toLocaleString()}
                </td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Download Buttons */}
      <div className="flex flex-wrap gap-4">
        <button className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all">
          <Download size={18} />
          Download Statement
        </button>
        <button className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all">
          <Receipt size={18} />
          Download Receipt
        </button>
      </div>
    </div>
  )
}
