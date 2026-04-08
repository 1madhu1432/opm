import { useAuth } from '../App'

const recentPatients = [
  { id: 'OP240001', name: 'Ramesh Kumar', age: 45, gender: 'Male', doctor: 'Dr. Suresh Reddy', dept: 'General Medicine', time: '09:15 AM', amount: 500, status: 'Paid' },
  { id: 'OP240002', name: 'Lakshmi Devi', age: 32, gender: 'Female', doctor: 'Dr. Priya Sharma', dept: 'Gynecology', time: '09:30 AM', amount: 700, status: 'Paid' },
  { id: 'OP240003', name: 'Venkat Rao', age: 58, gender: 'Male', doctor: 'Dr. Anil Kumar', dept: 'Cardiology', time: '09:45 AM', amount: 1000, status: 'Due' },
  { id: 'OP240004', name: 'Sita Kumari', age: 27, gender: 'Female', doctor: 'Dr. Kavitha N', dept: 'Dermatology', time: '10:00 AM', amount: 600, status: 'Paid' },
  { id: 'OP240005', name: 'Naresh Babu', age: 65, gender: 'Male', doctor: 'Dr. Rajesh Gupta', dept: 'Orthopedics', time: '10:20 AM', amount: 800, status: 'Due' },
  { id: 'OP240006', name: 'Prasad Reddy', age: 40, gender: 'Male', doctor: 'Dr. Suresh Reddy', dept: 'General Medicine', time: '10:45 AM', amount: 500, status: 'Paid' },
]

const activities = [
  { color: 'blue', text: 'New patient Ramesh Kumar registered — OP240001', time: '2 min ago' },
  { color: 'green', text: 'Payment ₹700 received from Lakshmi Devi', time: '8 min ago' },
  { color: 'purple', text: 'IP Admission: Bed 301-A allocated to Krishna Murthy', time: '15 min ago' },
  { color: 'orange', text: 'Lab Report pending for OP240003 (CBC, LFT)', time: '22 min ago' },
  { color: 'green', text: 'IP Advance ₹25,000 received — IP2400012', time: '35 min ago' },
  { color: 'blue', text: 'Dr. Priya Sharma schedule updated for tomorrow', time: '1 hr ago' },
]

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome, {user?.name} 👋</h1>
          <p className="page-desc">Here's your hospital overview for today</p>
        </div>
        <div className="btn-group">
          <button className="btn btn-ghost">📥 Export Report</button>
          <button className="btn btn-primary">➕ New Registration</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">👥</div>
          <div>
            <div className="stat-value">148</div>
            <div className="stat-label">Today's OP Registrations</div>
            <div className="stat-change up">↑ 12% from yesterday</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">💰</div>
          <div>
            <div className="stat-value">₹2.4L</div>
            <div className="stat-label">Today's Collection</div>
            <div className="stat-change up">↑ 8% from yesterday</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">🛏️</div>
          <div>
            <div className="stat-value">67</div>
            <div className="stat-label">Active IP Admissions</div>
            <div className="stat-change down">↓ 3 discharged today</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">⏳</div>
          <div>
            <div className="stat-value">₹1.8L</div>
            <div className="stat-label">Pending Dues</div>
            <div className="stat-change down">↓ 5% from last week</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">🔬</div>
          <div>
            <div className="stat-value">34</div>
            <div className="stat-label">Lab Tests Pending</div>
            <div className="stat-change up">↑ 6 new today</div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid-2">
        {/* Recent Registrations */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Registrations</div>
              <div className="card-subtitle">Today's OP patients</div>
            </div>
            <button className="btn btn-ghost" style={{fontSize:'12px'}}>View All →</button>
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>OP No</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentPatients.map(p => (
                  <tr key={p.id}>
                    <td style={{fontWeight:600, color:'var(--primary-light)'}}>{p.id}</td>
                    <td>
                      <div style={{fontWeight:500}}>{p.name}</div>
                      <div style={{fontSize:'11px', color:'var(--text-muted)'}}>{p.age}Y / {p.gender}</div>
                    </td>
                    <td>
                      <div>{p.doctor}</div>
                      <div style={{fontSize:'11px', color:'var(--text-muted)'}}>{p.dept}</div>
                    </td>
                    <td style={{fontWeight:600}}>₹{p.amount}</td>
                    <td>
                      <span className={`badge ${p.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Activity Feed</div>
              <div className="card-subtitle">Latest hospital activities</div>
            </div>
          </div>
          {activities.map((a, i) => (
            <div className="activity-item" key={i}>
              <div className={`activity-dot ${a.color}`}></div>
              <div>
                <div className="activity-text">{a.text}</div>
                <div className="activity-time">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
