import { useState } from 'react'

const waitingPatients = [
  { id:'OP24101', name:'Ramesh Kumar', age:'45Y', gender:'M', type:'New', time:'09:15 AM', status:'Waiting' },
  { id:'OP24102', name:'Sita Kumari', age:'32Y', gender:'F', type:'Review', time:'09:45 AM', status:'Consulting' },
  { id:'OP24103', name:'Naresh Babu', age:'58Y', gender:'M', type:'New', time:'10:30 AM', status:'Waiting' },
  { id:'OP24104', name:'Lakshmi Devi', age:'27Y', gender:'F', type:'Review', time:'11:00 AM', status:'Waiting' },
]

const icdCodes = ['J02.9 - Acute pharyngitis', 'I10 - Essential hypertension', 'E11.9 - Type 2 diabetes mellitus', 'J45.909 - Unspecified asthma', 'K21.9 - Gastro-esophageal reflux disease']
const medicines = ['Paracetamol 500mg', 'Amoxicillin 500mg', 'Pantoprazole 40mg', 'Cetirizine 10mg', 'Metformin 500mg', 'Amlodipine 5mg']
const frequencies = ['1-1-1', '1-0-1', '0-0-1', '1-0-0', 'SOS']
const durations = ['3 Days', '5 Days', '1 Week', '1 Month', 'Continue']

export default function DoctorWorkStation() {
  const [selectedPat, setSelectedPat] = useState(waitingPatients[1])
  const [tab, setTab] = useState('clinical')
  
  // Clinical state
  const [complaints, setComplaints] = useState('Fever since 2 days\nMild cough and throat pain')
  const [history, setHistory] = useState('No known allergies.\nNot a diabetic/hypertensive.')
  const [diagnosis, setDiagnosis] = useState('Viral Fever (J06.9)')
  
  // Vitals
  const [vitals, setVitals] = useState({ bp:'120/80', temp:'101.2', pulse:'88', weight:'72', spo2:'98' })

  // Prescription state
  const [prescriptions, setPrescriptions] = useState([
    { id:1, drug:'Paracetamol 500mg', dose:'1 Tab', freq:'1-1-1', days:'3 Days', instructions:'After food' }
  ])
  const [newRx, setNewRx] = useState({ drug:'', dose:'1 Tab', freq:'1-0-1', days:'5 Days', instructions:'' })

  const addRx = (e) => {
    e.preventDefault()
    if(!newRx.drug) return
    setPrescriptions([...prescriptions, { ...newRx, id:Date.now() }])
    setNewRx({ drug:'', dose:'1 Tab', freq:'1-0-1', days:'5 Days', instructions:'' })
  }

  const removeRx = (id) => setPrescriptions(prescriptions.filter(p => p.id !== id))

  const handleSave = () => {
    alert(`Prescription and notes saved for ${selectedPat.name}`)
  }

  return (
    <div className="page-container" style={{maxWidth: '1600px'}}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Doctor Workstation</h1>
          <p className="page-desc">Clinical consultation, e-prescriptions, and history</p>
        </div>
        <div className="btn-group">
          <button className="btn btn-ghost">🕒 History</button>
          <button className="btn btn-primary" onClick={handleSave}>💾 Save & Print Rx</button>
        </div>
      </div>

      <div style={{display:'flex', gap:20, alignItems:'flex-start'}}>
        
        {/* Left Sidebar - Patient Queue */}
        <div className="card" style={{width: 320, flexShrink: 0, padding: 16}}>
          <div className="form-section-title" style={{marginBottom:12}}>📋 Today's Queue</div>
          <input className="form-input mb-4" placeholder="Search patients..." />
          
          <div style={{display:'flex', flexDirection:'column', gap:8}}>
            {waitingPatients.map(p => (
              <div 
                key={p.id} 
                onClick={() => setSelectedPat(p)}
                style={{
                  padding:12, 
                  borderRadius:'var(--radius-sm)', 
                  border:`1px solid ${selectedPat.id === p.id ? 'var(--primary)' : 'var(--border)'}`,
                  background: selectedPat.id === p.id ? 'rgba(14,165,233,0.1)' : 'var(--bg-tertiary)',
                  cursor:'pointer',
                  transition:'all 0.2s'
                }}
              >
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:4}}>
                  <strong style={{color: selectedPat.id === p.id ? 'var(--primary-light)' : 'var(--text-primary)'}}>{p.name}</strong>
                  <span style={{fontSize:11, color:'var(--text-muted)'}}>{p.time}</span>
                </div>
                <div style={{fontSize:12, color:'var(--text-secondary)', display:'flex', justifyContent:'space-between'}}>
                  <span>{p.id} • {p.age}/{p.gender}</span>
                  <span className={`badge ${p.status==='Consulting'?'badge-success':'badge-warning'}`} style={{fontSize:10, padding:'2px 6px'}}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Workspace */}
        <div style={{flex: 1}}>
          {selectedPat ? (
            <>
              {/* Patient Header Banner */}
              <div className="card mb-4" style={{display:'flex', alignItems:'center', gap:24, padding:'16px 24px', borderLeft:'4px solid var(--primary)'}}>
                <div style={{width:50, height:50, borderRadius:'50%', background:'var(--bg-tertiary)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:24}}>
                  {selectedPat.gender === 'M' ? '👨' : '👩'}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:20, fontWeight:700}}>{selectedPat.name}</div>
                  <div style={{color:'var(--text-secondary)', fontSize:13}}>
                    {selectedPat.id} • {selectedPat.age} {selectedPat.gender} • Type: <strong style={{color:'var(--text-primary)'}}>{selectedPat.type}</strong>
                  </div>
                </div>
                <div style={{display:'flex', gap:16}}>
                  <div className="text-center"><div className="text-muted" style={{fontSize:11}}>BP</div><div style={{fontWeight:700, color:'var(--danger-light)'}}>{vitals.bp}</div></div>
                  <div className="text-center"><div className="text-muted" style={{fontSize:11}}>Temp</div><div style={{fontWeight:700, color:'var(--warning)'}}>{vitals.temp} °F</div></div>
                  <div className="text-center"><div className="text-muted" style={{fontSize:11}}>Weight</div><div style={{fontWeight:700}}>{vitals.weight} kg</div></div>
                </div>
                <button className="btn btn-ghost btn-icon">✏️</button>
              </div>

              {/* Tabs */}
              <div className="tabs">
                <button className={`tab ${tab==='clinical'?'active':''}`} onClick={()=>setTab('clinical')}>🩺 Clinical Notes</button>
                <button className={`tab ${tab==='rx'?'active':''}`} onClick={()=>setTab('rx')}>💊 Prescription</button>
                <button className={`tab ${tab==='lab'?'active':''}`} onClick={()=>setTab('lab')}>🔬 order Labs/Rad</button>
              </div>

              {/* Clinical Notes Tab */}
              {tab === 'clinical' && (
                <div className="grid-2">
                  <div className="card">
                    <div className="form-group mb-4">
                      <label className="form-label">Chief Complaints</label>
                      <textarea className="form-input" rows="4" value={complaints} onChange={e=>setComplaints(e.target.value)} placeholder="Patient complaints..." style={{resize:'vertical'}}></textarea>
                    </div>
                    <div className="form-group mb-4">
                      <label className="form-label">Past History & Allergies</label>
                      <textarea className="form-input" rows="4" value={history} onChange={e=>setHistory(e.target.value)}></textarea>
                    </div>
                  </div>
                  <div className="card">
                    <div className="form-group mb-4">
                      <label className="form-label">Provisional Diagnosis</label>
                      <input className="form-input mb-2" value={diagnosis} onChange={e=>setDiagnosis(e.target.value)} placeholder="Type diagnosis..." />
                      <select className="form-select text-muted">
                        <option>-- Select ICD-10 Code --</option>
                        {icdCodes.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Plan / Advice</label>
                      <textarea className="form-input" rows="4" placeholder="Advice for patient..."></textarea>
                    </div>
                  </div>
                </div>
              )}

              {/* Prescription Tab */}
              {tab === 'rx' && (
                <div className="card">
                  <div className="form-section-title">Add Medicine</div>
                  <form onSubmit={addRx} className="form-grid" style={{alignItems:'flex-end', marginBottom:24}}>
                    <div className="form-group" style={{gridColumn:'span 2'}}>
                      <label className="form-label">Drug Name</label>
                      <input className="form-input" list="drugs" value={newRx.drug} onChange={e=>setNewRx({...newRx, drug:e.target.value})} placeholder="Search medicine..." />
                      <datalist id="drugs">{medicines.map(m => <option key={m} value={m} />)}</datalist>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Dose</label>
                      <input className="form-input" value={newRx.dose} onChange={e=>setNewRx({...newRx, dose:e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Frequency</label>
                      <select className="form-select" value={newRx.freq} onChange={e=>setNewRx({...newRx, freq:e.target.value})}>
                        {frequencies.map(f => <option key={f}>{f}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Duration</label>
                      <select className="form-select" value={newRx.days} onChange={e=>setNewRx({...newRx, days:e.target.value})}>
                        {durations.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="form-group" style={{gridColumn:'span 2'}}>
                      <label className="form-label">Instructions</label>
                      <input className="form-input" value={newRx.instructions} onChange={e=>setNewRx({...newRx, instructions:e.target.value})} placeholder="e.g. After food" />
                    </div>
                    <button className="btn btn-primary" type="submit">➕ Add</button>
                  </form>

                  <div className="form-section-title">Current Prescription</div>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr><th>Drug Name</th><th>Dose</th><th>Frequency</th><th>Duration</th><th>Instructions</th><th></th></tr>
                      </thead>
                      <tbody>
                        {prescriptions.length === 0 ? (
                          <tr><td colSpan="6" className="text-center text-muted" style={{padding:20}}>No medicines added yet</td></tr>
                        ) : (
                          prescriptions.map((p, i) => (
                            <tr key={p.id}>
                              <td style={{fontWeight:600}}><span className="text-muted" style={{marginRight:8}}>{i+1}.</span>{p.drug}</td>
                              <td>{p.dose}</td>
                              <td><span className="badge badge-info">{p.freq}</span></td>
                              <td>{p.days}</td>
                              <td className="text-muted">{p.instructions || '-'}</td>
                              <td className="text-right"><button className="btn btn-ghost btn-icon" onClick={()=>removeRx(p.id)} style={{color:'var(--danger)'}}>✖</button></td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Lab Tab Placeholder */}
              {tab === 'lab' && (
                <div className="card text-center text-muted" style={{padding:60}}>
                  <div style={{fontSize:48, marginBottom:16}}>🔬</div>
                  <h3>Order Investigations</h3>
                  <p>Check the required tests from Lab and Radiology profiles.</p>
                  <button className="btn btn-ghost mt-4">Browse Test Catalog</button>
                </div>
              )}

            </>
          ) : (
            <div className="card" style={{height:'100%', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <div className="text-center text-muted">
                <div style={{fontSize:48, marginBottom:16}}>👨‍⚕️</div>
                <h3>No Patient Selected</h3>
                <p>Select a patient from the queue to start consultation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
