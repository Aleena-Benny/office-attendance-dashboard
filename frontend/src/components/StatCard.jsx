export default function StatCard({ label, value, icon, color, bg, sub }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: '24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
      borderTop: `4px solid ${color}`, flex: 1, minWidth: 160,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: 13, color: '#64748b', fontWeight: 500, marginBottom: 8 }}>{label}</p>
          <p style={{ fontSize: 36, fontWeight: 700, color: '#1e293b', lineHeight: 1 }}>{value}</p>
          {sub && <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 6 }}>{sub}</p>}
        </div>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: bg, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 22
        }}>{icon}</div>
      </div>
    </div>
  )
}
