import { createClient } from '@/utils/supabase/server'
import Header from '@/components/Header'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="relative min-h-screen bg-white dark:bg-zinc-950 overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] h-[50%] w-[50%] rounded-full bg-blue-400/10 dark:bg-blue-900/20 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] h-[50%] w-[50%] rounded-full bg-purple-400/10 dark:bg-purple-900/20 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Header userEmail={user?.email} />
        <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}
