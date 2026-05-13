import { Calendar, MoreVertical } from 'lucide-react'
import { formatTime, formatDateLabel } from '../utils/formatDate'

function groupCallsByDate(sessions = []) {
  return sessions.reduce((groups, session) => {
    const date = formatDateLabel(session.started_at)

    if (!groups[date]) {
      groups[date] = []
    }

    groups[date].push(session)

    return groups
  }, {})
}

function EmptyRecentCalls() {
  return (
    <div className="min-h-[210px] flex flex-col items-center justify-center text-center px-6">
      <div className="h-10 w-10 rounded-xl bg-[var(--color-sidebar-active-bg)] flex items-center justify-center mb-3">
        <Calendar size={20} className="text-[var(--color-sidebar-active-text)]" />
      </div>

      <h3 className="text-sm font-semibold text-[var(--color-text)]">
        No Recent Calls
      </h3>

      <p className="text-xs text-[var(--color-muted)] max-w-[330px] mt-2 leading-relaxed">
        Connect your Google Calendar to see upcoming meetings, get reminders,
        and join calls directly from Hintro.
      </p>

      <button className="mt-4 border border-[var(--color-border)] rounded-md px-4 py-2 text-xs font-medium hover:bg-[var(--color-surface-soft)] transition">
        Start a Call
      </button>
    </div>
  )
}

export default function RecentCalls({ sessions = [] }) {
  if (!sessions || sessions.length === 0) {
    return <EmptyRecentCalls />
  }

  const groupedCalls = groupCallsByDate(sessions.slice(0, 4))

  return (
    <div className="max-w-[620px] mx-auto py-2">
      {Object.entries(groupedCalls).map(([date, calls]) => (
        <div key={date} className="mb-5 last:mb-0">
          <p className="text-xs text-[var(--color-muted)] mb-3">
            {date}
          </p>

          <div className="space-y-3">
            {calls.map((call) => (
              <div
                key={call._id}
                className="grid grid-cols-[36px_1fr_auto_24px] items-center gap-3 group"
              >
                <div className="h-8 w-8 rounded-md bg-purple-600 text-white flex items-center justify-center text-xs font-semibold">
                  {call.client?.[0] || 'K'}
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--color-text)] truncate">
                    {call.description || 'Design Call'}
                  </p>

                  <p className="text-xs text-[var(--color-muted)]">
                    👥👥
                  </p>
                </div>

                <p className="text-xs text-[var(--color-text)] whitespace-nowrap">
                  {formatTime(call.started_at)}
                </p>

                <button className="opacity-70 md:opacity-0 md:group-hover:opacity-100 transition">
                  <MoreVertical size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}