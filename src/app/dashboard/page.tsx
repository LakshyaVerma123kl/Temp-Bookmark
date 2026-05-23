import BookmarkManager from '@/components/BookmarkManager'
import { createClient } from '@/utils/supabase/server'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch initial bookmarks server-side
  const { data: initialBookmarks } = await supabase
    .from('bookmarks')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          Your Bookmarks
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Manage and organize your saved links.
        </p>
      </div>

      <BookmarkManager initialBookmarks={initialBookmarks || []} userId={user?.id as string} />
    </div>
  )
}
