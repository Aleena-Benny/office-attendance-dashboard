const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'employees', label: 'Employees', icon: '👥' },
  { id: 'departments', label: 'Departments', icon: '🏢' },
]

export default function Sidebar({ activePage, setActivePage, summary }) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <aside style={{
      width: 260, background: 'linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)',
      color: '#fff', display: 'flex', flexDirection: 'column', padding: '0',
      position: 'sticky', top: 0, height: '100vh', flexShrink: 0
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'linear-gradient(135deg, #818cf8, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 700
          }}>O</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 0.3 }}>OfficePulse</div>
            <div style={{ fontSize: 11, color: '#a5b4fc', marginTop: 1 }}>Attendance System</div>
          </div>
        </div>
      </div>

      {/* Date */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ fontSize: 11, color: '#818cf8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>Today</div>
        <div style={{ fontSize: 12, color: '#c7d2fe' }}>{today}</div>
      </div>

      {/* Quick stats */}
      {summary && (
        <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: 11, color: '#818cf8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>Today's Overview</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'Present', value: summary.present, color: '#34d399' },
              { label: 'Work From Home', value: summary.wfh, color: '#60a5fa' },
              { label: 'Absent', value: summary.absent, color: '#f87171' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                  <span style={{ fontSize: 12, color: '#c7d2fe' }}>{s.label}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: s.color }}>{s.value}</span>
              </div>
            ))}
          </div>
          {/* Progress bar */}
          <div style={{ marginTop: 12, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.1)', overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: `${(summary.present / summary.total) * 100}%`, background: '#34d399' }} />
            <div style={{ width: `${(summary.wfh / summary.total) * 100}%`, background: '#60a5fa' }} />
            <div style={{ width: `${(summary.absent / summary.total) * 100}%`, background: '#f87171' }} />
          </div>
          <div style={{ fontSize: 11, color: '#818cf8', marginTop: 6, textAlign: 'right' }}>{summary.total} total employees</div>
        </div>
      )}

      {/* Nav */}
      <nav style={{ padding: '16px 12px', flex: 1 }}>
        <div style={{ fontSize: 11, color: '#818cf8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8, paddingLeft: 12 }}>Navigation</div>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActivePage(item.id)} style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: activePage === item.id ? 'rgba(99,102,241,0.4)' : 'transparent',
            color: activePage === item.id ? '#fff' : '#a5b4fc',
            fontSize: 14, fontWeight: activePage === item.id ? 600 : 400,
            marginBottom: 4, transition: 'all 0.15s', textAlign: 'left',
            borderLeft: activePage === item.id ? '3px solid #818cf8' : '3px solid transparent',
          }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, #818cf8, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700
          }}>A</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Admin</div>
            <div style={{ fontSize: 11, color: '#818cf8' }}>HR Manager</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
