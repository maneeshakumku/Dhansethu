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

const emptyRecord = () => ({
  code: "",
  name: "",
  state: "",
  district: "",
  city: "",
  branch: "",
  bank: "",
  product: "",
  manager: "",
  active: true,
});

const buttonStyle = {
  padding: "6px 10px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "12px",
};

const inputStyle = {
  width: "100%",
  padding: "7px 9px",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  boxSizing: "border-box",
  fontSize: "13px",
};

const cellStyle = {
  padding: "8px 10px",
  fontSize: "12px",
  borderBottom: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};

export default function DSACodes() {
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fall back to initial records.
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

  const startAdd = () => {
    setEditing({
      ...emptyRecord(),
      isNew: true,
    });
    setMessage("");
  };

  const startEdit = (record) => {
    setEditing({
      ...record,
      originalCode: record.code,
      isNew: false,
    });
    setMessage("");
  };

  const updateField = (field, value) => {
    setEditing((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveRecord = (event) => {
    event.preventDefault();

    if (!editing) return;

    const code = String(editing.code ?? "").trim();
    const name = String(editing.name ?? "").trim();

    if (!code || !name) {
      setMessage("DSA Code and Partner Name are required.");
      return;
    }

    const duplicate = records.some(
      (record) =>
        String(record.code).toLowerCase() ===
          code.toLowerCase() &&
        (editing.isNew ||
          record.code !== editing.originalCode)
    );

    if (duplicate) {
      setMessage("This DSA code already exists.");
      return;
    }

    const cleaned = {
      ...editing,
      code,
      name,
    };

    columns.forEach(([field]) => {
      cleaned[field] = String(
        editing[field] ?? ""
      ).trim();
    });

    delete cleaned.originalCode;
    delete cleaned.isNew;

    let updated;

    if (editing.isNew) {
      updated = [...records, cleaned];
    } else {
      updated = records.map((record) =>
        record.code === editing.originalCode
          ? cleaned
          : record
      );
    }

    if (saveRecords(updated)) {
      setEditing(null);
    }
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
      ...columns.map(([field]) => record[field]),
    ]
      .map((value) => String(value ?? ""))
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  const activeCount = records.filter(
    (record) => record.active
  ).length;

  return (
    <main
      style={{
        padding: "16px",
        background: "#f8fafc",
        color: "#0f172a",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "14px",
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "22px",
              color: "#0a1f4d",
            }}
          >
            DSA Codes
          </h2>

          <p
            style={{
              color: "#64748b",
              fontSize: "12px",
              margin: "5px 0 0",
            }}
          >
            Manage DSA partners and bank assignments.
          </p>
        </div>

        <button
          type="button"
          onClick={startAdd}
          disabled={editing !== null}
          style={{
            ...buttonStyle,
            background: "#0a1f4d",
            color: "white",
            padding: "9px 14px",
            opacity: editing ? 0.5 : 1,
          }}
        >
          + Add DSA Code
        </button>
      </div>

      {/* COMPACT SUMMARY */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "14px",
        }}
      >
        {[
          ["Total", records.length],
          ["Active", activeCount],
          ["Inactive", records.length - activeCount],
        ].map(([label, value]) => (
          <div
            key={label}
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "9px 14px",
              minWidth: "100px",
              display: "flex",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color: "#64748b",
              }}
            >
              {label}
            </span>

            <strong
              style={{
                fontSize: "17px",
                color: "#0a1f4d",
              }}
            >
              {value}
            </strong>
          </div>
        ))}
      </div>

      {/* ADD / EDIT FORM */}
      {editing && (
        <form
          onSubmit={saveRecord}
          style={{
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "16px",
            marginBottom: "14px",
          }}
        >
          <h3
            style={{
              margin: "0 0 14px",
              fontSize: "16px",
              color: "#0a1f4d",
            }}
          >
            {editing.isNew
              ? "Add New DSA Code"
              : "Edit DSA Record"}
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "12px",
            }}
          >
            <label style={{ fontSize: "12px" }}>
              DSA Code
              <input
                required
                value={editing.code ?? ""}
                disabled={!editing.isNew}
                onChange={(e) =>
                  updateField("code", e.target.value)
                }
                style={inputStyle}
              />
            </label>

            {columns.map(([field, label]) => (
              <label
                key={field}
                style={{ fontSize: "12px" }}
              >
                {label}

                <input
                  required={field === "name"}
                  value={editing[field] ?? ""}
                  onChange={(e) =>
                    updateField(field, e.target.value)
                  }
                  style={inputStyle}
                />
              </label>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              marginTop: "14px",
            }}
          >
            <button
              type="submit"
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
              onClick={() => {
                setEditing(null);
                setMessage("");
              }}
              style={{
                ...buttonStyle,
                background: "#64748b",
                color: "white",
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* SEARCH */}
      <input
        type="search"
        placeholder="Search DSA code, partner or bank..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          ...inputStyle,
          maxWidth: "340px",
          marginBottom: "14px",
          background: "white",
        }}
      />

      {/* COMPACT TABLE */}
      <section
        style={{
          background: "white",
          border: "1px solid #e2e8f0",
          borderRadius: "10px",
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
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
              <th style={cellStyle}>DSA Code</th>

              {columns.map(([field, label]) => (
                <th key={field} style={cellStyle}>
                  {label}
                </th>
              ))}

              <th style={cellStyle}>Status</th>
              <th style={cellStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((record) => (
              <tr key={record.code}>
                <td
                  style={{
                    ...cellStyle,
                    fontWeight: 600,
                  }}
                >
                  {record.code}
                </td>

                {columns.map(([field]) => (
                  <td key={field} style={cellStyle}>
                    {record[field] || "-"}
                  </td>
                ))}

                <td style={cellStyle}>
                  <span
                    style={{
                      color: record.active
                        ? "#166534"
                        : "#991b1b",
                      fontWeight: 600,
                    }}
                  >
                    {record.active
                      ? "Active"
                      : "Inactive"}
                  </span>
                </td>

                <td style={cellStyle}>
                  <div
                    style={{
                      display: "flex",
                      gap: "6px",
                    }}
                  >
                    <button
                      type="button"
                      disabled={editing !== null}
                      onClick={() => startEdit(record)}
                      style={{
                        ...buttonStyle,
                        background: "#2563eb",
                        color: "white",
                        opacity: editing ? 0.5 : 1,
                      }}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      disabled={editing !== null}
                      onClick={() =>
                        toggleStatus(record.code)
                      }
                      style={{
                        ...buttonStyle,
                        background: record.active
                          ? "#dc2626"
                          : "#16a34a",
                        color: "white",
                        opacity: editing ? 0.5 : 1,
                      }}
                    >
                      {record.active
                        ? "Deactivate"
                        : "Activate"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 3}
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "#64748b",
                    fontSize: "13px",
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
          marginTop: "12px",
          fontSize: "12px",
          color: "#166534",
        }}
      >
        {message}
      </p>

      <p
        style={{
          marginTop: "10px",
          fontSize: "11px",
          color: "#64748b",
        }}
      >
        Demo mode: Changes are saved in this browser only.
      </p>
    </main>
  );
}