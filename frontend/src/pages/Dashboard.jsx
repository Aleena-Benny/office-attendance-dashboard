import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line
} from 'recharts'
import StatCard from '../components/StatCard'
import EmployeeCard from '../components/EmployeeCard'

const STATUS_COLORS = { present: '#10b981', absent: '#ef4444', wfh: '#3b82f6' }

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '10px 14px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 6, color: '#374151' }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ fontSize: 12, color: p.color, margin: '2px 0' }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  )
}

export default function Dashboard({ summary, attendance, weekly, onRefresh }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = attendance.filter(e => {
    const matchStatus = filter === 'all' || e.status === filter
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const pieData = summary ? [
    { name: 'Present', value: summary.present, color: '#10b981' },
    { name: 'WFH', value: summary.wfh, color: '#3b82f6' },
    { name: 'Absent', value: summary.absent, color: '#ef4444' },
  ] : []

  const attendanceRate = summary ? Math.round(((summary.present + summary.wfh) / summary.total) * 100) : 0

  return (
    <div style={{ padding: 32 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1e293b' }}>Attendance Dashboard</h1>
          <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button onClick={onRefresh} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 20px', background: '#6366f1', color: '#fff',
          border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 600
        }}>
          ↻ Refresh
        </button>
      </div>

      {/* Stat Cards */}
      {summary && (
        <div style={{ display: 'flex', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
          <StatCard label="Total Employees" value={summary.total} icon="👤" color="#6366f1" bg="#eef2ff" sub="Registered staff" />
          <StatCard label="Present" value={summary.present} icon="✅" color="#10b981" bg="#ecfdf5" sub={`${Math.round((summary.present/summary.total)*100)}% of total`} />
          <StatCard label="Work From Home" value={summary.wfh} icon="🏠" color="#3b82f6" bg="#eff6ff" sub={`${Math.round((summary.wfh/summary.total)*100)}% of total`} />
          <StatCard label="Absent" value={summary.absent} icon="❌" color="#ef4444" bg="#fef2f2" sub={`${Math.round((summary.absent/summary.total)*100)}% of total`} />
          <StatCard label="Attendance Rate" value={`${attendanceRate}%`} icon="📊" color="#f59e0b" bg="#fffbeb" sub="Present + WFH" />
        </div>
      )}

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        {/* Weekly Bar Chart */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 4 }}>Weekly Trend</h2>
          <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>Last 7 days attendance</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekly} barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="present" name="Present" fill="#10b981" radius={[4,4,0,0]} />
              <Bar dataKey="wfh" name="WFH" fill="#3b82f6" radius={[4,4,0,0]} />
              <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 4 }}>Today's Distribution</h2>
          <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>Attendance breakdown</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width="55%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                  dataKey="value" paddingAngle={3}>
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {pieData.map(d => (
                <div key={d.name} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                      <span style={{ fontSize: 12, color: '#475569' }}>{d.name}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#1e293b' }}>{d.value}</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 3, background: '#f1f5f9', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${summary ? (d.value/summary.total)*100 : 0}%`, background: d.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Employee List */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b' }}>Today's Attendance</h2>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{filtered.length} employees shown</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              placeholder="Search name or department…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                padding: '8px 14px', borderRadius: 8, border: '1px solid #e2e8f0',
                fontSize: 13, outline: 'none', width: 220, color: '#374151'
              }}
            />
            {['all', 'present', 'wfh', 'absent'].map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: '8px 16px', borderRadius: 8, border: '1px solid',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s',
                borderColor: filter === s ? (s === 'all' ? '#6366f1' : s === 'present' ? '#10b981' : s === 'wfh' ? '#3b82f6' : '#ef4444') : '#e2e8f0',
                background: filter === s ? (s === 'all' ? '#eef2ff' : s === 'present' ? '#ecfdf5' : s === 'wfh' ? '#eff6ff' : '#fef2f2') : '#fff',
                color: filter === s ? (s === 'all' ? '#6366f1' : s === 'present' ? '#059669' : s === 'wfh' ? '#2563eb' : '#dc2626') : '#64748b',
              }}>
                {s === 'all' ? 'All' : s === 'wfh' ? 'WFH' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 12 }}>
          {filtered.map((emp, i) => <EmployeeCard key={emp.id} employee={emp} index={i} />)}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 15, fontWeight: 500 }}>No employees found</p>
          </div>
        )}
      </div>
    </div>
  )
}
