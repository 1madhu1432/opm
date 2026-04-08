import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Registration from './pages/Registration'
import OPPayments from './pages/OPPayments'
import IPRegistration from './pages/IPRegistration'
import LabServices from './pages/LabServices'
import Reports from './pages/Reports'
import DoctorWorkStation from './pages/DoctorWorkStation'
import IPBilling from './pages/IPBilling'
import MasterData from './pages/MasterData'
import Layout from './components/Layout'
import './index.css'

export const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const [user, setUser] = useState(null)

  const login = (username) => {
    setUser({ name: username, role: 'Front Office', loginTime: new Date().toLocaleTimeString() })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="registration" element={<Registration />} />
            <Route path="op-payments" element={<OPPayments />} />
            <Route path="ip-registration" element={<IPRegistration />} />
            <Route path="ip-billing" element={<IPBilling />} />
            <Route path="doctor-workstation" element={<DoctorWorkStation />} />
            <Route path="lab-services" element={<LabServices />} />
            <Route path="reports" element={<Reports />} />
            <Route path="master-data" element={<MasterData />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}
