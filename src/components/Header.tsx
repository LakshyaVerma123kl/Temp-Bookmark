'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { LogOut, Bookmark } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Header({ userEmail }: { userEmail?: string }) {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-50 glass border-b-0 border-zinc-200/50 dark:border-zinc-800/50 shadow-sm backdrop-blur-xl bg-white/70 dark:bg-zinc-950/70">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-zinc-900 dark:text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 shadow-md">
            <Bookmark className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400">
            Smart Bookmarks
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          {userEmail && (
            <span className="hidden text-sm font-medium text-zinc-500 dark:text-zinc-400 sm:block">
              {userEmail}
            </span>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl bg-white/50 dark:bg-zinc-900/50 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 transition-colors border border-zinc-200/50 dark:border-zinc-700/50 shadow-sm"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Log out</span>
          </motion.button>
        </div>
      </div>
    </header>
  )
}
