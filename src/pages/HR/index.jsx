import { useState } from 'react';
import { jsPDF } from 'jspdf';

const KEY = 'dhansetu_hr_demo_v1';
const tabs = ['Employees', 'Payroll', 'PF', 'ESI'];
const fields = {
  Employees: [['id','Employee ID'],['name','Employee Name'],['department','Department'],['designation','Designation'],['joined','Joining Date','date'],['phone','Phone','tel'],['email','Email','email'],['status','Status']],
  Payroll: [['employeeId','Employee ID'],['month','Salary Month','month'],['basic','Basic Salary','number'],['hra','HRA','number'],['allowances','Allowances','number'],['pfDeduction','PF Deduction','number'],['esiDeduction','ESI Deduction','number'],['otherDeductions','Other Deductions','number']],
  PF: [['employeeId','Employee ID'],['month','Month','month'],['uan','UAN'],['employeeContribution','Employee Contribution','number'],['employerContribution','Employer Contribution','number']],
  ESI: [['employeeId','Employee ID'],['month','Month','month'],['esicNumber','ESIC Number'],['employeeContribution','Employee Contribution','number'],['employerContribution','Employer Contribution','number']],
};
const initial = () => ({ Employees: [], Payroll: [], PF: [], ESI: [] });
const btn = (color = '#0a1f4d') => ({ background:color,color:'white',border:0,borderRadius:6,padding:'7px 11px',cursor:'pointer',fontSize:12 });
const cell = {padding:'9px',borderBottom:'1px solid #e2e8f0',fontSize:12,textAlign:'left'};
const money = v => Number(v || 0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const total = r => Number(r.basic||0)+Number(r.hra||0)+Number(r.allowances||0)-Number(r.pfDeduction||0)-Number(r.esiDeduction||0)-Number(r.otherDeductions||0);
export default function HR() {
  const [tab,setTab] = useState('Employees');
  const [data,setData] = useState(() => {try {const v=JSON.parse(localStorage.getItem(KEY)||'null');return v && tabs.every(t=>Array.isArray(v[t])) ? v : initial();} catch{return initial();}});
  const [form,setForm] = useState(null);
  const [editId,setEditId] = useState(null);
  const [message,setMessage] = useState('');
  const [query,setQuery] = useState('');
  const saveData = next => {try {localStorage.setItem(KEY,JSON.stringify(next));setData(next);setMessage('Saved in this browser.');return true;}catch {setMessage('Save failed.');return false;}};
  const start = (record=null) => {setEditId(record?record._id:null);setForm(record?{...record}:Object.fromEntries(fields[tab].map(([k])=>[k,k==='status'?'Active':''])));setMessage('');};
  const submit = e => {
    e.preventDefault();
    if (tab==='Employees' && data.Employees.some(r=>r.id.trim().toLowerCase()===form.id.trim().toLowerCase() && r._id!==editId)) {setMessage('Employee ID already exists.');return;}
    if (tab!=='Employees' && !data.Employees.some(r=>r.id===form.employeeId)) {setMessage('Select an existing Employee ID.');return;}
    const record={...form,_id:editId || (Date.now().toString(36)+Math.random().toString(36).slice(2))};
    const next={...data,[tab]:editId?data[tab].map(r=>r._id===editId?record:r):[...data[tab],record]};
    if(saveData(next)){setForm(null);setEditId(null);}
  };
  const remove = record => {
    if(tab==='Employees' && ['Payroll','PF','ESI'].some(t=>data[t].some(r=>r.employeeId===record.id))){setMessage('This employee has linked records. Remove those records first, or change employee status.');return;}
    if(!window.confirm('Delete this record?'))return;
    saveData({...data,[tab]:data[tab].filter(r=>r._id!==record._id)});
  };
  const payslip = r => {
    const doc=new jsPDF();doc.setFontSize(16);doc.text('DHAN SETU - PAYSLIP DRAFT',15,20);doc.setFontSize(11);
    const employee=data.Employees.find(e=>e.id===r.employeeId);
    const rows=[['Employee',employee?.name||r.employeeId],['Employee ID',r.employeeId],['Month',r.month],['Basic',money(r.basic)],['HRA',money(r.hra)],['Allowances',money(r.allowances)],['PF Deduction',money(r.pfDeduction)],['ESI Deduction',money(r.esiDeduction)],['Other Deductions',money(r.otherDeductions)],['Net Pay (INR)',money(total(r))]];
    let y=35;rows.forEach(([a,b])=>{doc.text(a,15,y);doc.text(String(b),90,y);y+=12;});doc.setFontSize(9);doc.text('DRAFT ONLY - Not a verified payroll or statutory calculation.',15,270);doc.save('draft-payslip-'+String(r.employeeId).replace(/[^a-z0-9_-]/gi,'_')+'.pdf');
  };
  const list=data[tab].filter(r=>JSON.stringify(r).toLowerCase().includes(query.toLowerCase()));
  return <main style={{padding:16,color:'#0f172a',background:'#f8fafc'}}>
    <h2 style={{margin:'0 0 6px',color:'#0a1f4d'}}>HR Management</h2>
    <p style={{fontSize:13,color:'#64748b'}}>Employee records, payroll and contribution tracking. Demo only.</p>
    <nav style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}>{tabs.map(t=><button key={t} type="button" style={btn(tab===t?'#0a1f4d':'#64748b')} onClick={()=>{setTab(t);setForm(null);setQuery('');setMessage('');}}>{t}</button>)}</nav>
    <div style={{display:'flex',gap:10,flexWrap:'wrap',justifyContent:'space-between',marginBottom:12}}><input aria-label="Search records" placeholder={'Search '+tab} value={query} onChange={e=>setQuery(e.target.value)} style={{padding:8,border:'1px solid #cbd5e1',borderRadius:6}}/><button type="button" style={btn()} onClick={()=>start()}>+ Add {tab==='Employees'?'Employee':tab+' Record'}</button></div>
    {form && <form onSubmit={submit} style={{background:'white',padding:16,borderRadius:10,marginBottom:14}}><h3>{editId?'Edit':'Add'} {tab} Record</h3><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:12}}>{fields[tab].map(([k,label,type])=><label key={k} style={{display:'grid',gap:4,fontSize:12}}>{label}{k==='employeeId'?<select required value={form[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}><option value="">Select employee</option>{data.Employees.map(e=><option key={e._id} value={e.id}>{e.id} - {e.name}</option>)}</select>:k==='status'?<select value={form[k]||'Active'} onChange={e=>setForm({...form,[k]:e.target.value})}><option>Active</option><option>Inactive</option></select>:<input required={['id','name','month'].includes(k)} type={type||'text'} min={type==='number'?'0':undefined} step={type==='number'?'0.01':undefined} value={form[k]??''} onChange={e=>setForm({...form,[k]:e.target.value})} style={{padding:8,border:'1px solid #cbd5e1',borderRadius:6}}/>}</label>)}</div>{tab==='Payroll'&&<p>Estimated net pay: ₹{money(total(form))}</p>}<div style={{display:'flex',gap:8,marginTop:12}}><button style={btn('#16a34a')}>Save</button><button type="button" style={btn('#64748b')} onClick={()=>setForm(null)}>Cancel</button></div></form>}
    <div style={{background:'white',overflowX:'auto',borderRadius:10}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr>{fields[tab].map(([k,label])=><th key={k} style={cell}>{label}</th>)}{tab==='Payroll'&&<th style={cell}>Net Pay</th>}<th style={cell}>Actions</th></tr></thead><tbody>{list.map(r=><tr key={r._id}>{fields[tab].map(([k])=><td key={k} style={cell}>{r[k]||'–'}</td>)}{tab==='Payroll'&&<td style={cell}>₹{money(total(r))}</td>}<td style={{...cell,whiteSpace:'nowrap'}}><button style={btn('#2563eb')} onClick={()=>start(r)}>Edit</button>{' '}{tab==='Payroll'&&<><button style={btn('#0f766e')} onClick={()=>payslip(r)}>Payslip PDF</button>{' '}</>}<button style={btn('#dc2626')} onClick={()=>remove(r)}>Delete</button></td></tr>)}{list.length===0&&<tr><td colSpan={fields[tab].length+2} style={cell}>No records yet.</td></tr>}</tbody></table></div>
    <p role="status" style={{fontSize:12}}>{message}</p><p style={{fontSize:12,color:'#64748b'}}>Data is stored only in this browser. Do not enter real bank, UAN, ESIC or sensitive payroll details until secure storage and access controls are implemented. PF and ESI values are entered manually, not statutory calculations.</p>
  </main>;
}
