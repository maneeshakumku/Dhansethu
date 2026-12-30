import { useState } from "react";
import { dsas } from "../data";

const STORAGE_KEY = "dhansetu_dsa_records";

const columns = [
  ["name", "Partner Name"],
  ["state", "State"],
  ["district", "District"],
  ["city", "City"],
  ["branch", "Branch"],
  ["bank", "Bank"],
  ["product", "Loan Product"],
  ["manager", "Manager"],
];

const buttonStyle = {
  padding: "9px 14px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
};

const inputStyle = {
  width: "140px",
  padding: "8px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  boxSizing: "border-box",
};

export default function DSACodes() {
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Use sample records if browser storage is unavailable.
    }

    return dsas.map((record) => ({ ...record }));
  });

  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  const saveRecords = (updated) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setRecords(updated);
      setMessage("Changes saved successfully.");
      return true;
    } catch {
      setMessage("Unable to save changes.");
      return false;
    }
  };

  const startEdit = (record) => {
    setEditing({
      ...record,
      originalCode: record.code,
    });

    setMessage("");
  };

  const updateField = (field, value) => {
    setEditing((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveEdit = () => {
    if (!editing) return;

    if (!editing.name.trim()) {
      setMessage("Partner name is required.");
      return;
    }

    const updated = records.map((record) =>
      record.code === editing.originalCode
        ? {
            ...record,
            name: editing.name.trim(),
            state: editing.state.trim(),
            district: editing.district.trim(),
            city: editing.city.trim(),
            branch: editing.branch.trim(),
            bank: editing.bank.trim(),
            product: editing.product.trim(),
            manager: editing.manager.trim(),
          }
        : record
    );

    if (saveRecords(updated)) {
      setEditing(null);
    }
  };

  const cancelEdit = () => {
    setEditing(null);
    setMessage("Editing cancelled.");
  };

  const toggleStatus = (code) => {
    const updated = records.map((record) =>
      record.code === code
        ? {
            ...record,
            active: !record.active,
          }
        : record
    );

    saveRecords(updated);
  };

  const filtered = records.filter((record) => {
    const query = search.trim().toLowerCase();

    return [
      record.code,
      record.name,
      record.state,
      record.district,
      record.city,
      record.branch,
      record.bank,
      record.product,
      record.manager,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  return (
    <main
      style={{
        padding: "24px",
        background: "#f8fafc",
        minHeight: "100vh",
        color: "#0f172a",
      }}
    >
      <h1>DSA Code Management</h1>

      <p style={{ color: "#64748b" }}>
        Manage DSA partners, locations, bank assignments
        and activation status.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginTop: "25px",
        }}
      >
        {[
          ["Total DSA Partners", records.length],
          [
            "Active Partners",
            records.filter((record) => record.active).length,
          ],
          [
            "Inactive Partners",
            records.filter((record) => !record.active).length,
          ],
        ].map(([label, value]) => (
          <div
            key={label}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
            }}
          >
            <p style={{ color: "#64748b", margin: 0 }}>
              {label}
            </p>

            <h2
              style={{
                marginBottom: 0,
                color: "#0a1f4d",
              }}
            >
              {value}
            </h2>
          </div>
        ))}
      </div>

      <input
        type="search"
        placeholder="Search DSA code, partner, location or bank..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          maxWidth: "450px",
          boxSizing: "border-box",
          margin: "25px 0",
          border: "1px solid #cbd5e1",
          borderRadius: "10px",
          fontSize: "15px",
        }}
      />

      <section
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            minWidth: "1250px",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#0a1f4d",
                color: "white",
              }}
            >
              <th style={{ padding: "14px" }}>
                DSA Code
              </th>

              {columns.map(([field, label]) => (
                <th key={field} style={{ padding: "14px" }}>
                  {label}
                </th>
              ))}

              <th style={{ padding: "14px" }}>
                Status
              </th>

              <th style={{ padding: "14px" }}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((record) => {
              const isEditing =
                editing?.originalCode === record.code;

              return (
                <tr
                  key={record.code}
                  style={{
                    borderBottom: "1px solid #e2e8f0",
                    background: isEditing
                      ? "#f0fdf4"
                      : "white",
                  }}
                >
                  <td
                    style={{
                      padding: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {record.code}
                  </td>

                  {columns.map(([field]) => (
                    <td
                      key={field}
                      style={{ padding: "10px" }}
                    >
                      {isEditing ? (
                        <input
                          aria-label={field}
                          value={editing[field] ?? ""}
                          onChange={(event) =>
                            updateField(
                              field,
                              event.target.value
                            )
                          }
                          style={inputStyle}
                        />
                      ) : (
                        record[field] || "-"
                      )}
                    </td>
                  ))}

                  <td style={{ padding: "12px" }}>
                    <span
                      style={{
                        padding: "6px 10px",
                        borderRadius: "20px",
                        background: record.active
                          ? "#dcfce7"
                          : "#fee2e2",
                        color: record.active
                          ? "#166534"
                          : "#991b1b",
                        fontWeight: "600",
                      }}
                    >
                      {record.active
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </td>

                  <td style={{ padding: "12px" }}>
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                      }}
                    >
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={saveEdit}
                            style={{
                              ...buttonStyle,
                              background: "#16a34a",
                              color: "white",
                            }}
                          >
                            Save
                          </button>

                          <button
                            type="button"
                            onClick={cancelEdit}
                            style={{
                              ...buttonStyle,
                              background: "#64748b",
                              color: "white",
                            }}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              startEdit(record)
                            }
                            disabled={editing !== null}
                            style={{
                              ...buttonStyle,
                              background: "#2563eb",
                              color: "white",
                              opacity:
                                editing !== null ? 0.5 : 1,
                            }}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              toggleStatus(record.code)
                            }
                            disabled={editing !== null}
                            style={{
                              ...buttonStyle,
                              background: record.active
                                ? "#dc2626"
                                : "#16a34a",
                              color: "white",
                              opacity:
                                editing !== null ? 0.5 : 1,
                            }}
                          >
                            {record.active
                              ? "Deactivate"
                              : "Activate"}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 3}
                  style={{
                    padding: "30px",
                    textAlign: "center",
                    color: "#64748b",
                  }}
                >
                  No DSA records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <p
        role="status"
        aria-live="polite"
        style={{
          marginTop: "20px",
          color: "#166534",
        }}
      >
        {message}
      </p>

      <p
        style={{
          marginTop: "20px",
          fontSize: "13px",
          color: "#64748b",
        }}
      >
        Demo mode: Changes are saved in this browser only.
      </p>
    </main>
  );
}