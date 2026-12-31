import { useState } from "react";
import { jsPDF } from "jspdf";
const KEY = "dhansetu_bank_invoice_drafts_v1";
const supplier = { name: "DHAN SETU LOAN SERVICES PRIVATE LIMITED", gstin: "36AAMCD9398K1ZO", address: "3rd Floor, Front Block, 8-3-315/7/1, Yousuf Guda Road, Hyderabad, Telangana 500045" };
const blank = () => ({ number:"", date:new Date().toISOString().slice(0,10), bank:"", gstin:"", address:"", place:"", loan:"", sac:"", description:"Commission income", amount:"", rate:"18", mode:"IGST", irn:"", ack:"" });
const read = () => { try { const x=JSON.parse(localStorage.getItem(KEY)||"[]"); return Array.isArray(x)?x:[]; } catch { return []; } };
const money = n => Number(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
const valid = x => !!(x?.number?.trim() && x?.bank?.trim() && x?.gstin?.trim() && x?.place?.trim() && x?.sac?.trim() && Number(x.amount)>0 && Number.isFinite(Number(x.amount)) && Number(x.rate)>=0 && Number(x.rate)<=100 && Number.isFinite(Number(x.rate)));
const calc = x => { const base=Number(x.amount), tax=Math.round(base*Number(x.rate))/100; return {base, cgst:x.mode==="CGST+SGST"?tax/2:0, sgst:x.mode==="CGST+SGST"?tax/2:0, igst:x.mode==="IGST"?tax:0, total:base+tax}; };
const btn = {padding:"9px 13px",borderRadius:8,border:0,background:"#0a1f4d",color:"white",cursor:"pointer"};
export default function BankInvoice() {
 const [f,setF]=useState(blank), [drafts,setDrafts]=useState(read), [notice,setNotice]=useState("");
 function save(){if(!valid(f)){setNotice("Complete required fields, SAC, amount and rate.");return;}const next=[{...f},...drafts.filter(d=>d.number!==f.number)];try{localStorage.setItem(KEY,JSON.stringify(next));setDrafts(next);setNotice("Draft saved locally.");}catch{setNotice("Save failed.");}}
 function download(invoice){if(!valid(invoice)){setNotice("Saved bank invoice details are incomplete.");return;}const v=calc(invoice);const pdf=new jsPDF();let y=18;pdf.setFontSize(16);pdf.text("BANK COMMISSION INVOICE - DRAFT",15,y);y+=16;pdf.setFontSize(9);
 const heading=s=>{pdf.setFont("helvetica","bold");pdf.text(s,15,y);y+=9;};
 const row=(label,value)=>{pdf.setFont("helvetica","bold");pdf.text(label,15,y);pdf.setFont("helvetica","normal");const lines=pdf.splitTextToSize(String(value||"-"),110);pdf.text(lines,78,y);y+=Math.max(8,lines.length*5+3);};
 heading("1. Invoice details");row("Invoice number",invoice.number);row("Date",invoice.date);row("Place of supply",invoice.place);row("IRN (official only)",invoice.irn);row("Acknowledgement",invoice.ack);
 heading("2. Supplier");row("Name",supplier.name);row("GSTIN",supplier.gstin);row("Address",supplier.address);
 heading("3. Recipient bank");row("Bank",invoice.bank);row("GSTIN",invoice.gstin);row("Address",invoice.address);row("Loan reference",invoice.loan);
 heading("4. Commission / GST");row("Description",invoice.description);row("SAC",invoice.sac);row("Taxable INR",money(v.base));row("GST rate",`${invoice.rate}%`);row("CGST INR",money(v.cgst));row("SGST INR",money(v.sgst));row("IGST INR",money(v.igst));row("TOTAL INR",money(v.total));
 pdf.setFontSize(9);pdf.text("DRAFT ONLY - Confirm tax treatment and IRP requirements before issuing.",15,280);pdf.save(`Bank-${invoice.number.replace(/[^a-zA-Z0-9_-]/g,"_")}.pdf`);}
 function remove(number){const next=drafts.filter(d=>d.number!==number);try{localStorage.setItem(KEY,JSON.stringify(next));setDrafts(next);}catch{setNotice("Delete failed.");}}
 const fields=[["number","Invoice number"],["date","Invoice date"],["bank","Recipient bank"],["gstin","Bank GSTIN"],["address","Bank address"],["place","Place of supply"],["loan","Loan reference"],["description","Service description"],["sac","SAC (verify)"],["amount","Taxable commission INR"],["rate","GST rate % (verify)"],["irn","Official IRN if obtained"],["ack","Official acknowledgement"]];
 return <section style={{background:"white",padding:24,borderRadius:14}}><h2>Bank Commission Invoice</h2><p>Supplier: {supplier.name} | GSTIN: {supplier.gstin}</p><p style={{color:"#9a3412"}}>Draft only. No official IRN, QR code or signature is generated.</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>{fields.map(([k,label])=><label key={k} style={{display:"grid",gap:6}}>{label}<input type={k==="date"?"date":k==="amount"||k==="rate"?"number":"text"} value={f[k]??""} onChange={e=>setF(p=>({...p,[k]:e.target.value}))} style={{padding:10,border:"1px solid #cbd5e1",borderRadius:8}} /></label>)}<label>Tax breakdown (verify)<select value={f.mode} onChange={e=>setF(p=>({...p,mode:e.target.value}))}><option value="IGST">IGST</option><option value="CGST+SGST">CGST + SGST</option></select></label></div>
 <h3>Tax summary</h3><p>{valid(f)?`Taxable INR ${money(calc(f).base)} | CGST ${money(calc(f).cgst)} | SGST ${money(calc(f).sgst)} | IGST ${money(calc(f).igst)} | Total INR ${money(calc(f).total)}`:"Complete required fields for preview."}</p>
 <div style={{display:"flex",gap:10,flexWrap:"wrap"}}><button style={btn} onClick={save}>Save Draft</button><button style={btn} onClick={()=>download(f)}>Download Current PDF</button><button style={btn} onClick={()=>setF(blank())}>New</button></div><p role="status">{notice}</p><h3>Saved Invoices</h3>
 {drafts.length===0?<p>No saved drafts yet.</p>:drafts.map(d=><div key={d.number} style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",padding:12,borderBottom:"1px solid #e2e8f0"}}><span style={{marginRight:"auto"}}>{d.number} - {d.bank}</span><button style={btn} onClick={()=>setF({...d})}>Edit</button><button style={{...btn,background:"#2563eb"}} onClick={()=>download(d)}>Download PDF</button><button style={{...btn,background:"#b91c1c"}} onClick={()=>remove(d.number)}>Delete</button></div>)}
 </section>;
}
