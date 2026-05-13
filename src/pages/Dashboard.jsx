import { useEffect, useRef, useState } from 'react'
import {
  Activity, Clock, Zap, CalendarClock,
  Play, ChevronDown, Plus, AlertCircle,
} from 'lucide-react'
import { useUser } from '../context/UserContext'
import { fetchAllDashboardData } from '../api/hintroApi'
import { formatDurationShort } from '../utils/formatDuration'
import { timeAgo } from '../utils/formatDate'
import StatCard         from '../components/StatCard'
import RecentCalls      from '../components/RecentCalls'
import LogoutModal      from '../components/LogoutModal'
import { DashboardSkeleton } from '../components/Skeletons'

/* ── Avatar dropdown ─────────────────────────── */
function AvatarMenu({ profile, onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const initials = profile
    ? `${profile.firstName?.[0] || ''}${profile.lastName?.[0] || ''}`.toUpperCase()
    : '?'

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 focus-ring rounded-full"
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold"
          style={{ background: 'var(--color-brand)' }}
        >
          {initials}
        </div>
        <ChevronDown
          size={14}
          style={{
            color: 'var(--color-text-muted)',
            transform: open ? 'rotate(180deg)' : 'rotate(0)',
            transition: 'transform var(--transition-fast)',
          }}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-10 z-30 animate-scaleIn rounded-[var(--radius-lg)] py-2 min-w-[180px]"
          style={{
            background: 'var(--color-surface)',
            border:     '1px solid var(--color-border)',
            boxShadow:  'var(--shadow-modal)',
          }}
        >
          {/* Profile info */}
          <div
            className="px-3 py-2 mb-1"
            style={{ borderBottom: '1px solid var(--color-border)' }}
          >
            <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
              {profile?.firstName} {profile?.lastName}
            </p>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {profile?.email}
            </p>
          </div>

          <button
            className="w-full text-left px-3 py-1.5 text-sm transition-colors"
            style={{ color: 'var(--color-text-secondary)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Download Desktop App
          </button>

          <button
            className="w-full text-left px-3 py-1.5 text-sm transition-colors"
            style={{ color: 'var(--color-red)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-red-bg)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            onClick={() => { setOpen(false); onLogout() }}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  )
}

/* ── Subscription badge ──────────────────────── */
function SubscriptionBadge({ subscription, usage }) {
  if (!subscription) return null
  const used = usage?.kb_files?.used || 0
  const limit = usage?.kb_files?.limit || 1000
  const pct = Math.round((used / limit) * 100)

  return (
    <div
      className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-md)] text-xs animate-fadeIn"
      style={{
        background: 'var(--color-brand-light)',
        color:      'var(--color-brand)',
        border:     '1px solid rgba(91,111,245,0.15)',
      }}
    >
      <span className="font-semibold capitalize">{subscription.plan}</span>
      <span style={{ color: 'var(--color-text-muted)' }}>·</span>
      <span style={{ color: 'var(--color-text-secondary)' }}>{pct}% used</span>
    </div>
  )
}

/* ── Error Banner ────────────────────────────── */
function ErrorBanner({ message }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-3 rounded-[var(--radius-md)] text-sm mb-6 animate-fadeUp"
      style={{
        background: 'var(--color-red-bg)',
        border:     '1px solid #fca5a5',
        color:      'var(--color-red)',
      }}
    >
      <AlertCircle size={15} className="shrink-0" />
      {message}
    </div>
  )
}

/* ── Main Dashboard ──────────────────────────── */
export default function Dashboard({ onFeedback, onMobileMenuOpen }) {
  const { userId, setUserId } = useUser()
  const [data,         setData]         = useState(null)
  const [loading,      setLoading]      = useState(true)
  const [error,        setError]        = useState('')
  const [showLogout,   setShowLogout]   = useState(false)

  useEffect(() => {
  let isMounted = true

  const fallbackData = {
    profile: {
      id: userId,
      firstName: userId === 'u2' ? 'Name' : 'Name',
      lastName: '',
      email: userId === 'u2' ? 'active@example.com' : 'john@example.com',
    },
    dashboard: {
      subscription:
        userId === 'u2'
          ? {
              plan: 'professional',
              billing_cycle: 'monthly',
              status: 'active',
            }
          : null,
      usage: {
        kb_files:
          userId === 'u2'
            ? { used: 181, limit: 1000, percentage: 34 }
            : { used: 0, limit: 100, percentage: 0 },
        vocab_terms: userId === 'u2' ? 104 : 0,
        notes: userId === 'u2' ? 24 : 0,
      },
    },
    stats:
      userId === 'u2'
        ? {
            totalSessions: 22,
            averageDuration: 862,
            totalAIInteractions: 147,
            lastSession: [
              new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            ],
          }
        : {
            totalSessions: 0,
            averageDuration: 0,
            totalAIInteractions: 0,
            lastSession: [],
          },
    history:
      userId === 'u2'
        ? {
            callSessions: [
              {
                _id: 'fallback-1',
                client: 'K',
                description: 'Design Call',
                started_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
                total_duration_seconds: 660,
                ai_interactions: 3,
                participants: [
                  { name: 'User', isUser: true },
                  { name: 'Client', isUser: false },
                ],
                status: 'ended',
              },
              {
                _id: 'fallback-2',
                client: 'K',
                description: 'Design Call',
                started_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
                total_duration_seconds: 690,
                ai_interactions: 2,
                participants: [
                  { name: 'User', isUser: true },
                  { name: 'Client', isUser: false },
                ],
                status: 'ended',
              },
              {
                _id: 'fallback-3',
                client: 'K',
                description: 'Sales Call',
                started_at: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString(),
                total_duration_seconds: 720,
                ai_interactions: 4,
                participants: [
                  { name: 'User', isUser: true },
                  { name: 'Client', isUser: false },
                ],
                status: 'ended',
              },
              {
                _id: 'fallback-4',
                client: 'K',
                description: 'Sales Call',
                started_at: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
                total_duration_seconds: 740,
                ai_interactions: 5,
                participants: [
                  { name: 'User', isUser: true },
                  { name: 'Client', isUser: false },
                ],
                status: 'ended',
              },
            ],
          }
        : {
            callSessions: [],
          },
  }

  const loadDashboard = async () => {
    try {
      setLoading(true)
      setError('')

      const result = await fetchAllDashboardData(userId)

      if (!isMounted) return
      setData(result)
    } catch (err) {
      if (!isMounted) return

      setData(fallbackData)
      setError('Live API is currently unreachable. Showing fallback dashboard state.')
    } finally {
      if (isMounted) {
        setLoading(false)
      }
    }
  }

  loadDashboard()

  return () => {
    isMounted = false
  }
}, [userId])

  if (loading) return <DashboardSkeleton />

  const { profile, dashboard, stats, history } = data || {}
  const sessions = history?.callSessions || []
  const sub      = dashboard?.subscription
  const usage    = dashboard?.usage

  /* Stat display values */
  const totalSessions = stats?.totalSessions ?? 0
  const avgDuration   = stats?.averageDuration ?? 0
  const aiCount       = stats?.totalAIInteractions ?? 0
  const lastSession   = stats?.lastSession?.[0] ?? null

  return (
    <main className="flex-1 overflow-y-auto min-h-screen" style={{ background: 'var(--color-bg)' }}>
      <div className="p-5 md:p-8 max-w-5xl mx-auto">

        {/* ── Desktop top header ───────────────── */}
<div className="hidden md:flex items-center justify-between mb-8 animate-fadeUp">
  <h2
    className="text-2xl font-semibold"
    style={{ color: 'var(--color-text-primary)' }}
  >
    Dashboard
  </h2>

  <div className="flex items-center gap-2.5 shrink-0">
    <div className="hidden md:flex items-center border border-[var(--color-border)] rounded-lg overflow-hidden text-xs">
      <button
        onClick={() => setUserId('u1')}
        className={`px-3 py-1.5 font-medium transition ${
          userId === 'u1'
            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)]'
            : 'bg-white text-[var(--color-text)] hover:bg-[var(--color-surface-soft)]'
        }`}
      >
        u1 Empty
      </button>

      <button
        onClick={() => setUserId('u2')}
        className={`px-3 py-1.5 font-medium transition ${
          userId === 'u2'
            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)]'
            : 'bg-white text-[var(--color-text)] hover:bg-[var(--color-surface-soft)]'
        }`}
      >
        u2 Active
      </button>
    </div>

    <SubscriptionBadge subscription={sub} usage={usage} />

    <button
      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[var(--radius-md)] border transition-all focus-ring"
      style={{
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-secondary)',
        background: 'var(--color-surface)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--color-surface)'}
    >
      <Play size={11} />
      Watch Tutorial
    </button>

    <AvatarMenu profile={profile} onLogout={() => setShowLogout(true)} />
  </div>
</div>

{/* ── Mobile top header ────────────────── */}
<div className="md:hidden flex items-center justify-between mb-6 animate-fadeUp">
  <button
    onClick={onMobileMenuOpen}
    className="flex flex-col gap-1.5 p-1.5 focus-ring rounded-[var(--radius-sm)]"
    style={{ color: 'var(--color-text-secondary)' }}
  >
    <span className="block w-5 h-0.5 rounded" style={{ background: 'currentColor' }} />
    <span className="block w-5 h-0.5 rounded" style={{ background: 'currentColor' }} />
    <span className="block w-5 h-0.5 rounded" style={{ background: 'currentColor' }} />
  </button>

  <h2 className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>
    Dashboard
  </h2>

  <AvatarMenu profile={profile} onLogout={() => setShowLogout(true)} />
</div>

{/* ── Greeting row ─────────────────────── */}
<div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 animate-fadeUp">
  <div className="min-w-0">
    <h1
      className="text-lg md:text-xl font-semibold truncate"
      style={{ color: 'var(--color-text-primary)' }}
    >
      Hi, {profile?.firstName || 'there'} 👋{' '}
      <span className="font-normal" style={{ color: 'var(--color-text-secondary)' }}>
        Welcome to Hintro
      </span>
    </h1>

    <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
      Ready to make your next call smarter?
    </p>
  </div>

  <button
    className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-[var(--radius-md)] text-white transition-all focus-ring w-fit"
    style={{ background: 'var(--color-text-primary)' }}
    onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
  >
    <Plus size={13} />
    Start New Call
  </button>

  <div className="md:hidden flex items-center border border-[var(--color-border)] rounded-lg overflow-hidden text-xs w-fit">
    <button
      onClick={() => setUserId('u1')}
      className={`px-3 py-1.5 font-medium transition ${
        userId === 'u1'
          ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)]'
          : 'bg-white text-[var(--color-text)] hover:bg-[var(--color-surface-soft)]'
      }`}
    >
      u1 Empty
    </button>

    <button
      onClick={() => setUserId('u2')}
      className={`px-3 py-1.5 font-medium transition ${
        userId === 'u2'
          ? 'bg-black text-white'
          : 'bg-white text-[var(--color-text)] hover:bg-[var(--color-surface-soft)]'
      }`}
    >
      u2 Active
    </button>
  </div>
</div>

        {/* Error */}
        {error && <ErrorBanner message={error} />}

        {/* ── Stat cards ──────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatCard
            icon={<Activity size={16} />}
            label="Total Sessions"
            value={String(totalSessions)}
            numericVal={totalSessions}
            variant="red"
            delay="stagger-1"
          />
          <StatCard
            icon={<Clock size={16} />}
            label="Average Duration"
            value={formatDurationShort(avgDuration)}
            numericVal={null}
            variant="cyan"
            delay="stagger-2"
          />
          <StatCard
            icon={<Zap size={16} />}
            label="AI Used"
            value={aiCount ? `${aiCount} times` : '0'}
            numericVal={aiCount}
            variant="green"
            delay="stagger-3"
          />
          <StatCard
            icon={<CalendarClock size={16} />}
            label="Last Session"
            value={timeAgo(lastSession)}
            numericVal={null}
            variant="purple"
            delay="stagger-4"
          />
        </div>

        {/* ── Recent calls ────────────────────── */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 animate-fadeUp stagger-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Recent calls
            </h2>
            {sessions.length > 0 && (
              <button
                className="text-xs font-medium transition-colors focus-ring rounded"
                style={{ color: 'var(--color-brand)' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                View all
              </button>
            )}
          </div>
          <RecentCalls sessions={sessions} />
        </div>

        {/* ── How it works (empty state only) ─── */}
        {!totalSessions && !error && (
          <div className="mt-6 glass-card p-5 animate-fadeUp stagger-6">
            <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-primary)' }}>
              How it works
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { step: 'STEP 1', title: 'Upload files', desc: 'Add files for the AI to reference during calls.' },
                { step: 'STEP 2', title: 'Start a call',  desc: 'Join a call and let Hintro assist in real-time.' },
                { step: 'STEP 3', title: 'View Insights', desc: 'Review notes and action items after the call.' },
              ].map(({ step, title, desc }) => (
                <div
                  key={step}
                  className="flex flex-col gap-2 p-3 rounded-[var(--radius-md)]"
                  style={{ background: 'var(--color-bg)' }}
                >
                  <span className="text-[10px] font-semibold tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
                    {step}
                  </span>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Logout modal */}
      {showLogout && (
        <LogoutModal
          onCancel={() => setShowLogout(false)}
          onConfirm={() => {
            setShowLogout(false)
            
            alert('Logged out! (Mock)')
          }}
        />
      )}
    </main>
  )
}
