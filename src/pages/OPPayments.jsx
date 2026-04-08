import { useState } from 'react'

const mockBills = [
  { id:'OP240001', patient:'Ramesh Kumar', age:'45Y/M', doctor:'Dr. Suresh Reddy', services:[{name:'Consultation', amt:500},{name:'ECG', amt:300},{name:'Blood Test - CBC', amt:400}], total:1200, paid:500, due:700, status:'Partial' },
  { id:'OP240002', patient:'Lakshmi Devi', age:'32Y/F', doctor:'Dr. Priya Sharma', services:[{name:'Consultation', amt:700}], total:700, paid:700, due:0, status:'Paid' },
  { id:'OP240003', patient:'Venkat Rao', age:'58Y/M', doctor:'Dr. Anil Kumar', services:[{name:'Consultation', amt:1000},{name:'2D Echo', amt:2500},{name:'TMT', amt:1500}], total:5000, paid:0, due:5000, status:'Unpaid' },
  { id:'OP240005', patient:'Naresh Babu', age:'65Y/M', doctor:'Dr. Rajesh Gupta', services:[{name:'Consultation', amt:800},{name:'X-Ray', amt:600}], total:1400, paid:800, due:600, status:'Partial' },
]

export default function OPPayments() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [payAmount, setPayAmount] = useState('')
  const [payMode, setPayMode] = useState('Cash')

  const filtered = mockBills.filter(b =>
    b.patient.toLowerCase().includes(search.toLowerCase()) || b.id.toLowerCase().includes(search.toLowerCase())
  )

  const handlePay = () => {
    if (!payAmount || Number(payAmount) <= 0) { alert('Enter valid amount'); return }
    alert(`Payment of ₹${payAmount} received via ${payMode} for ${selected.patient} (${selected.id})`)
    setSelected(null)
    setPayAmount('')
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">OP Payments</h1>
          <p className="page-desc">Collect payments for outpatient services</p>
        </div>
      </div>

      <div className="grid-2">
        {/* Bill List */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Pending Bills</div>
          </div>
          <div className="search-box mb-4">
            <span className="search-icon">🔍</span>
            <input className="form-input" placeholder="Search by OP No or Patient Name..." value={search} onChange={e => setSearch(e.target.value)} style={{paddingLeft:38}} />
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr><th>OP No</th><th>Patient</th><th>Total</th><th>Due</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b.id} style={{cursor:'pointer', background: selected?.id === b.id ? 'rgba(14,165,233,0.08)' : ''}} onClick={() => { setSelected(b); setPayAmount(String(b.due)) }}>
                    <td style={{fontWeight:600, color:'var(--primary-light)'}}>{b.id}</td>
                    <td>
                      <div style={{fontWeight:500}}>{b.patient}</div>
                      <div style={{fontSize:11, color:'var(--text-muted)'}}>{b.age} • {b.doctor}</div>
                    </td>
                    <td style={{fontWeight:600}}>₹{b.total}</td>
                    <td style={{fontWeight:700, color: b.due > 0 ? 'var(--warning)' : 'var(--success)'}}>₹{b.due}</td>
                    <td>
                      <span className={`badge ${b.status === 'Paid' ? 'badge-success' : b.status === 'Partial' ? 'badge-warning' : 'badge-danger'}`}>{b.status}</span>
                    </td>
                    <td><button className="btn btn-ghost" style={{fontSize:11, padding:'4px 10px'}}>Select</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Panel */}
        <div>
          {selected ? (
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">Payment — {selected.id}</div>
                  <div className="card-subtitle">{selected.patient} • {selected.doctor}</div>
                </div>
              </div>

              {/* Services Breakdown */}
              <div className="table-container mb-4">
                <table className="data-table">
                  <thead><tr><th>Service</th><th className="text-right">Amount</th></tr></thead>
                  <tbody>
                    {selected.services.map((s, i) => (
                      <tr key={i}><td>{s.name}</td><td className="text-right" style={{fontWeight:600}}>₹{s.amt}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:16, padding:12, background:'var(--bg-tertiary)', borderRadius:'var(--radius-sm)'}}>
                <div><span className="text-muted">Total:</span> <strong>₹{selected.total}</strong></div>
                <div><span className="text-muted">Paid:</span> <strong className="text-success">₹{selected.paid}</strong></div>
                <div><span className="text-muted">Due:</span> <strong style={{color:'var(--warning)'}}>₹{selected.due}</strong></div>
              </div>

              {/* Collect Payment */}
              <div className="form-section-title">💵 Collect Payment</div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Amount</label>
                  <input className="form-input" type="number" value={payAmount} onChange={e => setPayAmount(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Mode</label>
                  <select className="form-select" value={payMode} onChange={e => setPayMode(e.target.value)}>
                    {['Cash','Card','UPI','Cheque','DD'].map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <div className="btn-group mt-4">
                <button className="btn btn-success" onClick={handlePay}>✅ Receive Payment</button>
                <button className="btn btn-ghost">🖨️ Print Receipt</button>
              </div>
            </div>
          ) : (
            <div className="card" style={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:300, color:'var(--text-muted)'}}>
              <span style={{fontSize:48, marginBottom:12}}>💳</span>
              <div style={{fontSize:16, fontWeight:600}}>Select a bill to collect payment</div>
              <div style={{fontSize:13}}>Click on any row from the pending bills list</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
