import { useState } from 'react'

const ipPatients = [
  { 
    id:'IP240001', 
    name:'Krishna Murthy', 
    age:'62Y', 
    gender:'M', 
    doa:'04-Apr-2026', 
    ward:'ICU', 
    doctor:'Dr. Anil Kumar',
    advances: [
      { date:'04-Apr-2026', receipt:'R1001', amount:25000, mode:'Card' },
      { date:'07-Apr-2026', receipt:'R1045', amount:25000, mode:'UPI' }
    ],
    charges: [
      { dept:'Bed Charges', service:'ICU Bed (5 Days)', qty:5, rate:5000, total:25000 },
      { dept:'Professional', service:'Consultation / Visit', qty:6, rate:800, total:4800 },
      { dept:'Nursing', service:'Nursing Charges (5 Days)', qty:5, rate:1000, total:5000 },
      { dept:'Diagnostics', service:'2D Echo', qty:1, rate:2500, total:2500 },
      { dept:'Diagnostics', service:'Daily Lab Profile', qty:5, rate:1200, total:6000 },
      { dept:'Pharmacy', service:'IP Pharmacy Consumables', qty:1, rate:18500, total:18500 }
    ]
  },
  { 
    id:'IP240004', 
    name:'Manga Devi', 
    age:'70Y', 
    gender:'F', 
    doa:'07-Apr-2026', 
    ward:'Private', 
    doctor:'Dr. Rajesh Gupta',
    advances: [{ date:'07-Apr-2026', receipt:'R1056', amount:30000, mode:'Cash' }],
    charges: [
      { dept:'Bed Charges', service:'Private Room (2 Days)', qty:2, rate:3000, total:6000 },
      { dept:'Operation Theatre', service:'Orthopedic Surgery', qty:1, rate:45000, total:45000 },
      { dept:'Professional', service:'Surgeon Fee', qty:1, rate:20000, total:20000 },
      { dept:'Professional', service:'Anesthetist Fee', qty:1, rate:8000, total:8000 }
    ]
  }
]

export default function IPBilling() {
  const [patId, setPatId] = useState('IP240001')
  const [discount, setDiscount] = useState(0)

  const patient = ipPatients.find(p => p.id === patId)

  // Calculations
  const calcTotalCharges = () => patient?.charges.reduce((s, c) => s + c.total, 0) || 0
  const calcTotalAdvances = () => patient?.advances.reduce((s, a) => s + a.amount, 0) || 0
  
  const totalBill = calcTotalCharges()
  const totalAdvances = calcTotalAdvances()
  const netDue = (totalBill - discount) - totalAdvances

  const handleSettle = () => {
    alert(`Bill settled for ${patient.name}. \nDue Amount Collected: ₹${netDue > 0 ? netDue : 0} \nRefund: ₹${netDue < 0 ? Math.abs(netDue) : 0}`)
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">IP Final Billing & Settlement</h1>
          <p className="page-desc">Calculate discharge bills and settle inpatient accounts</p>
        </div>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <select className="form-select" value={patId} onChange={e=>setPatId(e.target.value)} style={{paddingLeft:38, width:300}}>
            <option value="">-- Select Patient to Discharge --</option>
            {ipPatients.map(p => <option key={p.id} value={p.id}>{p.id} - {p.name}</option>)}
          </select>
        </div>
      </div>

      {patient ? (
        <div className="grid-2">
          {/* Left Column - Details */}
          <div>
            <div className="card mb-4" style={{borderTop:'4px solid var(--accent)'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
                <div>
                  <div style={{fontSize:22, fontWeight:800}}>{patient.name}</div>
                  <div className="text-muted">{patient.id} • {patient.age}/{patient.gender}</div>
                </div>
                <div className="text-right">
                  <div className="badge badge-purple">{patient.ward}</div>
                  <div className="text-muted mt-4" style={{fontSize:12}}>DOA: <strong>{patient.doa}</strong></div>
                </div>
              </div>
              <div style={{paddingTop:12, borderTop:'1px solid var(--border)', fontSize:13}}>
                Consultant: <strong className="text-primary">{patient.doctor}</strong>
              </div>
            </div>

            <div className="card">
              <div className="form-section-title">💸 Advances Received</div>
              <table className="data-table mb-4">
                <thead><tr><th>Date</th><th>Receipt No</th><th>Mode</th><th className="text-right">Amount</th></tr></thead>
                <tbody>
                  {patient.advances.map((a,i) => (
                    <tr key={i}><td>{a.date}</td><td>{a.receipt}</td><td>{a.mode}</td><td className="text-right" style={{fontWeight:600}}>₹{a.amount.toLocaleString()}</td></tr>
                  ))}
                  <tr style={{background:'var(--bg-tertiary)'}}>
                    <td colSpan="3" className="text-right" style={{fontWeight:700}}>Total Advances</td>
                    <td className="text-right text-success" style={{fontWeight:800, fontSize:15}}>₹{totalAdvances.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>

              <div className="form-section-title mt-6">📝 Settlement Details</div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Discount / Concession Amount</label>
                  <input className="form-input" type="number" value={discount} onChange={e=>setDiscount(Number(e.target.value))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Discharge Type</label>
                  <select className="form-select">
                    <option>Normal Discharge</option>
                    <option>LAMA</option>
                    <option>DAMA</option>
                    <option>Death</option>
                    <option>Transfer</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Final Bill */}
          <div className="card">
            <div className="card-header border-bottom mb-4 pb-4">
              <div className="card-title">Billing Charges Summary</div>
              <button className="btn btn-ghost" style={{fontSize:12}}>📄 Detailed View</button>
            </div>

            <div style={{maxHeight:'400px', overflowY:'auto'}} className="mb-4">
              <table className="data-table">
                <thead><tr><th>Department</th><th>Service Details</th><th>Qty</th><th className="text-right">Total</th></tr></thead>
                <tbody>
                  {patient.charges.map((c,i) => (
                    <tr key={i}>
                      <td className="text-muted" style={{fontSize:11}}>{c.dept}</td>
                      <td style={{fontWeight:500}}>{c.service}</td>
                      <td>{c.qty}</td>
                      <td className="text-right">₹{c.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{background:'var(--bg-tertiary)', padding:20, borderRadius:'var(--radius-md)'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
                <span className="text-muted">Total Gross Bill Amount</span>
                <strong style={{fontSize:16}}>₹{totalBill.toLocaleString()}</strong>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
                <span className="text-muted">Discount Setup</span>
                <strong style={{color:'var(--warning)'}}>- ₹{discount.toLocaleString()}</strong>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
                <span className="text-muted">Advances Collected</span>
                <strong className="text-success">- ₹{totalAdvances.toLocaleString()}</strong>
              </div>
              
              <div style={{borderTop:'2px dashed var(--border)', margin:'16px 0'}}></div>

              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                  <div className="text-muted" style={{fontSize:12, fontWeight:700, letterSpacing:1}}>NET AMOUNT {netDue >= 0 ? 'DUE' : 'REFUND'}</div>
                </div>
                <strong style={{fontSize:28, color: netDue > 0 ? 'var(--danger-light)' : 'var(--success)'}}>
                  ₹{Math.abs(netDue).toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="btn-group mt-6" style={{display:'flex'}}>
              <button className="btn btn-primary" style={{flex:1, padding:14, fontSize:15}} onClick={handleSettle}>
                ✅ Settle Account & Discharge
              </button>
              <button className="btn btn-ghost" style={{padding:14}}>🖨️ Print Final Bill</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="card text-center text-muted" style={{padding:80}}>
          <div style={{fontSize:48, marginBottom:16}}>🏥</div>
          <div style={{fontSize:18, fontWeight:600}}>Select a patient to begin billing</div>
          <p>Search by IP Number or Name from the dropdown above</p>
        </div>
      )}
    </div>
  )
}
