import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import EmployeeList from './pages/EmployeeList'
import DepartmentView from './pages/DepartmentView'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [summary, setSummary] = useState(null)
  const [attendance, setAttendance] = useState([])
  const [weekly, setWeekly] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [sumRes, attRes, weekRes, deptRes] = await Promise.all([
        fetch('/api/attendance/summary'),
        fetch('/api/attendance/today'),
        fetch('/api/attendance/weekly'),
        fetch('/api/attendance/departments'),
      ])
      setSummary(await sumRes.json())
      setAttendance(await attRes.json())
      setWeekly(await weekRes.json())
      setDepartments(await deptRes.json())
    } catch (err) {
      console.error('Failed to fetch data:', err)
    }
    setLoading(false)
  }

  const pages = { dashboard: Dashboard, employees: EmployeeList, departments: DepartmentView }
  const PageComponent = pages[activePage]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} summary={summary} />
      <main style={{ flex: 1, overflow: 'auto' }}>
        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="spinner" style={{
                width: 48, height: 48, border: '4px solid #e2e8f0',
                borderTopColor: '#6366f1', borderRadius: '50%',
                animation: 'spin 0.8s linear infinite', margin: '0 auto 16px'
              }} />
              <p style={{ color: '#64748b', fontSize: 14 }}>Loading attendance data…</p>
            </div>
          </div>
        ) : (
          <PageComponent
            summary={summary}
            attendance={attendance}
            weekly={weekly}
            departments={departments}
            onRefresh={fetchAll}
          />
        )}
      </main>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
