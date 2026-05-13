/**
 * Converts seconds → human readable string matching Figma design
 * e.g. 862 → "14m 22sec"  |  45 → "45sec"  |  0 → "0"
 */
export function formatDuration(seconds = 0) {
  if (!seconds || seconds <= 0) return '0'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m === 0) return `${s}sec`
  if (s === 0) return `${m}m`
  return `${m}m ${s}sec`
}

/**
 * Formats duration as a short label for stat card display
 */
export function formatDurationShort(seconds = 0) {
  if (!seconds || seconds <= 0) return '0'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}h ${m}m`
  if (m > 0 && s > 0) return `${m}m ${s}sec`
  if (m > 0) return `${m}m`
  return `${s}sec`
}
