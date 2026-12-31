import { useState } from "react";
import { jsPDF } from "jspdf";

const KEY = "dhansetu_bank_invoice_drafts_v1";
const SUPPLIER = {
  name: "DHAN SETU LOAN SERVICES PRIVATE LIMITED",
  gstin: "36AAMCD9398K1ZO",
  address: "3rd Floor, Front Block, 8-3-315/7/1, Yousuf Guda Road, Hyderabad, Telangana - 500045",
};
const blank = () => ({ number: "", date: new Date().toISOString().slice(0, 10), bank: "", bankGstin: "", bankAddress: "", place: "", loanRef: "", description: "Commission income", sac: "", taxable: "", rate: "18", taxMode: "IGST", reverseCharge: false, irn: "", ack: "" });
const read = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } };
const rupees = n => Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fieldStyle = { width: "100%", padding: "10px", border: "1px solid #cbd5e1", borderRadius: 8, boxSizing: "border-box" };
const buttonStyle = { border: 0, borderRadius: 8, padding: "11px 16px", background: "#0a1f4d", color: "white", cursor: "pointer", fontWeight: 600 };

export default function BankInvoice() {
  const [form, setForm] = useState(blank);
  const [drafts, setDrafts] = useState(read);
  const [notice, setNotice] = useState("");
  const update = (key, value) => { setForm(f => ({ ...f, [key]: value })); setNotice(""); };
  const base = Number(form.taxable);
  const rate = Number(form.rate);
  const valid = form.number.trim() && form.bank.trim() && form.bankGstin.trim() && form.place.trim() && form.sac.trim() && form.date && Number.isFinite(base) && base > 0 && Number.isFinite(rate) && rate >= 0 && rate <= 100;
  const tax = valid ? Math.round(base * rate) / 100 : 0;
  const igst = form.taxMode === "IGST" ? tax : 0;
  const cgst = form.taxMode === "CGST+SGST" ? tax / 2 : 0;
  const sgst = cgst;
  const total = valid ? base + tax : 0;

  function save() {
    if (!valid) { setNotice("Complete all required fields, including valid taxable amount, SAC and GST rate."); return; }
    const entry = { ...form, taxable: base, rate, savedAt: new Date().toISOString() };
    const next = [entry, ...drafts.filter(d => d.number !== form.number)];
    try { localStorage.setItem(KEY, JSON.stringify(next)); setDrafts(next); setNotice("Draft saved in this browser. Not issued."); }
    catch { setNotice("Unable to save to browser storage."); }
  }

  function download() {
    if (!valid) { setNotice("Complete the required fields before downloading."); return; }
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const left = 15, right = 195;
    let y = 18;
    const line = (label, value) => {
      doc.setFont("helvetica", "bold"); doc.text(label, left, y);
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(String(value || "-"), 112);
      doc.text(lines, 79, y); y += Math.max(8, lines.length * 5 + 3);
    };
    const section = title => { y += 3; doc.setFillColor(234, 239, 247); doc.rect(left, y - 5, right - left, 9, "F"); doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.text(title, left + 3, y + 1); y += 13; doc.setFontSize(9); };
    doc.setFont("helvetica", "bold"); doc.setFontSize(17); doc.setTextColor(10, 31, 77); doc.text("BANK COMMISSION INVOICE - DRAFT", left, y);
    doc.setFontSize(9); doc.setTextColor(80); doc.text("Not an IRP-generated e-invoice or digitally signed tax invoice", left, y + 7);
    y += 18; doc.setTextColor(0);
    section("1. Invoice / transaction details");
    line("Invoice number", form.number); line("Invoice date", form.date); line("Supply type", "B2B"); line("Place of supply", form.place); line("Reverse charge", form.reverseCharge ? "Yes" : "No");
    line("IRN (official only)", form.irn || "Not provided"); line("Ack number (official only)", form.ack || "Not provided");
    section("2. Supplier details"); line("Supplier", SUPPLIER.name); line("GSTIN", SUPPLIER.gstin); line("Address", SUPPLIER.address);
    section("3. Recipient bank details"); line("Bank", form.bank); line("Bank GSTIN", form.bankGstin); line("Bank address", form.bankAddress); line("Loan reference", form.loanRef);
    section("4. Service / tax details"); line("Description", form.description); line("SAC", form.sac); line("Quantity", "1");
    line("Taxable amount (INR)", rupees(base)); line("GST rate", `${rate}%`);
    line("CGST (INR)", rupees(cgst)); line("SGST (INR)", rupees(sgst)); line("IGST (INR)", rupees(igst));
    doc.setFont("helvetica", "bold"); line("Total (INR)", rupees(total));
    doc.setFontSize(9); doc.setTextColor(150, 50, 50);
    doc.text("DRAFT ONLY - Confirm GST treatment, SAC, invoice sequence and IRP requirements before issuing.", left, 280);
    doc.save(`bank-invoice-${form.number.replace(/[^a-zA-Z0-9_-]/g, "_")}.pdf`);
  }

  const input = (label, key, required = false, type = "text") => (
    <label key={key} style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 600 }}>{label}{required ? " *" : ""}
      <input type={type} required={required} value={form[key]} onChange={e => update(key, e.target.value)} style={fieldStyle} />
    </label>
  );
  return <main style={{ padding: 24, background: "#f5f7fb", minHeight: "100vh", color: "#0a1f4d" }}>
    <div style={{ maxWidth: 1040, margin: "auto" }}>
      <h1>Bank Commission Invoice</h1><p>Supplier: {SUPPLIER.name} | GSTIN: {SUPPLIER.gstin}</p>
      <p style={{ color: "#8a5018" }}>Draft invoice only. No official IRN, QR code or digital signature is generated.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 16, background: "white", borderRadius: 14, padding: 22 }}>
        {input("Invoice number", "number", true)}{input("Invoice date", "date", true, "date")}
        {input("Recipient bank", "bank", true)}{input("Bank GSTIN", "bankGstin", true)}
        {input("Bank address", "bankAddress")}{input("Place of supply (State)", "place", true)}
        {input("Loan / payout reference", "loanRef")}{input("Service description", "description")}
        {input("Service Accounting Code (SAC)", "sac", true)}{input("Taxable commission (INR)", "taxable", true, "number")}
        {input("GST rate (%) - verify", "rate", true, "number")}
        <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 600 }}>Tax breakdown - verify
          <select value={form.taxMode} onChange={e => update("taxMode", e.target.value)} style={fieldStyle}><option value="IGST">IGST</option><option value="CGST+SGST">CGST + SGST</option></select>
        </label>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" checked={form.reverseCharge} onChange={e => update("reverseCharge", e.target.checked)} />Reverse charge (verify)</label>
        {input("Official IRN (if obtained)", "irn")}{input("Official acknowledgement number", "ack")}
      </div>
      <section style={{ background: "white", borderRadius: 14, padding: 22, marginTop: 18 }}>
        <h2>Tax summary (preview)</h2>
        <p>Taxable: INR {valid ? rupees(base) : "-"} | CGST: INR {rupees(cgst)} | SGST: INR {rupees(sgst)} | IGST: INR {rupees(igst)}</p>
        <h3>Total: INR {valid ? rupees(total) : "-"}</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><button style={buttonStyle} onClick={save}>Save draft</button><button style={{ ...buttonStyle, background: "#a27c2e" }} onClick={download}>Download draft PDF</button><button style={{ ...buttonStyle, background: "#64748b" }} onClick={() => { setForm(blank()); setNotice(""); }}>New draft</button></div>
        <p role="status" aria-live="polite">{notice}</p>
      </section>
      <section style={{ background: "white", borderRadius: 14, padding: 22, marginTop: 18 }}><h2>Saved drafts</h2>
        {drafts.length === 0 ? <p>No drafts saved.</p> : drafts.map(d => <div key={d.number} style={{ padding: 12, borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}><span>{d.number} - {d.bank}</span><div><button style={buttonStyle} onClick={() => { setForm(d); setNotice("Draft loaded for editing."); }}>Edit</button> <button style={{ ...buttonStyle, background: "#b91c1c" }} onClick={() => { const next = drafts.filter(x => x.number !== d.number); localStorage.setItem(KEY, JSON.stringify(next)); setDrafts(next); }}>Delete</button></div></div>)}
      </section>
      <p style={{ fontSize: 12, color: "#64748b" }}>Browser-only demo storage. Do not enter real customer financial data or treat this as a compliant invoicing system until reviewed and connected to a secure backend.</p>
    </div>
  </main>;
}
