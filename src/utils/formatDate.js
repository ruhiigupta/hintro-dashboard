/**
 * "April 29th" style date label for call grouping headers
 */
export function formatDateLabel(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  const day   = date.getDate()
  const month = date.toLocaleString('en-US', { month: 'long' })
  const suffix = getOrdinal(day)
  return `${month} ${day}${suffix}`
}

/**
 * "11:00 am" style time for call rows
 */
export function formatTime(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

/**
 * "2 days ago" / "Today" / "Yesterday" for stat card Last Session
 */
export function timeAgo(dateString) {
  if (!dateString) return '-'
  const diff  = Date.now() - new Date(dateString).getTime()
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)

  if (mins < 1)   return 'Just now'
  if (mins < 60)  return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days === 1) return 'Yesterday'
  return `${days} days ago`
}

/**
 * Groups an array of call sessions by date label
 * Returns { "April 29th": [...], "April 30th": [...] }
 */
export function groupByDate(sessions = []) {
  return sessions.reduce((acc, session) => {
    const label = formatDateLabel(session.started_at)
    if (!acc[label]) acc[label] = []
    acc[label].push(session)
    return acc
  }, {})
}

function getOrdinal(n) {
  const s = ['th','st','nd','rd']
  const v = n % 100
  return s[(v - 20) % 10] || s[v] || s[0]
}
