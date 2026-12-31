import { useState } from "react";
import BankInvoice from "./BankInvoice";
import PartnerInvoice from "./PartnerInvoice";

const tabs = ["Bank", "Connector", "DSA / Channel Partner"];
export default function Invoice() {
  const [tab, setTab] = useState("Bank");
  return <main style={{ padding: 24, background: "#f1f5f9", minHeight: "100vh", color: "#0a1f4d" }}>
    <h1>Invoice Management</h1>
    <p>Choose a category to create, edit or download a saved draft.</p>
    <nav aria-label="Invoice categories" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
      {tabs.map(t => <button type="button" key={t} aria-pressed={tab === t} onClick={() => setTab(t)} style={{ padding: "12px 18px", borderRadius: 9, border: "1px solid #cbd5e1", background: tab === t ? "#0a1f4d" : "white", color: tab === t ? "white" : "#0a1f4d", cursor: "pointer" }}>{t} Invoice</button>)}
    </nav>
    {tab === "Bank" ? <BankInvoice /> : <PartnerInvoice key={tab} kind={tab} />}
  </main>;
}
