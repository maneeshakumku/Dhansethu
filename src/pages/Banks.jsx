import { useState } from "react";
import { loadPolicies, dsas } from "../data";
import { page, card, th, td, badge } from "../ui";

const STORAGE_KEY = "dhansetu_bank_records_v1";

const emptyBank = () => ({
  name: "",
  code: "",
  contact: "",
  phone: "",
});

const buttonStyle = (background) => ({
  background,
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  padding: "7px 12px",
  fontSize: "12px",
  fontWeight: 600,
  cursor: "pointer",
});

const inputStyle = {
  width: "100%",
  padding: "9px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  boxSizing: "border-box",
};

export default function Banks() {
  const [banks, setBanks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const policies = loadPolicies();

  const sourceNames = [
    ...policies.map((p) => p.bank),
    ...dsas.map((d) => d.bank),
  ].filter(Boolean);

  const names = [
    ...new Set([
      ...sourceNames,
      ...banks.map((b) => b.name),
    ]),
  ].sort((a, b) => a.localeCompare(b));

  const rows = names.map((bank) => {
    const pol = policies.filter((p) => p.bank === bank);
    const saved = banks.find((b) => b.name === bank);

    return {
      bank,
      code: saved?.code || "",
      contact: saved?.contact || "",
      phone: saved?.phone || "",
      products:
        [...new Set(pol.map((p) => p.product))]
          .join(", ") || "–",
      policies: pol.filter((p) => p.active).length,
      dsas: dsas.filter(
        (d) => d.bank === bank && d.active
      ).length,
      managed: Boolean(saved),
    };
  });

  const filtered = rows.filter((r) =>
    [
      r.bank,
      r.code,
      r.contact,
      r.phone,
      r.products,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const persist = (updated) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setBanks(updated);
      setMessage("Bank details saved successfully.");
      return true;
    } catch {
      setMessage("Unable to save bank details.");
      return false;
    }
  };

  const addBank = () => {
    setForm({
      ...emptyBank(),
      originalName: null,
    });
    setMessage("");
  };

  const editBank = (row) => {
    setForm({
      name: row.bank,
      code: row.code,
      contact: row.contact,
      phone: row.phone,
      originalName: row.bank,
    });
    setMessage("");
  };

  const saveBank = (event) => {
    event.preventDefault();

    if (!form) return;

    const name = form.name.trim();

    if (!name) {
      setMessage("Bank name is required.");
      return;
    }

    const duplicate = names.some(
      (bank) =>
        bank.toLowerCase() === name.toLowerCase() &&
        bank !== form.originalName
    );

    if (duplicate) {
      setMessage("This bank already exists.");
      return;
    }

    // Prevent renaming a bank referenced by policies/DSAs.
    if (
      form.originalName &&
      name !== form.originalName &&
      sourceNames.includes(form.originalName)
    ) {
      setMessage(
        "This bank is linked to policies or DSA records. " +
        "Keep its name unchanged to preserve those links."
      );
      return;
    }

    const record = {
      name,
      code: form.code.trim(),
      contact: form.contact.trim(),
      phone: form.phone.trim(),
    };

    const updated = [
      ...banks.filter(
        (b) => b.name !== form.originalName
      ),
      record,
    ];

    if (persist(updated)) {
      setForm(null);
    }
  };

  const deleteBank = (row) => {
    if (!row.managed) {
      setMessage(
        "This bank comes from existing policies or DSA records."
      );
      return;
    }

    const confirmed = window.confirm(
      `Delete ${row.bank} from Bank Management?`
    );

    if (!confirmed) return;

    const updated = banks.filter(
      (b) => b.name !== row.bank
    );

    if (persist(updated)) {
      setMessage(
        "Bank management record deleted. " +
        "Related policies and DSA records were not deleted."
      );
    }
  };

  return (
    <div style={page}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ marginBottom: "6px" }}>
            Banks
          </h1>

          <p style={{ marginTop: 0 }}>
            Manage partner banks and view their active
            policies and DSA codes.
          </p>
        </div>

        <button
          type="button"
          onClick={addBank}
          style={buttonStyle("#0a1f4d")}
        >
          + Add Bank
        </button>
      </div>

      <input
        type="search"
        placeholder="Search banks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          ...inputStyle,
          maxWidth: "320px",
          marginBottom: "16px",
        }}
      />

      {form && (
        <form
          onSubmit={saveBank}
          style={{
            ...card,
            marginBottom: "20px",
          }}
        >
          <h3 style={{ marginTop: 0 }}>
            {form.originalName
              ? "Edit Bank"
              : "Add New Bank"}
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "12px",
            }}
          >
            {[
              ["name", "Bank Name"],
              ["code", "Bank Code"],
              ["contact", "Contact Person"],
              ["phone", "Phone Number"],
            ].map(([field, label]) => (
              <label key={field}>
                {label}

                <input
                  required={field === "name"}
                  type={field === "phone" ? "tel" : "text"}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [field]: e.target.value,
                    })
                  }
                  style={inputStyle}
                />
              </label>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "16px",
            }}
          >
            <button
              type="submit"
              style={buttonStyle("#16a34a")}
            >
              Save Bank
            </button>

            <button
              type="button"
              onClick={() => setForm(null)}
              style={buttonStyle("#64748b")}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <p role="status" aria-live="polite">
        {message}
      </p>

      <div style={{ ...card, overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              {[
                "Bank",
                "Bank Code",
                "Contact Person",
                "Phone",
                "Products",
                "Active Policies",
                "Active DSA Codes",
                "Status",
                "Actions",
              ].map((heading) => (
                <th key={heading} style={th}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filtered.map((row) => (
              <tr key={row.bank}>
                <td style={td}>
                  <strong>{row.bank}</strong>
                </td>

                <td style={td}>
                  {row.code || "–"}
                </td>

                <td style={td}>
                  {row.contact || "–"}
                </td>

                <td style={td}>
                  {row.phone || "–"}
                </td>

                <td style={td}>
                  {row.products}
                </td>

                <td style={td}>
                  {row.policies}
                </td>

                <td style={td}>
                  {row.dsas}
                </td>

                <td style={td}>
                  <span
                    style={badge(
                      row.policies
                        ? "#16a34a"
                        : "#64748b"
                    )}
                  >
                    {row.policies
                      ? "Connected"
                      : "No active policy"}
                  </span>
                </td>

                <td
                  style={{
                    ...td,
                    whiteSpace: "nowrap",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => editBank(row)}
                    style={buttonStyle("#2563eb")}
                  >
                    Edit
                  </button>{" "}

                  <button
                    type="button"
                    onClick={() => deleteBank(row)}
                    disabled={!row.managed}
                    title={
                      row.managed
                        ? "Delete bank management record"
                        : "Bank is sourced from policies or DSA records"
                    }
                    style={{
                      ...buttonStyle("#dc2626"),
                      opacity: row.managed ? 1 : 0.45,
                      cursor: row.managed
                        ? "pointer"
                        : "not-allowed",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  style={{
                    ...td,
                    textAlign: "center",
                  }}
                >
                  No banks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p
        style={{
          fontSize: "12px",
          color: "#64748b",
          marginTop: "14px",
        }}
      >
        Bank management details are saved in this
        browser. Deleting a management record does not
        delete linked policies or DSA records.
      </p>
    </div>
  );
}