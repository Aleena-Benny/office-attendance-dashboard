const STATUS_CONFIG = {
  present: { label: 'Present', color: '#059669', bg: '#ecfdf5', dot: '#10b981' },
  absent: { label: 'Absent', color: '#dc2626', bg: '#fef2f2', dot: '#ef4444' },
  wfh: { label: 'Work From Home', color: '#2563eb', bg: '#eff6ff', dot: '#3b82f6' },
}

const AVATAR_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b', '#10b981', '#3b82f6'
]

export default function EmployeeCard({ employee, index }) {
  const cfg = STATUS_CONFIG[employee.status]
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length]

  return (
    <div style={{
      background: '#fff', borderRadius: 12, padding: '16px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      display: 'flex', alignItems: 'center', gap: 14,
      transition: 'box-shadow 0.15s', cursor: 'default',
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'}
    >
      {/* Avatar */}
      <div style={{
        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
        background: avatarColor, display: 'flex', alignItems: 'center',
        justifyContent: 'center', color: '#fff', fontSize: 14, fontWeight: 700,
      }}>{employee.avatar}</div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {employee.name}
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{employee.role}</div>
        <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 1 }}>{employee.department}</div>
      </div>

      {/* Status + time */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
          color: cfg.color, background: cfg.bg,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, display: 'inline-block' }} />
          {cfg.label}
        </span>
        {employee.checkIn && (
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>
            In: {employee.checkIn} {employee.checkOut ? `· Out: ${employee.checkOut}` : ''}
          </div>
        )}
      </div>
    </div>
  )
}
