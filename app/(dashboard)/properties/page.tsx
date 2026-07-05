import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Building2, MapPin, Bed, Bath, Car, ChevronRight, Plus } from 'lucide-react'

interface Lease {
  tenant_name: string | null
  rent_amount: number | null
  rent_frequency: string | null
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
  created_at: string
  leases?: Lease[]
}

export default async function PropertiesPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get user's organizations
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: memberships } = await (supabase as any)
    .from('organization_members')
    .select('organization_id')
    .eq('user_id', user.id) as { data: { organization_id: string }[] | null }

  const orgIds = memberships?.map((m) => m.organization_id) || []

  // Get properties with active leases
  let properties: Property[] = []

  if (orgIds.length > 0) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await (supabase as any)
      .from('properties')
      .select(`
        *,
        leases (
          tenant_name,
          rent_amount,
          rent_frequency,
          status
        )
      `)
      .in('organization_id', orgIds)
      .order('created_at', { ascending: false }) as { data: Property[] | null }

    properties = data || []
  }

  const formatRent = (amount: number | null, frequency: string | null) => {
    if (!amount) return null
    const freq = frequency === 'weekly' ? '/wk' : frequency === 'monthly' ? '/mo' : '/wk'
    return `$${amount.toLocaleString()}${freq}`
  }

  const getActiveLease = (property: Property) => {
    return property.leases?.find((l) => l.status === 'active') ?? null
  }

  return (
    <div className="pt-16 lg:pt-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
          <p className="text-gray-500 mt-1">
            {properties.length} {properties.length === 1 ? 'property' : 'properties'} in your portfolio
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          <span className="hidden sm:inline">Add property</span>
        </button>
      </div>

      {/* Property list */}
      {properties.length === 0 ? (
        <div className="card text-center py-16">
          <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building2 size={28} className="text-indigo-400" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">No properties yet</h2>
          <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
            Add your first rental property to get started with URAgent.
          </p>
          <button className="btn-primary inline-flex items-center gap-2">
            <Plus size={16} />
            Add your first property
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {properties.map((property) => {
            const activeLease = getActiveLease(property)
            const rentDisplay = formatRent(
              activeLease?.rent_amount ?? null,
              activeLease?.rent_frequency ?? null
            )

            return (
              <Link
                key={property.id}
                href={`/dashboard/properties/${property.id}`}
                className="card hover:shadow-md transition-shadow group flex items-center gap-4"
              >
                {/* Property icon */}
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 size={22} className="text-indigo-600" />
                </div>

                {/* Property details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-gray-900 truncate">
                        {property.address}
                      </p>
                      {(property.suburb || property.state) && (
                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                          <MapPin size={12} />
                          {[property.suburb, property.state, property.postcode]
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      )}
                    </div>

                    {rentDisplay && (
                      <span className="text-sm font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full flex-shrink-0">
                        {rentDisplay}
                      </span>
                    )}
                  </div>

                  {/* Specs row */}
                  <div className="flex items-center gap-4 mt-2">
                    {property.bedrooms && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Bed size={12} />
                        {property.bedrooms} bed
                      </span>
                    )}
                    {property.bathrooms && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Bath size={12} />
                        {property.bathrooms} bath
                      </span>
                    )}
                    {property.parking && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Car size={12} />
                        {property.parking} park
                      </span>
                    )}

                    {/* Tenant */}
                    {activeLease?.tenant_name && (
                      <span className="text-xs text-gray-500">
                        Tenant: <span className="text-gray-700 font-medium">{activeLease.tenant_name}</span>
                      </span>
                    )}

                    {/* Status badge */}
                    {!activeLease && (
                      <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full">
                        Vacant
                      </span>
                    )}
                  </div>
                </div>

                <ChevronRight size={18} className="text-gray-300 group-hover:text-gray-400 flex-shrink-0 transition-colors" />
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
