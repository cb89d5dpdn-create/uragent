import { Wrench } from 'lucide-react'

export default function MaintenancePage() {
  return (
    <div className="pt-16 lg:pt-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Maintenance</h1>
        <p className="text-gray-500 mt-1">Track repairs and maintenance requests across your properties.</p>
      </div>

      <div className="card text-center py-16">
        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Wrench size={28} className="text-orange-400" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Coming in Week 2</h2>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Full maintenance request tracking with Airtasker integration. Lodge, track, and resolve repairs — all in one place.
        </p>
      </div>
    </div>
  )
}
