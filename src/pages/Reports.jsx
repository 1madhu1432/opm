import { useState } from 'react'

const reportTypes = [
  { cat: 'Collection Reports', items: ['Day Collection', 'Shift-wise Collection', 'Dept-wise Collection', 'Doctor-wise Collection', 'Cashier Day Collection'] },
  { cat: 'Patient Reports', items: ['Patient Information', 'Patient History', 'Registration Details', 'UHID Details'] },
  { cat: 'Financial Reports', items: ['Dues Report', 'Concession Report', 'Refund Report', 'Cancellation Report'] },
  { cat: 'IP Reports', items: ['IP Admissions', 'IP Advances', 'IP Payments', 'Discharge Summary'] },
  { cat: 'Lab Reports', items: ['Lab Day Collection', 'Lab Service Details', 'Investigation Report'] },
]

const mockData = {
  'Day Collection': [
    { sno:1, billNo:'REG240001', patName:'Ramesh Kumar', doctor:'Dr. Suresh Reddy', regAmt:500, consAmt:0, servAmt:0, total:500, mode:'Cash' },
    { sno:2, billNo:'REG240002', patName:'Lakshmi Devi', doctor:'Dr. Priya Sharma', regAmt:500, consAmt:200, servAmt:0, total:700, mode:'Card' },
    { sno:3, billNo:'SER240001', patName:'Venkat Rao', doctor:'Dr. Anil Kumar', regAmt:0, consAmt:1000, servAmt:4000, total:5000, mode:'Cash' },
    { sno:4, billNo:'REG240003', patName:'Sita Kumari', doctor:'Dr. Kavitha N', regAmt:500, consAmt:100, servAmt:0, total:600, mode:'UPI' },
    { sno:5, billNo:'SER240002', patName:'Naresh Babu', doctor:'Dr. Rajesh Gupta', regAmt:0, consAmt:800, servAmt:600, total:1400, mode:'Cash' },
    { sno:6, billNo:'ADV240001', patName:'Krishna Murthy', doctor:'Dr. Anil Kumar', regAmt:0, consAmt:0, servAmt:0, total:50000, mode:'Cash' },
    { sno:7, billNo:'REG240004', patName:'Prasad Reddy', doctor:'Dr. Suresh Reddy', regAmt:500, consAmt:0, servAmt:0, total:500, mode:'Cash' },
  ],
}

export default function Reports() {
  const [selected, setSelected] = useState('Day Collection')
  const [fromDate, setFromDate] = useState('2026-04-09')
  const [toDate, setToDate] = useState('2026-04-09')

  const data = mockData[selected] || []
  const grandTotal = data.reduce((s, r) => s + r.total, 0)

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-desc">Generate and view hospital reports</p>
        </div>
        <div className="btn-group">
          <button className="btn btn-ghost">📥 Export Excel</button>
          <button className="btn btn-primary">🖨️ Print Report</button>
        </div>
      </div>

      <div style={{display:'flex', gap:16}}>
        {/* Report Tree */}
        <div className="card" style={{width:280, flexShrink:0}}>
          <div className="card-title mb-4">Report Categories</div>
          {reportTypes.map(cat => (
            <div key={cat.cat} style={{marginBottom:12}}>
              <div style={{fontSize:11, fontWeight:700, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:1, marginBottom:6}}>{cat.cat}</div>
              {cat.items.map(item => (
                <div key={item} onClick={() => setSelected(item)} className="nav-item" style={{padding:'8px 12px', fontSize:12, marginBottom:2, background: selected === item ? 'rgba(14,165,233,0.12)' : '', color: selected === item ? 'var(--primary-light)' : ''}}>
                  📄 {item}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Report Content */}
        <div style={{flex:1}}>
          <div className="card mb-4">
            <div style={{display:'flex', alignItems:'center', gap:16, flexWrap:'wrap'}}>
              <div className="form-group">
                <label className="form-label">From Date</label>
                <input className="form-input" type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">To Date</label>
                <input className="form-input" type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
              </div>
              <button className="btn btn-primary" style={{marginTop:20}}>📊 Generate</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">{selected}</div>
                <div className="card-subtitle">Date: {fromDate} to {toDate}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div className="text-muted" style={{fontSize:11}}>GRAND TOTAL</div>
                <div style={{fontSize:22, fontWeight:800, color:'var(--success)'}}>₹{grandTotal.toLocaleString()}</div>
              </div>
            </div>

            {data.length > 0 ? (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr><th>S.No</th><th>Bill No</th><th>Patient Name</th><th>Doctor</th><th>Reg.Amt</th><th>Cons.Amt</th><th>Serv.Amt</th><th>Total</th><th>Mode</th></tr>
                  </thead>
                  <tbody>
                    {data.map(r => (
                      <tr key={r.sno}>
                        <td>{r.sno}</td>
                        <td style={{fontWeight:600, color:'var(--primary-light)'}}>{r.billNo}</td>
                        <td style={{fontWeight:500}}>{r.patName}</td>
                        <td>{r.doctor}</td>
                        <td>{r.regAmt > 0 ? `₹${r.regAmt}` : '-'}</td>
                        <td>{r.consAmt > 0 ? `₹${r.consAmt}` : '-'}</td>
                        <td>{r.servAmt > 0 ? `₹${r.servAmt}` : '-'}</td>
                        <td style={{fontWeight:700}}>₹{r.total.toLocaleString()}</td>
                        <td><span className="badge badge-info">{r.mode}</span></td>
                      </tr>
                    ))}
                    <tr style={{background:'var(--bg-tertiary)'}}>
                      <td colSpan={7} style={{fontWeight:700, textAlign:'right'}}>Grand Total</td>
                      <td style={{fontWeight:800, fontSize:15, color:'var(--success)'}}>₹{grandTotal.toLocaleString()}</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center text-muted" style={{padding:60}}>
                <div style={{fontSize:48}}>📊</div>
                <div style={{fontSize:16, fontWeight:600, marginTop:12}}>Select a report type and click Generate</div>
                <div style={{fontSize:13}}>Data available for "Day Collection" report</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
