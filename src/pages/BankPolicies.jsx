import { useState } from "react";
import { loadPolicies, savePolicies, PRODUCTS } from "../data";
import { page, card, input, btn, th, td, badge, inr } from "../ui";

const today = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const NUM = [
  "minCibil",
  "minIncome",
  "maxFoir",
  "maxLtv",
  "minLoan",
  "maxLoan",
];

const FIELDS = [
  ["bank", "Bank", "text"],
  ["dsaCode", "DSA Code", "text"],
  ["employeePhone", "Employee Phone Number", "tel"],
  ["minCibil", "Min CIBIL", "number"],
  ["minIncome", "Min monthly income (₹)", "number"],
  ["maxFoir", "Max FOIR (%)", "number"],
  ["maxLtv", "Max LTV (%) - 0 if not applicable", "number"],
  ["minLoan", "Min loan (₹)", "number"],
  ["maxLoan", "Max loan (₹)", "number"],
  ["locations", "Cities (comma separated)", "text"],
  ["effective", "Effective date", "date"],
  ["expiry", "Expiry date", "date"],
];

const blank = () => ({
  bank: "",
  product: "Home Loan",
  dsaCode: "",
  employeePhone: "",
  minCibil: 700,
  minIncome: 25000,
  maxFoir: 50,
  maxLtv: 80,
  minLoan: 500000,
  maxLoan: 10000000,
  locations: "Hyderabad, Vijayawada, Visakhapatnam",
  effective: today(),
  expiry: "2027-12-31",
});

const formatLocations = (locations) => {
  if (Array.isArray(locations)) {
    return locations.join(", ");
  }
  return String(locations ?? "");
};

export default function BankPolicies() {
  const [policies, setPolicies] = useState(loadPolicies);
  const [form, setForm] = useState(null);
  const [q, setQ] = useState("");
  const [message, setMessage] = useState("");

  const commit = (list) => {
    try {
      savePolicies(list);
      setPolicies(list);
      setMessage("Changes saved successfully.");
      return true;
    } catch {
      setMessage("Unable to save changes.");
      return false;
    }
  };

  const save = (e) => {
    e.preventDefault();

    if (!form) return;

    const f = {
      ...form,
      bank: form.bank.trim(),
      dsaCode: form.dsaCode.trim(),
      employeePhone: form.employeePhone.trim(),
      locations: formatLocations(form.locations)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (!f.bank || !f.dsaCode || !f.employeePhone) {
      setMessage(
        "Please enter Bank, DSA Code and Employee Phone Number."
      );
      return;
    }

    if (!/^\+?[0-9\s()-]{7,20}$/.test(f.employeePhone)) {
      setMessage("Please enter a valid phone number.");
      return;
    }

    NUM.forEach((k) => {
      f[k] = Number(f[k]);
    });

    if (
      NUM.some((k) => !Number.isFinite(f[k]) || f[k] < 0) ||
      f.minLoan > f.maxLoan
    ) {
      setMessage("Please check the numeric values and loan range.");
      return;
    }

    if (f.effective && f.expiry && f.effective > f.expiry) {
      setMessage("Expiry date cannot be before effective date.");
      return;
    }

    let updated;

    if (f.id) {
      updated = policies.map((p) => {
        if (p.id !== f.id) return p;

        const version = (Number(p.version) || 0) + 1;

        return {
          ...p,
          ...f,
          version,
          history: [
            ...(Array.isArray(p.history) ? p.history : []),
            `v${version} edited on ${today()}`,
          ],
        };
      });
    } else {
      updated = [
        ...policies,
        {
          ...f,
          id: "POL" + Date.now(),
          version: 1,
          active: true,
          history: [`v1 created on ${today()}`],
        },
      ];
    }

    if (commit(updated)) {
      setForm(null);
    }
  };

  const toggle = (p) => {
    const updated = policies.map((x) =>
      x.id === p.id
        ? {
            ...x,
            active: !x.active,
            history: [
              ...(Array.isArray(x.history) ? x.history : []),
              `${x.active ? "Deactivated" : "Activated"} on ${today()}`,
            ],
          }
        : x
    );

    commit(updated);
  };

  const shown = policies.filter((p) =>
    [
      p.bank,
      p.product,
      p.dsaCode,
      p.employeePhone,
    ]
      .map((value) => String(value ?? ""))
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  const editPolicy = (p) => {
    setForm({
      ...blank(),
      ...p,
      dsaCode: p.dsaCode ?? "",
      employeePhone: p.employeePhone ?? "",
      locations: formatLocations(p.locations),
    });

    setMessage("");
  };

  return (
    <div style={page}>
      <h1>Bank Policies</h1>

      <p>
        Manage bank eligibility rules, DSA codes and employee
        contact information.
      </p>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "16px",
        }}
      >
        <input
          placeholder="Search bank, product, DSA code or phone"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ ...input, maxWidth: "320px" }}
        />

        <button
          type="button"
          style={btn()}
          onClick={() => {
            setForm(blank());
            setMessage("");
          }}
        >
          Add Policy
        </button>
      </div>

      {form && (
        <form
          onSubmit={save}
          style={{ ...card, marginBottom: "20px" }}
        >
          <h3 style={{ marginTop: 0 }}>
            {form.id
              ? `Edit Policy ${form.id}`
              : "New Bank Policy"}
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "12px",
            }}
          >
            <label>
              Product
              <select
                value={form.product}
                onChange={(e) =>
                  setForm({
                    ...form,
                    product: e.target.value,
                  })
                }
                style={input}
              >
                {PRODUCTS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            {FIELDS.map(([k, label, type]) => (
              <label key={k}>
                {label}

                <input
                  required
                  type={type}
                  value={form[k] ?? ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [k]: e.target.value,
                    })
                  }
                  style={input}
                />
              </label>
            ))}
          </div>

          <div
            style={{
              marginTop: "16px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <button type="submit" style={btn()}>
              Save Policy
            </button>

            <button
              type="button"
              style={btn("#64748b")}
              onClick={() => setForm(null)}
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
                "Product",
                "DSA Code",
                "Employee Phone",
                "Min CIBIL",
                "Min Income",
                "Max FOIR",
                "Max LTV",
                "Loan Range",
                "Status",
                "Actions",
              ].map((h) => (
                <th key={h} style={th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {shown.map((p) => {
              const expired = Boolean(
                p.expiry && p.expiry < today()
              );

              return (
                <tr key={p.id}>
                  <td style={td}>
                    <strong>{p.bank}</strong>
                  </td>

                  <td style={td}>{p.product}</td>

                  <td style={td}>
                    {p.dsaCode || "Not added"}
                  </td>

                  <td style={td}>
                    {p.employeePhone ? (
                      <a
                        href={`tel:${p.employeePhone.replace(
                          /[^+\d]/g,
                          ""
                        )}`}
                      >
                        {p.employeePhone}
                      </a>
                    ) : (
                      "Not added"
                    )}
                  </td>

                  <td style={td}>{p.minCibil}</td>

                  <td style={td}>
                    {inr(p.minIncome)}
                  </td>

                  <td style={td}>{p.maxFoir}%</td>

                  <td style={td}>
                    {p.maxLtv ? `${p.maxLtv}%` : "–"}
                  </td>

                  <td style={td}>
                    {inr(p.minLoan)} – {inr(p.maxLoan)}
                  </td>

                  <td style={td}>
                    <span
                      style={badge(
                        expired
                          ? "#f97316"
                          : p.active
                          ? "#16a34a"
                          : "#dc2626"
                      )}
                    >
                      {expired
                        ? "Expired"
                        : p.active
                        ? "Active"
                        : "Inactive"}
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
                      style={btn("#2563eb")}
                      onClick={() => editPolicy(p)}
                    >
                      Edit
                    </button>{" "}

                    <button
                      type="button"
                      style={btn(
                        p.active
                          ? "#dc2626"
                          : "#16a34a"
                      )}
                      onClick={() => toggle(p)}
                    >
                      {p.active
                        ? "Deactivate"
                        : "Activate"}
                    </button>
                  </td>
                </tr>
              );
            })}

            {shown.length === 0 && (
              <tr>
                <td
                  colSpan={11}
                  style={{
                    ...td,
                    textAlign: "center",
                    padding: "24px",
                  }}
                >
                  No bank policies found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}