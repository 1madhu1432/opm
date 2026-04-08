import { useState } from 'react'

const doctors = ['Dr. Suresh Reddy','Dr. Anil Kumar','Dr. Rajesh Gupta','Dr. Mohan Rao','Dr. Srinivas']
const wards = ['General Ward','Semi-Private','Private','Deluxe','ICU','NICU','PICU','Labour Ward']
const rooms = { 'General Ward':['GW-101','GW-102','GW-103','GW-104'], 'Semi-Private':['SP-201','SP-202','SP-203'], 'Private':['PV-301','PV-302'], 'Deluxe':['DX-401','DX-402'], 'ICU':['ICU-01','ICU-02','ICU-03'], 'NICU':['NICU-01','NICU-02'], 'PICU':['PICU-01'], 'Labour Ward':['LW-01','LW-02'] }
const admissionTypes = ['Emergency','Elective','Referral','MLC']

const currentAdmissions = [
  { ipNo:'IP240001', patient:'Krishna Murthy', age:'62Y/M', ward:'ICU', bed:'ICU-02', doctor:'Dr. Anil Kumar', admDate:'08-Apr-2026', advance:50000, status:'Critical' },
  { ipNo:'IP240002', patient:'Padma Lakshmi', age:'28Y/F', ward:'Labour Ward', bed:'LW-01', doctor:'Dr. Priya Sharma', admDate:'07-Apr-2026', advance:25000, status:'Stable' },
  { ipNo:'IP240003', patient:'Raju Naidu', age:'55Y/M', ward:'General Ward', bed:'GW-101', doctor:'Dr. Suresh Reddy', admDate:'06-Apr-2026', advance:10000, status:'Stable' },
  { ipNo:'IP240004', patient:'Manga Devi', age:'70Y/F', ward:'Private', bed:'PV-301', doctor:'Dr. Rajesh Gupta', admDate:'07-Apr-2026', advance:30000, status:'Recovering' },
]

export default function IPRegistration() {
  const [tab, setTab] = useState('admit')
  const [form, setForm] = useState({ patName:'', age:'', gender:'Male', phone:'', address:'', doctor:'', ward:'General Ward', bed:'', admType:'Elective', advance:0, attName:'', attPhone:'' })
  const [saved, setSaved] = useState(false)

  const handleChange = (f, v) => setForm(prev => ({ ...prev, [f]: v }))

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.patName) { alert('Enter Patient Name'); return }
    if (!form.doctor) { alert('Select Doctor'); return }
    setSaved(true)
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">In-Patient Management</h1>
          <p className="page-desc">Admissions, bed allocation, and IP tracking</p>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'admit' ? 'active' : ''}`} onClick={() => setTab('admit')}>🏥 New Admission</button>
        <button className={`tab ${tab === 'current' ? 'active' : ''}`} onClick={() => setTab('current')}>📋 Current Admissions</button>
        <button className={`tab ${tab === 'beds' ? 'active' : ''}`} onClick={() => setTab('beds')}>🛏️ Bed Availability</button>
      </div>

      {tab === 'admit' && (
        <>
          {saved && (
            <div className="card mb-4" style={{borderColor:'var(--success)', background:'rgba(16,185,129,0.08)'}}>
              <div style={{display:'flex', alignItems:'center', gap:16}}>
                <span style={{fontSize:32}}>✅</span>
                <div>
                  <div style={{fontWeight:700, color:'var(--success)'}}>IP Admission Successful!</div>
                  <div className="text-muted" style={{fontSize:13}}>IP No: <strong className="text-primary">IP{Math.floor(Math.random()*90000+10000)}</strong> | Ward: {form.ward} | Bed: {form.bed} | Advance: ₹{form.advance}</div>
                </div>
              </div>
            </div>
          )}
          <form onSubmit={handleSave}>
            <div className="grid-2">
              <div className="card">
                <div className="form-section-title">👤 Patient Details</div>
                <div className="form-grid">
                  <div className="form-group" style={{gridColumn:'1/-1'}}>
                    <label className="form-label">Patient Name <span className="required">*</span></label>
                    <input className="form-input" placeholder="Full name" value={form.patName} onChange={e => handleChange('patName', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Age</label>
                    <input className="form-input" type="number" value={form.age} onChange={e => handleChange('age', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <select className="form-select" value={form.gender} onChange={e => handleChange('gender', e.target.value)}>
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => handleChange('phone', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Address</label><input className="form-input" value={form.address} onChange={e => handleChange('address', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Attendant Name</label><input className="form-input" value={form.attName} onChange={e => handleChange('attName', e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Attendant Phone</label><input className="form-input" value={form.attPhone} onChange={e => handleChange('attPhone', e.target.value)} /></div>
                </div>
              </div>
              <div>
                <div className="card mb-4">
                  <div className="form-section-title">🩺 Admission Details</div>
                  <div className="form-grid">
                    <div className="form-group" style={{gridColumn:'1/-1'}}>
                      <label className="form-label">Doctor <span className="required">*</span></label>
                      <select className="form-select" value={form.doctor} onChange={e => handleChange('doctor', e.target.value)}>
                        <option value="">-- Select --</option>
                        {doctors.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Ward Type</label>
                      <select className="form-select" value={form.ward} onChange={e => { handleChange('ward', e.target.value); handleChange('bed', '') }}>
                        {wards.map(w => <option key={w}>{w}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Bed No</label>
                      <select className="form-select" value={form.bed} onChange={e => handleChange('bed', e.target.value)}>
                        <option value="">-- Select Bed --</option>
                        {(rooms[form.ward] || []).map(b => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Admission Type</label>
                      <select className="form-select" value={form.admType} onChange={e => handleChange('admType', e.target.value)}>
                        {admissionTypes.map(a => <option key={a}>{a}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Advance (₹)</label>
                      <input className="form-input" type="number" value={form.advance} onChange={e => handleChange('advance', e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="btn-group">
                  <button className="btn btn-primary" type="submit">💾 Admit Patient</button>
                  <button className="btn btn-ghost" type="button">🖨️ Print Slip</button>
                </div>
              </div>
            </div>
          </form>
        </>
      )}

      {tab === 'current' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Current IP Admissions ({currentAdmissions.length})</div></div>
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>IP No</th><th>Patient</th><th>Ward/Bed</th><th>Doctor</th><th>Adm. Date</th><th>Advance</th><th>Status</th></tr></thead>
              <tbody>
                {currentAdmissions.map(a => (
                  <tr key={a.ipNo}>
                    <td style={{fontWeight:600, color:'var(--primary-light)'}}>{a.ipNo}</td>
                    <td><div style={{fontWeight:500}}>{a.patient}</div><div className="text-muted" style={{fontSize:11}}>{a.age}</div></td>
                    <td><div>{a.ward}</div><div className="text-muted" style={{fontSize:11}}>{a.bed}</div></td>
                    <td>{a.doctor}</td>
                    <td>{a.admDate}</td>
                    <td style={{fontWeight:600}}>₹{a.advance.toLocaleString()}</td>
                    <td><span className={`badge ${a.status === 'Critical' ? 'badge-danger' : a.status === 'Stable' ? 'badge-success' : 'badge-info'}`}>{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'beds' && (
        <div className="stats-grid" style={{gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))'}}>
          {wards.map(w => {
            const total = (rooms[w] || []).length
            const occ = Math.floor(Math.random() * total)
            return (
              <div className="stat-card" key={w} style={{flexDirection:'column', alignItems:'center', textAlign:'center'}}>
                <span style={{fontSize:28}}>🛏️</span>
                <div style={{fontWeight:700, fontSize:14, marginTop:8}}>{w}</div>
                <div style={{fontSize:24, fontWeight:800, color: occ === total ? 'var(--danger)' : 'var(--success)', marginTop:4}}>{total - occ}/{total}</div>
                <div className="text-muted" style={{fontSize:11}}>Available / Total</div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
