function Bone({ className = '', style = {} }) {
  return <div className={`skeleton ${className}`} style={style} />
}

export function StatCardSkeleton() {
  return (
    <div
      className="glass-card flex items-center gap-3 p-4"
      style={{ flex: '1 1 0' }}
    >
      <Bone style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', flexShrink: 0 }} />
      <div className="flex-1">
        <Bone style={{ width: '60%', height: 11, marginBottom: 8 }} />
        <Bone style={{ width: '40%', height: 22 }} />
      </div>
    </div>
  )
}

export function CallRowSkeleton() {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5">
      <Bone style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', flexShrink: 0 }} />
      <div className="flex-1">
        <Bone style={{ width: '55%', height: 12, marginBottom: 6 }} />
        <Bone style={{ width: '30%', height: 10 }} />
      </div>
      <Bone style={{ width: 50, height: 11 }} />
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="flex-1 p-5 md:p-8 overflow-y-auto">
      {/* Header skeleton */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Bone style={{ width: 280, height: 22, marginBottom: 8 }} />
          <Bone style={{ width: 200, height: 13 }} />
        </div>
        <div className="flex items-center gap-3">
          <Bone style={{ width: 120, height: 32, borderRadius: 'var(--radius-md)' }} />
          <Bone style={{ width: 32, height: 32, borderRadius: '50%' }} />
          <Bone style={{ width: 110, height: 32, borderRadius: 'var(--radius-md)' }} />
        </div>
      </div>

      {/* Stat cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)}
      </div>

      {/* Recent calls skeleton */}
      <div className="glass-card p-4">
        <Bone style={{ width: 100, height: 14, marginBottom: 16 }} />
        {[...Array(4)].map((_, i) => <CallRowSkeleton key={i} />)}
      </div>
    </div>
  )
}
