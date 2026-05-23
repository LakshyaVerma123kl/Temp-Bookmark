# Smart Bookmark App

A modern, fast, and secure bookmark manager built with Next.js 15, Supabase, and Tailwind CSS. 

## Overview

This application allows users to save, organize, and manage their bookmarks in real-time. It uses Supabase for Google OAuth authentication, PostgreSQL for the database, and Supabase Realtime for instant syncing across multiple tabs and devices.

## How to Run Locally

1. Clone the repository.
2. Install dependencies: `npm install`
3. Create a `.env.local` file based on the provided template and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Start the development server: `npm run dev`

## Implementation Details

### Supabase Auth and Row Level Security (RLS)

Authentication is handled entirely via Google OAuth using Supabase SSR (`@supabase/ssr`). The Next.js middleware seamlessly protects the `/dashboard` route, ensuring only authenticated users can access the app.

**Row Level Security (RLS) Policies:**
The database enforces strict privacy. A user can only read, insert, and delete their own bookmarks.
```sql
-- Select
CREATE POLICY "Users can view their own bookmarks" ON public.bookmarks FOR SELECT USING (auth.uid() = user_id);

-- Insert
CREATE POLICY "Users can insert their own bookmarks" ON public.bookmarks FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Delete
CREATE POLICY "Users can delete their own bookmarks" ON public.bookmarks FOR DELETE USING (auth.uid() = user_id);
```
**Why they are correct:** By binding the `user_id` column to `auth.uid()`, these policies guarantee that even if a malicious actor attempted to fetch or modify data directly from the Supabase API, the database itself would reject the request. Frontend filtering is never enough; true security must reside at the database level.

### Real-Time Sync

Real-time synchronization was implemented using Supabase's `postgres_changes` channel.

**Features Used:**
- `supabase.channel('realtime_bookmarks')` with the `postgres_changes` event.
- Filtered specifically for the logged-in user: `filter: user_id=eq.${userId}` so we don't listen to other users' events unnecessarily.
- The UI listens for both `INSERT` and `DELETE` payloads and updates the React state optimistically.

**Subscription Cleanup:**
Within the `useEffect` hook of the `BookmarkManager` component, I ensure that the `removeChannel` method is called during the cleanup phase (when the component unmounts). This prevents memory leaks and overlapping subscriptions if the user navigates away and back.

### Bonus Feature: Instant Search Filter & Automatic Favicons

For the bonus feature, I implemented **two closely related enhancements**:
1. **Instant Client-Side Search:** A search bar that filters bookmarks by title or URL instantly without hitting the database.
2. **Automatic Favicon Fetching:** Using Google's favicon service (`https://www.google.com/s2/favicons?domain=...`), the app automatically pulls and displays the icon for every saved bookmark.

**Why I chose it:** A bookmark manager quickly becomes cluttered. Without a fast way to find a specific link, the app loses its utility. The live search solves the functional problem of discovery, while the automatic favicons solve the aesthetic problem, making the UI feel significantly more polished and "alive" without requiring the user to upload any images.

### Challenges and Solutions

**Challenge:** Implementing Supabase SSR with Next.js App Router middleware.
Next.js Server Components and Middleware have strict rules around modifying cookies. Initially, setting cookies in Server Components can throw errors if not handled correctly.
**Solution:** I utilized the robust `@supabase/ssr` package and strictly followed the documented Next.js cookie handling pattern, separating the `client.ts`, `server.ts`, and `middleware.ts` utilities to ensure session state remains consistent across client boundaries and server renders.

### Future Improvements

If I had more time, I would improve the **link metadata fetching**. Currently, the user manually enters the title. I would build a Next.js API route that accepts a URL, fetches the target page's HTML server-side, parses the Open Graph tags (`og:title`, `og:description`, `og:image`) using `cheerio`, and automatically populates the form title. This would make adding a bookmark a true "one-click" experience.
