import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { io } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { Logo, Waveform } from '@/components/brand'
import { logout } from '../login/actions'

export const metadata = { title: 'Dashboard' }

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  )
}

async function Dashboard() {
  await io()
  const supabase = await createClient()
  // getClaims() checks the token's expiry using the current time, and
  // Next.js needs to know that happens per request, not at build time.
  const { data } = await supabase.auth.getClaims()

  if (!data?.claims) redirect('/login')

  const claims = data.claims as Record<string, unknown>
  const email = typeof claims.email === 'string' ? claims.email : ''
  const meta = claims.user_metadata as { full_name?: string } | undefined
  const name = meta?.full_name ?? (email ? email.split('@')[0] : 'there')
  const initial = name.charAt(0).toUpperCase()

  return (
    <div className="app">
      <header className="app-header">
        <Logo tone="dark" />

        <div className="user">
          <span className="avatar" aria-hidden="true">
            {initial}
          </span>
          <span className="user-email">{email}</span>
          <form action={logout}>
            <button className="btn btn-secondary btn-sm">Log out</button>
          </form>
        </div>
      </header>

      <main className="app-main">
        <div>
          <h1 className="app-title">Welcome back, {name}</h1>
          <p className="app-sub">
            Your account is ready. Uploading a meeting is the next thing we’re
            building.
          </p>
        </div>

        <section
          className="dropzone"
          aria-labelledby="upload-title"
          aria-disabled="true"
        >
          <Waveform still />
          <div>
            <h2 id="upload-title" className="dropzone-title">
              Upload a meeting recording
            </h2>
            <p className="dropzone-text">
              Drop audio or video here to get a transcript, a summary and action
              items.
            </p>
          </div>
          <span className="pill">Coming next</span>
        </section>

        <section aria-labelledby="meetings-title">
          <h2 id="meetings-title" className="section-title">
            Your meetings
          </h2>
          <div className="empty">
            <p className="empty-title">No meetings yet</p>
            <p>
              Processed meetings will show up here with their summary and action
              items.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="app" aria-busy="true">
      <header className="app-header">
        <Logo tone="dark" />
        <span className="skeleton sk-avatar" />
      </header>
      <main className="app-main">
        <span className="visually-hidden">Loading your dashboard</span>
        <span className="skeleton sk-title" />
        <span className="skeleton sk-block" />
      </main>
    </div>
  )
}
