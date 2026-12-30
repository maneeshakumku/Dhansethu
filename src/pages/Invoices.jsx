import { useState } from "react";
import { jsPDF } from "jspdf";

const STORAGE_KEY = "dhan-setu-demo-invoices";

const invoiceTypes = [
  "Bank Invoice",
  "Connector Invoice",
  "DSA / Channel Partner Invoice",
];

const money = (value) =>
  Number(value).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const buttonStyle = {
  background: "#16a34a",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};

const cardStyle = {
  background: "white",
  padding: "24px",
  borderRadius: "16px",
  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
};

export default function Invoices() {
  const [type, setType] = useState("Bank Invoice");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [invoice, setInvoice] = useState(null);

  const [savedInvoices, setSavedInvoices] = useState(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  const [message, setMessage] = useState("");

  const createInvoice = (e) => {
    e.preventDefault();

    const value = Number(amount);

    if (
      !name.trim() ||
      !Number.isFinite(value) ||
      value <= 0
    ) {
      setMessage("Please enter a valid name and amount.");
      return;
    }

    const newInvoice = {
      id: crypto.randomUUID(),
      number: `DEMO-${Date.now()}`,
      type,
      name: name.trim(),
      amount: value,
      date: new Date().toISOString().slice(0, 10),
      status: "Draft",
    };

    setInvoice(newInvoice);
    setMessage("Invoice preview generated.");
  };

  const saveInvoice = () => {
    if (!invoice) return;

    if (savedInvoices.some((item) => item.id === invoice.id)) {
      setMessage("This invoice is already saved.");
      return;
    }

    const updated = [invoice, ...savedInvoices];

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setSavedInvoices(updated);
      setMessage("Invoice saved successfully.");
    } catch {
      setMessage("Unable to save. Browser storage may be full.");
    }
  };

  const downloadPDF = (item) => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("DHAN SETU", 20, 25);

    doc.setFontSize(11);
    doc.text("Loan Services Platform", 20, 33);

    doc.setDrawColor(22, 163, 74);
    doc.line(20, 40, 190, 40);

    doc.setFontSize(16);
    doc.text(item.type, 20, 55);

    doc.setFontSize(11);

    const details = [
      ["Invoice Number", item.number],
      ["Date", item.date],
      ["Partner / Bank", item.name],
      ["Amount (INR)", money(item.amount)],
      ["Status", item.status],
    ];

    let y = 72;

    details.forEach(([label, value]) => {
      doc.text(`${label}:`, 20, y);

      const lines = doc.splitTextToSize(
        String(value),
        105
      );

      doc.text(lines, 75, y);
      y += Math.max(12, lines.length * 6 + 5);
    });

    doc.setFontSize(10);
    doc.setTextColor(100);

    doc.text(
      "DEMO DRAFT - Not a tax invoice",
      20,
      Math.min(y + 20, 260)
    );

    doc.save(`${item.number}.pdf`);
  };

  const deleteInvoice = (id) => {
    const updated = savedInvoices.filter(
      (item) => item.id !== id
    );

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setSavedInvoices(updated);
      setMessage("Saved invoice deleted.");
    } catch {
      setMessage("Unable to update saved invoices.");
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "24px",
        color: "#0f172a",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <h1>Invoice Management</h1>

        <p>
          Create, save and download Dhan Setu invoice drafts.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginTop: "25px",
          }}
        >
          {invoiceTypes.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setType(item);
                setInvoice(null);
                setMessage("");
              }}
              style={{
                ...cardStyle,
                textAlign: "left",
                cursor: "pointer",
                border:
                  type === item
                    ? "2px solid #16a34a"
                    : "2px solid transparent",
              }}
            >
              <h3>{item}</h3>
              <p>Create invoice draft</p>
            </button>
          ))}
        </div>

        <section
          style={{
            ...cardStyle,
            marginTop: "25px",
          }}
        >
          <h2>Create {type}</h2>

          <form onSubmit={createInvoice}>
            <label>
              Bank / Connector / Partner Name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={120}
                style={{
                  display: "block",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px",
                  margin: "10px 0 20px",
                }}
              />
            </label>

            <label>
              Amount (INR)
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                style={{
                  display: "block",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px",
                  margin: "10px 0 20px",
                }}
              />
            </label>

            <button type="submit" style={buttonStyle}>
              Generate Preview
            </button>
          </form>
        </section>

        {invoice && (
          <section
            style={{
              ...cardStyle,
              marginTop: "25px",
            }}
          >
            <h2>Invoice Preview</h2>

            <p>Invoice: {invoice.number}</p>
            <p>Type: {invoice.type}</p>
            <p>Name: {invoice.name}</p>
            <p>Amount: INR {money(invoice.amount)}</p>
            <p>Status: {invoice.status}</p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <button
                type="button"
                onClick={saveInvoice}
                style={buttonStyle}
              >
                Save Invoice
              </button>

              <button
                type="button"
                onClick={() => downloadPDF(invoice)}
                style={{
                  ...buttonStyle,
                  background: "#2563eb",
                }}
              >
                Download PDF
              </button>
            </div>
          </section>
        )}

        <section
          style={{
            ...cardStyle,
            marginTop: "25px",
          }}
        >
          <h2>Saved Invoices</h2>

          {savedInvoices.length === 0 ? (
            <p>No saved invoices yet.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  minWidth: "650px",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr>
                    <th align="left">Invoice</th>
                    <th align="left">Type</th>
                    <th align="left">Name</th>
                    <th align="right">Amount</th>
                    <th align="left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {savedInvoices.map((item) => (
                    <tr key={item.id}>
                      <td style={{ padding: "12px 4px" }}>
                        {item.number}
                      </td>

                      <td>{item.type}</td>
                      <td>{item.name}</td>

                      <td align="right">
                        INR {money(item.amount)}
                      </td>

                      <td>
                        <button
                          type="button"
                          onClick={() => downloadPDF(item)}
                          style={{
                            ...buttonStyle,
                            background: "#2563eb",
                            marginRight: "8px",
                          }}
                        >
                          PDF
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteInvoice(item.id)}
                          style={{
                            ...buttonStyle,
                            background: "#dc2626",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p role="status" aria-live="polite">
          {message}
        </p>

        <p style={{ color: "#64748b", fontSize: "13px" }}>
          Demo only. Invoices are stored in this browser,
          not in a database.
        </p>
      </div>
    </main>
  );
}