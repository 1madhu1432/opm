import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../App'

export default function Layout() {
  const { user, logout } = useAuth()
  const today = new Date().toLocaleDateString('en-IN', { weekday:'short', day:'2-digit', month:'short', year:'numeric' })

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">FO</div>
          <div>
            <div className="sidebar-title">FrontOffice</div>
            <div className="sidebar-subtitle">Hospital Management</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-title">Main</div>
          <NavLink to="/" end className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">📊</span> Dashboard
          </NavLink>

          <div className="nav-section-title">Front Office</div>
          <NavLink to="/registration" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">📋</span> OP Registration
          </NavLink>

          <div className="nav-section-title">Out Patient</div>
          <NavLink to="/doctor-workstation" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">👨‍⚕️</span> Dr. Workstation
          </NavLink>
          <NavLink to="/op-payments" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">💳</span> OP Payments
          </NavLink>

          <div className="nav-section-title">In Patient</div>
          <NavLink to="/ip-registration" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">🏥</span> IP Admissions
          </NavLink>
          <NavLink to="/ip-billing" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">🧾</span> IP Billing
          </NavLink>

          <div className="nav-section-title">Diagnostics</div>
          <NavLink to="/lab-services" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">🔬</span> Lab Services
          </NavLink>

          <div className="nav-section-title">Analytics & Setup</div>
          <NavLink to="/reports" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">📈</span> Reports
          </NavLink>
          <NavLink to="/master-data" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">⚙️</span> Master Data
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
            <div style={{flex:1}}>
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-role">{user?.role}</div>
            </div>
            <button className="btn btn-ghost btn-icon" onClick={logout} title="Logout" style={{fontSize:'16px'}}>🚪</button>
          </div>
        </div>
      </aside>

      {/* Header */}
      <header className="header">
        <div className="header-title">Hospital Management System</div>
        <div className="header-actions">
          <span className="header-date">📅 {today}</span>
          <span className="header-date">👤 {user?.name}</span>
          <span className="header-date">🕐 {user?.loginTime}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
