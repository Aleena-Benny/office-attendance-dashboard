import { useState } from 'react'

const STATUS_CONFIG = {
  present: { label: 'Present', color: '#059669', bg: '#ecfdf5', dot: '#10b981' },
  absent: { label: 'Absent', color: '#dc2626', bg: '#fef2f2', dot: '#ef4444' },
  wfh: { label: 'Work From Home', color: '#2563eb', bg: '#eff6ff', dot: '#3b82f6' },
}

const AVATAR_COLORS = ['#6366f1','#8b5cf6','#ec4899','#14b8a6','#f59e0b','#10b981','#3b82f6']

export default function EmployeeList({ attendance }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [deptFilter, setDeptFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const departments = ['all', ...new Set(attendance.map(e => e.department))]

  const filtered = attendance.filter(e => {
    const ms = statusFilter === 'all' || e.status === statusFilter
    const md = deptFilter === 'all' || e.department === deptFilter
    const mq = e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase())
    return ms && md && mq
  })

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1e293b' }}>Employee Attendance</h1>
        <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Detailed view of all employee records</p>
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 20, marginBottom: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.06)', display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          placeholder="Search name or role…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '9px 14px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13, outline: 'none', width: 240, color: '#374151' }}
        />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          style={{ padding: '9px 14px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13, color: '#374151', background: '#fff', cursor: 'pointer' }}>
          <option value="all">All Statuses</option>
          <option value="present">Present</option>
          <option value="wfh">Work From Home</option>
          <option value="absent">Absent</option>
        </select>
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
          style={{ padding: '9px 14px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13, color: '#374151', background: '#fff', cursor: 'pointer' }}>
          {departments.map(d => <option key={d} value={d}>{d === 'all' ? 'All Departments' : d}</option>)}
        </select>
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#64748b' }}>{filtered.length} records</span>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              {['Employee', 'Department', 'Role', 'Status', 'Check In', 'Check Out', 'Notes'].map(h => (
                <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid #f1f5f9' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp, i) => {
              const cfg = STATUS_CONFIG[emp.status]
              const color = AVATAR_COLORS[i % AVATAR_COLORS.length]
              return (
                <tr key={emp.id}
                  onClick={() => setSelected(selected?.id === emp.id ? null : emp)}
                  style={{ borderBottom: '1px solid #f8fafc', cursor: 'pointer', background: selected?.id === emp.id ? '#f8f9ff' : '#fff', transition: 'background 0.1s' }}
                  onMouseEnter={e => { if (selected?.id !== emp.id) e.currentTarget.style.background = '#fafafa' }}
                  onMouseLeave={e => { if (selected?.id !== emp.id) e.currentTarget.style.background = '#fff' }}
                >
                  <td style={{ padding: '14px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{emp.avatar}</div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>{emp.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: '#64748b' }}>{emp.department}</td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: '#64748b' }}>{emp.role}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, color: cfg.color, background: cfg.bg }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, display: 'inline-block' }} />
                      {cfg.label}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: emp.checkIn ? '#374151' : '#cbd5e1' }}>{emp.checkIn || '—'}</td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: emp.checkOut ? '#374151' : '#cbd5e1' }}>{emp.checkOut || '—'}</td>
                  <td style={{ padding: '14px 20px', fontSize: 12, color: '#94a3b8' }}>{emp.notes || '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
            <p style={{ fontSize: 15, fontWeight: 500 }}>No records found</p>
          </div>
        )}
      </div>
    </div>
  )
}
