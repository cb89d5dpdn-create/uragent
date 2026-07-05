import { FileText } from 'lucide-react'

export default function DocumentsPage() {
  return (
    <div className="pt-16 lg:pt-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
        <p className="text-gray-500 mt-1">Leases, inspection reports, and important documents.</p>
      </div>

      <div className="card text-center py-16">
        <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText size={28} className="text-purple-400" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Coming in Week 3</h2>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Secure document storage for leases, inspection reports, receipts, and compliance certificates.
        </p>
      </div>
    </div>
  )
}
