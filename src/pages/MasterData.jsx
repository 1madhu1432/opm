import { useState } from 'react'

const masterTabs = [
  { id:'doctors', label:'👨‍⚕️ Manage Doctors' },
  { id:'wards', label:'🛏️ Wards & Beds' },
  { id:'departments', label:'🏥 Departments' },
  { id:'services', label:'💉 Service Pricing' }
]

const mockData = {
  doctors: [
    { id:1, name:'Dr. Suresh Reddy', dept:'General Medicine', type:'Consultant', consultation:500 },
    { id:2, name:'Dr. Priya Sharma', dept:'Gynecology', type:'Consultant', consultation:700 },
    { id:3, name:'Dr. Anil Kumar', dept:'Cardiology', type:'Specialist', consultation:1000 },
    { id:4, name:'Dr. Rajesh Gupta', dept:'Orthopedics', type:'Surgeon', consultation:800 }
  ],
  wards: [
    { id:1, name:'General Ward', totalBeds:20, pricePerDay:1500, type:'Non-AC' },
    { id:2, name:'Semi-Private', totalBeds:10, pricePerDay:3000, type:'AC' },
    { id:3, name:'Private Room', totalBeds:5, pricePerDay:5000, type:'AC' },
    { id:4, name:'ICU', totalBeds:12, pricePerDay:8000, type:'Critical Care' }
  ]
}

export default function MasterData() {
  const [tab, setTab] = useState('doctors')

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Master Data Configuration</h1>
          <p className="page-desc">Admin panel for managing hospital base settings</p>
        </div>
        <div className="btn-group">
          <button className="btn btn-primary">➕ Add New Record</button>
        </div>
      </div>

      <div style={{display:'flex', gap:20, alignItems:'flex-start'}}>
        
        {/* Sidebar Nav */}
        <div className="card" style={{width: 260, flexShrink: 0, padding: 12}}>
          <div className="nav-section-title">Configuration Tables</div>
          {masterTabs.map(t => (
            <div 
              key={t.id} 
              onClick={() => setTab(t.id)}
              className={`nav-item ${tab === t.id ? 'active' : ''}`}
            >
              {t.label}
            </div>
          ))}
        </div>

        {/* Dynamic Content Area */}
        <div className="card" style={{flex: 1}}>
          <div className="card-header">
            <div className="card-title">{masterTabs.find(t=>t.id===tab)?.label} Setup</div>
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input className="form-input" placeholder="Search..." style={{paddingLeft:38}} />
            </div>
          </div>

          <div className="table-container">
            <table className="data-table">
              {tab === 'doctors' && (
                <>
                  <thead>
                    <tr><th>Doctor Name</th><th>Department</th><th>Type</th><th>OP Fee</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {mockData.doctors.map(d => (
                      <tr key={d.id}>
                        <td style={{fontWeight:500}}>{d.name}</td>
                        <td className="text-muted">{d.dept}</td>
                        <td><span className="badge badge-info">{d.type}</span></td>
                        <td style={{fontWeight:600}}>₹{d.consultation}</td>
                        <td>
                          <button className="btn btn-ghost btn-icon" style={{fontSize:12}}>✏️</button>
                          <button className="btn btn-ghost btn-icon" style={{fontSize:12, color:'var(--danger)'}}>🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {tab === 'wards' && (
                <>
                  <thead>
                    <tr><th>Ward / Room Name</th><th>Type</th><th>Total Beds</th><th>Per Day Rent</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {mockData.wards.map(w => (
                      <tr key={w.id}>
                        <td style={{fontWeight:500}}>{w.name}</td>
                        <td><span className="badge badge-purple">{w.type}</span></td>
                        <td>{w.totalBeds}</td>
                        <td style={{fontWeight:600}}>₹{w.pricePerDay}</td>
                        <td>
                          <button className="btn btn-ghost btn-icon" style={{fontSize:12}}>✏️</button>
                          <button className="btn btn-ghost btn-icon" style={{fontSize:12, color:'var(--danger)'}}>🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {(tab === 'departments' || tab === 'services') && (
                <tbody>
                  <tr>
                    <td className="text-center text-muted" style={{padding:60}}>
                      <div style={{fontSize:40, marginBottom:16}}>🚧</div>
                      <h3>Under Construction</h3>
                      <p>This module is planned for a future update.</p>
                    </td>
                  </tr>
                </tbody>
              )}

            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
