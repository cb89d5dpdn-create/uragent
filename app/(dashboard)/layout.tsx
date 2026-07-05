import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/Sidebar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single() as { data: { full_name: string | null } | null, error: unknown }

  const displayName = profile?.full_name || user.email?.split('@')[0] || 'Landlord'

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar displayName={displayName} userEmail={user.email || ''} />
      
      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
