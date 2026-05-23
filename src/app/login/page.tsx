import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import LoginButton from './LoginButton'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  const resolvedParams = await searchParams
  const error = resolvedParams.error

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white dark:bg-zinc-900 p-8 shadow-xl border border-zinc-100 dark:border-zinc-800 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Smart Bookmarks</h1>
          <p className="text-zinc-500 dark:text-zinc-400">Save and organize your links seamlessly.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 dark:bg-red-950/50 dark:text-red-400 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="pt-4">
          <LoginButton />
        </div>
      </div>
    </div>
  )
}
