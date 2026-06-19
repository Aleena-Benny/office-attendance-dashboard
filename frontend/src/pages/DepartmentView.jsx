import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'

const DEPT_COLORS = ['#6366f1','#10b981','#f59e0b','#3b82f6','#ec4899','#14b8a6']

export default function DepartmentView({ departments, attendance }) {
  const deptAttendance = {}
  attendance.forEach(e => {
    if (!deptAttendance[e.department]) deptAttendance[e.department] = []
    deptAttendance[e.department].push(e)
  })

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1e293b' }}>Department Overview</h1>
        <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Attendance breakdown by department</p>
      </div>

      {/* Department Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20, marginBottom: 28 }}>
        {departments.map((dept, i) => {
          const color = DEPT_COLORS[i % DEPT_COLORS.length]
          const rate = Math.round(((dept.present + dept.wfh) / dept.total) * 100)
          const emps = deptAttendance[dept.department] || []
          return (
            <div key={dept.department} style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
              {/* Header */}
              <div style={{ background: `linear-gradient(135deg, ${color}22, ${color}11)`, borderTop: `4px solid ${color}`, padding: '20px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b' }}>{dept.department}</h3>
                    <p style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{dept.total} employees</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: color }}>{rate}%</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>attendance</div>
                  </div>
                </div>
                {/* Mini progress */}
                <div style={{ marginTop: 14, height: 8, borderRadius: 4, background: 'rgba(0,0,0,0.06)', overflow: 'hidden', display: 'flex' }}>
                  <div style={{ width: `${(dept.present/dept.total)*100}%`, background: '#10b981' }} />
                  <div style={{ width: `${(dept.wfh/dept.total)*100}%`, background: '#3b82f6' }} />
                  <div style={{ width: `${(dept.absent/dept.total)*100}%`, background: '#ef4444' }} />
                </div>
                <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                  {[['Present', dept.present, '#059669'], ['WFH', dept.wfh, '#2563eb'], ['Absent', dept.absent, '#dc2626']].map(([l, v, c]) => (
                    <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                      <span style={{ fontSize: 11, color: '#64748b' }}>{l}: <strong style={{ color: '#374151' }}>{v}</strong></span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Employee list */}
              <div style={{ padding: '14px 24px 20px' }}>
                <p style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10 }}>Employees</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {emps.map((e, idx) => {
                    const statusColors = { present: '#10b981', wfh: '#3b82f6', absent: '#ef4444' }
                    const statusBg = { present: '#ecfdf5', wfh: '#eff6ff', absent: '#fef2f2' }
                    return (
                      <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 28, height: 28, borderRadius: 8, background: color + '33', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: color }}>{e.avatar}</div>
                          <span style={{ fontSize: 12, color: '#374151' }}>{e.name}</span>
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 12, color: statusColors[e.status], background: statusBg[e.status] }}>
                          {e.status === 'wfh' ? 'WFH' : e.status.charAt(0).toUpperCase() + e.status.slice(1)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Department Bar Chart */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 4 }}>Department Comparison</h2>
        <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>Present vs WFH vs Absent by department</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={departments} barSize={18}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="department" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="present" name="Present" fill="#10b981" radius={[4,4,0,0]} />
            <Bar dataKey="wfh" name="WFH" fill="#3b82f6" radius={[4,4,0,0]} />
            <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
