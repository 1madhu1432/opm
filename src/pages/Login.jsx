import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../App'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!username.trim()) { setError('Enter User Name to Login'); return }
    if (!password.trim()) { setError('Enter Password to Login'); return }
    setLoading(true)
    setTimeout(() => {
      login(username)
      navigate('/')
    }, 800)
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">🏥</div>
          <h1 className="login-title">FrontOffice</h1>
          <p className="login-desc">Hospital Management System — Login</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">User Name</label>
            <input
              className="form-input"
              type="text"
              placeholder="Enter your user name"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {error && <div style={{color:'var(--danger)', fontSize:'13px', textAlign:'center'}}>{error}</div>}

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? '⏳ Logging in...' : '🔐 Login'}
          </button>
        </form>

        <div className="login-footer">
          Ver. 25.12.1 • FrontOffice © 2026
        </div>
      </div>
    </div>
  )
}
