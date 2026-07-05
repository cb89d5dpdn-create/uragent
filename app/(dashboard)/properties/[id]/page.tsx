import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import {
  Building2,
  MapPin,
  Bed,
  Bath,
  Car,
  User,
  DollarSign,
  Calendar,
  Wrench,
  ArrowLeft,
  Phone,
  Mail,
} from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

interface Lease {
  id: string
  tenant_name: string | null
  tenant_email: string | null
  tenant_phone: string | null
  rent_amount: number | null
  rent_frequency: string | null
  start_date: string | null
  end_date: string | null
  status: string | null
}

interface MaintenanceRequest {
  id: string
  title: string
  priority: string | null
  status: string | null
}

interface Bill {
  id: string
  title: string
  amount: number
  due_date: string | null
  status: string | null
}

interface Property {
  id: string
  address: string
  suburb: string | null
  state: string | null
  postcode: string | null
  property_type: string | null
  bedrooms: number | null
  bathrooms: number | null
  parking: number | null
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get property
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: property, error } = await (supabase as any)
    .from('properties')
    .select('*')
    .eq('id', id)
    .single() as { data: Property | null, error: unknown }

  if (error || !property) {
    notFound()
  }

  // Get leases
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: leases } = await (supabase as any)
    .from('leases')
    .select('*')
    .eq('property_id', id)
    .order('created_at', { ascending: false })
    .limit(5) as { data: Lease[] | null }

  const activeLease = leases?.find((l) => l.status === 'active') ?? null

  // Get open maintenance requests
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: maintenance } = await (supabase as any)
    .from('maintenance_requests')
    .select('*')
    .eq('property_id', id)
    .in('status', ['open', 'in_progress'])
    .order('created_at', { ascending: false })
    .limit(5) as { data: MaintenanceRequest[] | null }

  // Get recent bills
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: bills } = await (supabase as any)
    .from('bills')
    .select('*')
    .eq('property_id', id)
    .order('created_at', { ascending: false })
    .limit(5) as { data: Bill[] | null }

  const formatDate = (date: string | null) => {
    if (!date) return '—'
    return new Date(date).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const formatCurrency = (amount: number | null) => {
    if (!amount) return '—'
    return `$${amount.toLocaleString()}`
  }

  return (
    <div className="pt-16 lg:pt-0 max-w-4xl">
      {/* Back button */}
      <Link
        href="/dashboard/properties"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to properties
      </Link>

      {/* Property header */}
      <div className="card mb-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Building2 size={26} className="text-indigo-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">{property.address}</h1>
            {(property.suburb || property.state) && (
              <p className="text-gray-500 flex items-center gap-1 mt-1">
                <MapPin size={14} />
                {[property.suburb, property.state, property.postcode]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            )}

            <div className="flex items-center gap-4 mt-3">
              {property.property_type && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full capitalize">
                  {property.property_type}
                </span>
              )}
              {property.bedrooms && (
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <Bed size={14} /> {property.bedrooms} bed
                </span>
              )}
              {property.bathrooms && (
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <Bath size={14} /> {property.bathrooms} bath
                </span>
              )}
              {property.parking && (
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <Car size={14} /> {property.parking} park
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Tenancy */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <User size={18} className="text-indigo-600" />
            <h2 className="font-semibold text-gray-900">Current Tenancy</h2>
          </div>

          {activeLease ? (
            <div className="space-y-3">
              {activeLease.tenant_name && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Tenant</span>
                  <span className="text-sm font-medium text-gray-900">{activeLease.tenant_name}</span>
                </div>
              )}
              {activeLease.tenant_email && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 flex items-center gap-1"><Mail size={12} /> Email</span>
                  <a href={`mailto:${activeLease.tenant_email}`} className="text-sm text-indigo-600 hover:underline">
                    {activeLease.tenant_email}
                  </a>
                </div>
              )}
              {activeLease.tenant_phone && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 flex items-center gap-1"><Phone size={12} /> Phone</span>
                  <a href={`tel:${activeLease.tenant_phone}`} className="text-sm text-indigo-600 hover:underline">
                    {activeLease.tenant_phone}
                  </a>
                </div>
              )}
              {activeLease.rent_amount && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 flex items-center gap-1"><DollarSign size={12} /> Rent</span>
                  <span className="text-sm font-semibold text-green-700">
                    ${activeLease.rent_amount.toLocaleString()}/{activeLease.rent_frequency || 'wk'}
                  </span>
                </div>
              )}
              {activeLease.start_date && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 flex items-center gap-1"><Calendar size={12} /> Lease start</span>
                  <span className="text-sm text-gray-700">{formatDate(activeLease.start_date)}</span>
                </div>
              )}
              {activeLease.end_date && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 flex items-center gap-1"><Calendar size={12} /> Lease end</span>
                  <span className="text-sm text-gray-700">{formatDate(activeLease.end_date)}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-sm text-gray-400">No active tenancy</p>
              <span className="inline-block mt-2 text-xs bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full">Vacant</span>
            </div>
          )}
        </div>

        {/* Maintenance */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wrench size={18} className="text-orange-600" />
              <h2 className="font-semibold text-gray-900">Maintenance</h2>
            </div>
            {maintenance && maintenance.length > 0 && (
              <span className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full">
                {maintenance.length} open
              </span>
            )}
          </div>

          {maintenance && maintenance.length > 0 ? (
            <div className="space-y-2">
              {maintenance.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{req.title}</p>
                    <p className="text-xs text-gray-500 capitalize">{req.priority} priority</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                    req.status === 'open' 
                      ? 'bg-red-50 text-red-700' 
                      : 'bg-blue-50 text-blue-700'
                  }`}>
                    {req.status?.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-sm text-gray-400">No open maintenance requests</p>
              <span className="inline-block mt-2 text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">All clear ✓</span>
            </div>
          )}
        </div>

        {/* Recent Bills */}
        <div className="card lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign size={18} className="text-green-600" />
            <h2 className="font-semibold text-gray-900">Recent Bills</h2>
          </div>

          {bills && bills.length > 0 ? (
            <div className="divide-y divide-gray-50">
              {bills.map((bill) => (
                <div key={bill.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{bill.title}</p>
                    <p className="text-xs text-gray-500">Due {formatDate(bill.due_date)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(bill.amount)}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      bill.status === 'paid' 
                        ? 'bg-green-50 text-green-700' 
                        : bill.status === 'overdue'
                        ? 'bg-red-50 text-red-700'
                        : 'bg-yellow-50 text-yellow-700'
                    }`}>
                      {bill.status || 'pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-sm text-gray-400">No bills recorded</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
