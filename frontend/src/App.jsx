import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import EmployeeList from './pages/EmployeeList'
import DepartmentView from './pages/DepartmentView'
import { summary, attendance, weekly, departments } from './data'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')

  const pages = { dashboard: Dashboard, employees: EmployeeList, departments: DepartmentView }
  const PageComponent = pages[activePage]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} summary={summary} />
      <main style={{ flex: 1, overflow: 'auto' }}>
        <PageComponent
          summary={summary}
          attendance={attendance}
          weekly={weekly}
          departments={departments}
          onRefresh={() => window.location.reload()}
        />
      </main>
    </div>
  )
}
