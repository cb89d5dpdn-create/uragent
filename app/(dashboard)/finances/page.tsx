import { DollarSign } from 'lucide-react'

export default function FinancesPage() {
  return (
    <div className="pt-16 lg:pt-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Finances</h1>
        <p className="text-gray-500 mt-1">Rent tracking, bills, and property financials.</p>
      </div>

      <div className="card text-center py-16">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <DollarSign size={28} className="text-green-400" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Coming in Week 4</h2>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          The Money Loop — track rent received, bills paid, expenses, and generate EOFY statements automatically.
        </p>
      </div>
    </div>
  )
}
