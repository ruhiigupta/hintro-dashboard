import { useEffect, useState } from 'react'

function useCountUp(value, duration = 700) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (typeof value !== 'number') return

    let startTime = null
    const startValue = 0
    const endValue = value

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime

      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const currentValue = Math.round(
        startValue + (endValue - startValue) * easedProgress
      )

      setDisplayValue(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [value, duration])

  return displayValue
}

const StatCard = ({ icon, label, value, numericVal, variant = 'red', delay = '' }) => {
  const animatedValue = useCountUp(numericVal ?? 0)

  const variantMap = {
    red: {
      bg: 'var(--color-card-red-bg)',
      color: 'var(--color-card-red)',
    },
    cyan: {
      bg: 'var(--color-card-cyan-bg)',
      color: 'var(--color-card-cyan)',
    },
    green: {
      bg: 'var(--color-card-green-bg)',
      color: 'var(--color-card-green)',
    },
    purple: {
      bg: 'var(--color-card-purple-bg)',
      color: 'var(--color-card-purple)',
    },
  }

  const selected = variantMap[variant] || variantMap.red

  const displayValue =
    typeof numericVal === 'number' && !String(value).includes('times')
      ? animatedValue
      : typeof numericVal === 'number' && String(value).includes('times')
        ? `${animatedValue} times`
        : value

  return (
    <div
      className={`bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl px-5 py-4 flex items-center gap-4 min-h-[82px] transition ${delay}`}
    >
      <div
        className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: selected.bg,
          color: selected.color,
        }}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--color-text)] leading-tight">
          {label}
        </p>

        <p className="text-xl font-bold text-[var(--color-text)] mt-1 leading-none">
          {displayValue}
        </p>
      </div>
    </div>
  )
}

export default StatCard