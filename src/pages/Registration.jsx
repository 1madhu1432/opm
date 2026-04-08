import { useState } from 'react'

const doctors = ['Dr. Suresh Reddy - General Medicine','Dr. Priya Sharma - Gynecology','Dr. Anil Kumar - Cardiology','Dr. Kavitha N - Dermatology','Dr. Rajesh Gupta - Orthopedics','Dr. Mohan Rao - ENT','Dr. Srinivas - Pediatrics','Dr. Lakshmi - Ophthalmology']
const refDoctors = ['Self','Dr. R. Naidu','Dr. K. Prasad','Dr. S. Murthy','Dr. P. Reddy','Dr. M. Singh']
const caseTypes = ['New','Review','Emergency','Referral','Package']
const visitTypes = ['Consultation','Follow-up','Re-visit']
const payModes = ['Cash','Card','Cheque','DD','UPI','Credit']
const genders = ['Male','Female','Other']
const ageTypes = ['Years','Months','Days']
const orgs = ['Self Pay','Star Health Insurance','ICICI Lombard','Apollo Munich','CGHS','ECHS','ESI','Govt. Employee']

export default function Registration() {
  const [form, setForm] = useState({
    patName:'', age:'', ageType:'Years', gender:'Male', dob:'', fatherName:'', address:'', phone:'', doctor:'', refDoctor:'Self',
    caseType:'New', visitType:'Consultation', org:'Self Pay', regType:'Normal', payMode:'Cash', regFee:500, consultation:0,
    totalAmt:500, concession:0, paidAmt:500, balance:0, uhid:'', opNo:''
  })
  const [saved, setSaved] = useState(false)

  const handleChange = (field, value) => {
    const next = { ...form, [field]: value }
    if (field === 'regFee' || field === 'consultation' || field === 'concession') {
      const total = Number(next.regFee || 0) + Number(next.consultation || 0)
      const conc = Number(next.concession || 0)
      next.totalAmt = total
      next.paidAmt = total - conc
      next.balance = 0
    }
    setForm(next)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.patName.trim()) { alert('Enter Patient Name'); return }
    if (!form.doctor) { alert('Select Doctor'); return }
    const opNo = 'OP' + String(Math.floor(Math.random()*90000)+10000)
    const uhid = 'UHID' + String(Math.floor(Math.random()*900000)+100000)
    setForm(f => ({ ...f, opNo, uhid }))
    setSaved(true)
  }

  const handleNew = () => {
    setForm({ patName:'', age:'', ageType:'Years', gender:'Male', dob:'', fatherName:'', address:'', phone:'', doctor:'', refDoctor:'Self',
      caseType:'New', visitType:'Consultation', org:'Self Pay', regType:'Normal', payMode:'Cash', regFee:500, consultation:0,
      totalAmt:500, concession:0, paidAmt:500, balance:0, uhid:'', opNo:'' })
    setSaved(false)
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">OP Registration</h1>
          <p className="page-desc">Register new outpatient / follow-up visit</p>
        </div>
        <div className="btn-group">
          <button className="btn btn-ghost" onClick={handleNew}>🔄 New</button>
          <button className="btn btn-ghost">🔍 Find Patient</button>
          <button className="btn btn-primary" onClick={handleSave}>💾 Save & Print</button>
        </div>
      </div>

      {saved && (
        <div className="card mb-6" style={{borderColor:'var(--success)', background:'rgba(16,185,129,0.08)'}}>
          <div style={{display:'flex', alignItems:'center', gap:16}}>
            <span style={{fontSize:32}}>✅</span>
            <div>
              <div style={{fontSize:16, fontWeight:700, color:'var(--success)'}}>Registration Successful!</div>
              <div style={{fontSize:13, color:'var(--text-secondary)', marginTop:4}}>
                OP No: <strong style={{color:'var(--primary-light)'}}>{form.opNo}</strong> &nbsp;|&nbsp; UHID: <strong style={{color:'var(--accent-light)'}}>{form.uhid}</strong> &nbsp;|&nbsp; Amount Paid: <strong>₹{form.paidAmt}</strong>
              </div>
            </div>
            <button className="btn btn-success" style={{marginLeft:'auto'}}>🖨️ Print Receipt</button>
          </div>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="grid-2">
          {/* Left — Patient Details */}
          <div className="card">
            <div className="form-section">
              <div className="form-section-title">👤 Patient Details</div>
              <div className="form-grid">
                <div className="form-group" style={{gridColumn:'1 / -1'}}>
                  <label className="form-label">Patient Name <span className="required">*</span></label>
                  <input className="form-input" placeholder="Enter full name" value={form.patName} onChange={e => handleChange('patName', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Age <span className="required">*</span></label>
                  <div className="form-row">
                    <input className="form-input" type="number" placeholder="Age" value={form.age} onChange={e => handleChange('age', e.target.value)} style={{flex:1}} />
                    <select className="form-select" value={form.ageType} onChange={e => handleChange('ageType', e.target.value)} style={{width:110}}>
                      {ageTypes.map(a => <option key={a}>{a}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Gender <span className="required">*</span></label>
                  <select className="form-select" value={form.gender} onChange={e => handleChange('gender', e.target.value)}>
                    {genders.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <input className="form-input" type="date" value={form.dob} onChange={e => handleChange('dob', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Father/Husband Name</label>
                  <input className="form-input" placeholder="Relative name" value={form.fatherName} onChange={e => handleChange('fatherName', e.target.value)} />
                </div>
                <div className="form-group" style={{gridColumn:'1 / -1'}}>
                  <label className="form-label">Address</label>
                  <input className="form-input" placeholder="Full address" value={form.address} onChange={e => handleChange('address', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number <span className="required">*</span></label>
                  <input className="form-input" placeholder="Mobile number" value={form.phone} onChange={e => handleChange('phone', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Organization / Insurance</label>
                  <select className="form-select" value={form.org} onChange={e => handleChange('org', e.target.value)}>
                    {orgs.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Visit & Payment */}
          <div>
            <div className="card mb-4">
              <div className="form-section">
                <div className="form-section-title">🩺 Visit Details</div>
                <div className="form-grid">
                  <div className="form-group" style={{gridColumn:'1 / -1'}}>
                    <label className="form-label">Doctor <span className="required">*</span></label>
                    <select className="form-select" value={form.doctor} onChange={e => handleChange('doctor', e.target.value)}>
                      <option value="">-- Select Doctor --</option>
                      {doctors.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Referred Doctor</label>
                    <select className="form-select" value={form.refDoctor} onChange={e => handleChange('refDoctor', e.target.value)}>
                      {refDoctors.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Case Type</label>
                    <select className="form-select" value={form.caseType} onChange={e => handleChange('caseType', e.target.value)}>
                      {caseTypes.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Visit Type</label>
                    <select className="form-select" value={form.visitType} onChange={e => handleChange('visitType', e.target.value)}>
                      {visitTypes.map(v => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="form-section">
                <div className="form-section-title">💳 Payment Details</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Registration Fee</label>
                    <input className="form-input" type="number" value={form.regFee} onChange={e => handleChange('regFee', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Consultation Fee</label>
                    <input className="form-input" type="number" value={form.consultation} onChange={e => handleChange('consultation', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Payment Mode</label>
                    <select className="form-select" value={form.payMode} onChange={e => handleChange('payMode', e.target.value)}>
                      {payModes.map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Concession</label>
                    <input className="form-input" type="number" value={form.concession} onChange={e => handleChange('concession', e.target.value)} />
                  </div>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', padding:'16px 0 0', borderTop:'1px solid var(--border)', marginTop:16}}>
                  <div>
                    <div className="text-muted" style={{fontSize:11}}>TOTAL AMOUNT</div>
                    <div style={{fontSize:22, fontWeight:800}}>₹{form.totalAmt}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-muted" style={{fontSize:11}}>PAID AMOUNT</div>
                    <div style={{fontSize:22, fontWeight:800, color:'var(--success)'}}>₹{form.paidAmt}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
