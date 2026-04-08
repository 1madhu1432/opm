import { useState } from 'react'

const labTests = [
  { id: 1, name: 'Complete Blood Count (CBC)', dept: 'Hematology', price: 400, tat: '2 hrs' },
  { id: 2, name: 'Liver Function Test (LFT)', dept: 'Biochemistry', price: 800, tat: '4 hrs' },
  { id: 3, name: 'Kidney Function Test (KFT)', dept: 'Biochemistry', price: 700, tat: '4 hrs' },
  { id: 4, name: 'Thyroid Profile (T3, T4, TSH)', dept: 'Endocrinology', price: 900, tat: '6 hrs' },
  { id: 5, name: 'Lipid Profile', dept: 'Biochemistry', price: 600, tat: '4 hrs' },
  { id: 6, name: 'Blood Sugar (Fasting)', dept: 'Biochemistry', price: 150, tat: '1 hr' },
  { id: 7, name: 'Urine Routine', dept: 'Microbiology', price: 200, tat: '2 hrs' },
  { id: 8, name: 'ECG', dept: 'Cardiology', price: 300, tat: '30 min' },
  { id: 9, name: 'X-Ray Chest', dept: 'Radiology', price: 500, tat: '1 hr' },
  { id: 10, name: '2D Echocardiography', dept: 'Cardiology', price: 2500, tat: '1 hr' },
  { id: 11, name: 'Ultrasound Abdomen', dept: 'Radiology', price: 1200, tat: '1 hr' },
  { id: 12, name: 'HbA1c', dept: 'Biochemistry', price: 500, tat: '4 hrs' },
]

const pendingResults = [
  { reqNo: 'LAB0001', patient: 'Ramesh Kumar', opNo: 'OP240001', test: 'CBC', status: 'In Progress', orderedAt: '09:30 AM' },
  { reqNo: 'LAB0002', patient: 'Venkat Rao', opNo: 'OP240003', test: 'LFT, KFT', status: 'Sample Collected', orderedAt: '09:45 AM' },
  { reqNo: 'LAB0003', patient: 'Naresh Babu', opNo: 'OP240005', test: 'X-Ray Chest', status: 'Completed', orderedAt: '10:00 AM' },
  { reqNo: 'LAB0004', patient: 'Krishna Murthy', opNo: 'IP240001', test: 'CBC, LFT, KFT, ECG', status: 'In Progress', orderedAt: '10:15 AM' },
  { reqNo: 'LAB0005', patient: 'Padma Lakshmi', opNo: 'IP240002', test: 'Ultrasound Abdomen', status: 'Waiting', orderedAt: '10:30 AM' },
]

export default function LabServices() {
  const [tab, setTab] = useState('order')
  const [search, setSearch] = useState('')
  const [selectedTests, setSelectedTests] = useState([])

  const toggleTest = (test) => {
    setSelectedTests(prev =>
      prev.find(t => t.id === test.id) ? prev.filter(t => t.id !== test.id) : [...prev, test]
    )
  }

  const total = selectedTests.reduce((sum, t) => sum + t.price, 0)
  const filtered = labTests.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.dept.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Lab & Diagnostic Services</h1>
          <p className="page-desc">Order tests, track results, and manage diagnostics</p>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'order' ? 'active' : ''}`} onClick={() => setTab('order')}>🧪 Order Tests</button>
        <button className={`tab ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>⏳ Pending Results</button>
      </div>

      {tab === 'order' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Available Tests</div>
            </div>
            <input className="form-input mb-4" placeholder="🔍 Search tests..." value={search} onChange={e => setSearch(e.target.value)} />
            <div style={{maxHeight:500, overflowY:'auto'}}>
              {filtered.map(t => {
                const sel = selectedTests.find(s => s.id === t.id)
                return (
                  <div key={t.id} onClick={() => toggleTest(t)} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px', borderRadius:'var(--radius-sm)', border:`1px solid ${sel ? 'var(--primary)' : 'var(--border)'}`, marginBottom:8, cursor:'pointer', background: sel ? 'rgba(14,165,233,0.08)' : 'transparent', transition:'all 0.2s' }}>
                    <div style={{ width:24, height:24, borderRadius:4, border:`2px solid ${sel ? 'var(--primary)' : 'var(--text-muted)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, color:sel ? 'var(--primary)' : 'transparent', flexShrink:0 }}>✓</div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600, fontSize:13}}>{t.name}</div>
                      <div className="text-muted" style={{fontSize:11}}>{t.dept} • TAT: {t.tat}</div>
                    </div>
                    <div style={{fontWeight:700, color:'var(--primary-light)'}}>₹{t.price}</div>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <div className="card mb-4">
              <div className="form-section-title">👤 Patient</div>
              <div className="form-grid">
                <div className="form-group"><label className="form-label">OP/IP No</label><input className="form-input" placeholder="OP240001" /></div>
                <div className="form-group"><label className="form-label">Patient Name</label><input className="form-input" placeholder="Auto-filled" /></div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Selected Tests ({selectedTests.length})</div>
                <div style={{fontSize:20, fontWeight:800, color:'var(--success)'}}>₹{total}</div>
              </div>
              {selectedTests.length === 0 ? (
                <div className="text-center text-muted" style={{padding:40}}>
                  <div style={{fontSize:36}}>🧪</div>
                  <div style={{marginTop:8}}>Click tests to add them</div>
                </div>
              ) : (
                <>
                  {selectedTests.map(t => (
                    <div key={t.id} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid var(--border)'}}>
                      <span>{t.name}</span>
                      <span style={{fontWeight:600}}>₹{t.price}</span>
                    </div>
                  ))}
                  <div className="btn-group mt-4">
                    <button className="btn btn-primary">📝 Place Order</button>
                    <button className="btn btn-ghost" onClick={() => setSelectedTests([])}>Clear All</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'pending' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Pending Lab Results</div></div>
          <div className="table-container">
            <table className="data-table">
              <thead><tr><th>Req No</th><th>Patient</th><th>OP/IP No</th><th>Tests</th><th>Ordered</th><th>Status</th></tr></thead>
              <tbody>
                {pendingResults.map(r => (
                  <tr key={r.reqNo}>
                    <td style={{fontWeight:600, color:'var(--primary-light)'}}>{r.reqNo}</td>
                    <td style={{fontWeight:500}}>{r.patient}</td>
                    <td>{r.opNo}</td>
                    <td>{r.test}</td>
                    <td>{r.orderedAt}</td>
                    <td><span className={`badge ${r.status === 'Completed' ? 'badge-success' : r.status === 'In Progress' ? 'badge-info' : r.status === 'Sample Collected' ? 'badge-purple' : 'badge-warning'}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
