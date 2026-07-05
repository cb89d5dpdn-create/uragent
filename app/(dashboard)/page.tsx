import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Building2, DollarSign, Wrench, FileText, AlertCircle } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get user's profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single() as { data: { full_name: string | null } | null, error: unknown }

  const displayName = profile?.full_name || user.email?.split('@')[0] || 'Landlord'

  // Get user's organizations
  const { data: memberships } = await supabase
    .from('organization_members')
    .select('organization_id, role')
    .eq('user_id', user.id)
    .limit(10) as { data: { organization_id: string; role: string }[] | null, error: unknown }

  const orgIds = memberships?.map((m) => m.organization_id) || []

  // Get property count
  let propertyCount = 0
  let openMaintenanceCount = 0

  if (orgIds.length > 0) {
    const { count: propCount } = await supabase
      .from('properties')
      .select('id', { count: 'exact', head: true })
      .in('organization_id', orgIds)

    propertyCount = propCount || 0

    const { count: maintCount } = await supabase
      .from('maintenance_requests')
      .select('id', { count: 'exact', head: true })
      .in('organization_id', orgIds)
      .eq('status', 'open')

    openMaintenanceCount = maintCount || 0
  }

  const stats = [
    {
      name: 'Properties',
      value: propertyCount,
      icon: Building2,
      href: '/dashboard/properties',
      color: 'bg-indigo-50 text-indigo-600',
      iconBg: 'bg-indigo-100',
    },
    {
      name: 'Open Maintenance',
      value: openMaintenanceCount,
      icon: Wrench,
      href: '/dashboard/maintenance',
      color: 'bg-orange-50 text-orange-600',
      iconBg: 'bg-orange-100',
      alert: openMaintenanceCount > 0,
    },
    {
      name: 'Rent Due',
      value: '—',
      icon: DollarSign,
      href: '/dashboard/finances',
      color: 'bg-green-50 text-green-600',
      iconBg: 'bg-green-100',
      subtitle: 'Coming soon',
    },
    {
      name: 'Documents',
      value: '—',
      icon: FileText,
      href: '/dashboard/documents',
      color: 'bg-purple-50 text-purple-600',
      iconBg: 'bg-purple-100',
      subtitle: 'Coming soon',
    },
  ]

  return (
    <div className="pt-16 lg:pt-0">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {displayName} 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here&apos;s what&apos;s happening with your properties.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="card hover:shadow-md transition-shadow group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
                  <Icon size={20} className={stat.color.split(' ')[1]} />
                </div>
                {stat.alert && (
                  <AlertCircle size={16} className="text-orange-500" />
                )}
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm font-medium text-gray-600 mt-0.5">{stat.name}</p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-400 mt-0.5">{stat.subtitle}</p>
                )}
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent activity placeholder */}
        <div className="card">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Building2 size={20} className="text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">No recent activity yet.</p>
            <Link href="/dashboard/properties" className="text-indigo-600 text-sm font-medium hover:text-indigo-500 mt-2 inline-block">
              View your properties →
            </Link>
          </div>
        </div>

        {/* Quick actions */}
        <div className="card">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/dashboard/properties"
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Building2 size={16} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">View Properties</p>
                <p className="text-xs text-gray-500">See all your rental properties</p>
              </div>
            </Link>

            <Link
              href="/dashboard/maintenance"
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Wrench size={16} className="text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Maintenance Requests</p>
                <p className="text-xs text-gray-500">Track repairs and issues</p>
              </div>
            </Link>

            <Link
              href="/dashboard/finances"
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-colors group"
            >
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign size={16} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Finances</p>
                <p className="text-xs text-gray-500">Rent, bills, and expenses</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
