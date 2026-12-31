import { useState } from "react";
import { jsPDF } from "jspdf";
const blank = () => ({ number: "", date: new Date().toISOString().slice(0,10), partner: "", code: "", loan: "", amount: "", notes: "" });
const load = key => { try { const x=JSON.parse(localStorage.getItem(key)||"[]"); return Array.isArray(x)?x:[]; } catch { return []; } };
const valid = x => !!(x?.number?.trim() && x?.partner?.trim() && Number(x.amount)>0 && Number.isFinite(Number(x.amount)));
const btn = { padding: "9px 13px", borderRadius: 8, border: "none", cursor: "pointer", background: "#0a1f4d", color: "white" };
export default function PartnerInvoice({ kind }) {
  const key = kind.startsWith("DSA") ? "dhansetu_dsa_invoice_drafts_v1" : "dhansetu_connector_invoice_drafts_v1";
  const [drafts,setDrafts] = useState(() => load(key));
  const [f,setF] = useState(blank);
  const [notice,setNotice] = useState("");
  function save() {
    if (!valid(f)) { setNotice("Enter invoice number, partner name and valid amount."); return; }
    const next=[{...f},...drafts.filter(d=>d.number!==f.number)];
    try { localStorage.setItem(key,JSON.stringify(next)); setDrafts(next); setNotice("Draft saved locally."); } catch { setNotice("Save failed."); }
  }
  function download(invoice) {
    if (!valid(invoice)) { setNotice("Saved invoice details are incomplete."); return; }
    const pdf=new jsPDF();pdf.setFontSize(16);pdf.text(`${kind.toUpperCase()} INVOICE - DRAFT`,15,24);
    pdf.setFontSize(10);let y=42;
    const rows=[["Invoice",invoice.number],["Date",invoice.date],["Partner",invoice.partner],["Code",invoice.code],["Loan reference",invoice.loan],["Amount INR",Number(invoice.amount).toFixed(2)],["Notes",invoice.notes]];
    rows.forEach(([label,value])=>{pdf.setFont("helvetica","bold");pdf.text(label,15,y);pdf.setFont("helvetica","normal");const lines=pdf.splitTextToSize(String(value||"-"),110);pdf.text(lines,70,y);y+=Math.max(11,lines.length*6+3);});
    pdf.setFontSize(9);pdf.text("DRAFT ONLY - Verify tax and payout details before issuing.",15,275);
    pdf.save(`${kind.startsWith("DSA")?"DSA":"Connector"}-${invoice.number.replace(/[^a-zA-Z0-9_-]/g,"_")}.pdf`);
  }
  function remove(number) { const next=drafts.filter(d=>d.number!==number);try{localStorage.setItem(key,JSON.stringify(next));setDrafts(next);}catch{setNotice("Delete failed.");} }
  const fields=[["number","Invoice number"],["date","Date"],["partner","Partner name"],["code","Partner code"],["loan","Loan reference"],["amount","Commission / payout (INR)"],["notes","Notes"]];
  return <section style={{background:"white",padding:24,borderRadius:14}}>
    <h2>{kind} Invoice</h2><p>Drafts are stored in this browser only.</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>{fields.map(([k,label])=><label key={k} style={{display:"grid",gap:6}}>{label}<input type={k==="date"?"date":k==="amount"?"number":"text"} value={f[k]??""} onChange={e=>setF(p=>({...p,[k]:e.target.value}))} style={{padding:10,border:"1px solid #cbd5e1",borderRadius:8}} /></label>)}</div>
    <div style={{display:"flex",gap:10,marginTop:18,flexWrap:"wrap"}}><button style={btn} onClick={save}>Save Draft</button><button style={btn} onClick={()=>download(f)}>Download Current PDF</button><button style={btn} onClick={()=>setF(blank())}>New</button></div>
    <p role="status">{notice}</p><h3>Saved Invoices</h3>
    {drafts.length===0?<p>No saved drafts yet.</p>:drafts.map(d=><div key={d.number} style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",padding:12,borderBottom:"1px solid #e2e8f0"}}><span style={{marginRight:"auto"}}>{d.number} - {d.partner}</span><button style={btn} onClick={()=>setF({...d})}>Edit</button><button style={{...btn,background:"#2563eb"}} onClick={()=>download(d)}>Download PDF</button><button style={{...btn,background:"#b91c1c"}} onClick={()=>remove(d.number)}>Delete</button></div>)}
  </section>;
}
