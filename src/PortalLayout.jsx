import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ROLE_LABEL } from "./data";

const styles = `
.ds-shell {
  display: flex;
  min-height: 100vh;
  background: #f3f6fb;
  color: #14213d;
  font-family: Inter, Arial, sans-serif;
}

.ds-shell * {
  box-sizing: border-box;
}

.ds-side {
  width: 260px;
  flex-shrink: 0;
  background: #0a1f4d;
  color: white;
  height: 100vh;
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  transition: width .2s ease;
  z-index: 20;
}

.ds-side.collapsed {
  width: 76px;
}

.ds-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 16px;
  border-bottom: 1px solid rgba(255,255,255,.12);
}

.ds-brand a {
  display: flex;
  align-items: center;
  min-width: 0;
  text-decoration: none;
}

.ds-brand-text {
  color: white;
  font-size: 17px;
  font-weight: 750;
  letter-spacing: .2px;
}

.ds-brand-sub {
  display: block;
  margin-top: 3px;
  font-size: 11px;
  color: #e3c15a;
}

.ds-nav-wrap {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 10px;
}

.ds-nav-label {
  color: #91a5ca;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  padding: 8px 12px 12px;
}

.ds-search {
  width: 100%;
  padding: 11px 12px;
  margin-bottom: 14px;
  background: #173367;
  border: 1px solid #37507e;
  border-radius: 9px;
  color: white;
  outline: none;
}

.ds-search::placeholder {
  color: #b8c5df;
}

.ds-search:focus {
  border-color: #e3c15a;
}

.ds-links {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ds-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 10px;
  color: #dce5f5;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: background .15s ease;
}

.ds-link:hover {
  background: rgba(255,255,255,.10);
  color: white;
}

.ds-link.active {
  background: #e3c15a;
  color: #0a1f4d;
  font-weight: 700;
}

.ds-link-icon {
  width: 23px;
  flex-shrink: 0;
  text-align: center;
  font-size: 17px;
}

.ds-link-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ds-side-footer {
  padding: 16px;
  border-top: 1px solid rgba(255,255,255,.12);
}

.ds-user {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 14px;
}

.ds-avatar {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #e3c15a;
  color: #0a1f4d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}

.ds-user-name {
  font-size: 13px;
  font-weight: 700;
}

.ds-user-role {
  font-size: 12px;
  color: #e3c15a;
  margin-top: 3px;
}

.ds-logout {
  width: 100%;
  padding: 11px;
  background: transparent;
  border: 1px solid #e3c15a;
  border-radius: 9px;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.ds-logout:hover {
  background: #e3c15a;
  color: #0a1f4d;
}

.ds-main {
  flex: 1;
  min-width: 0;
}

.ds-topbar {
  height: 76px;
  background: white;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 28px;
}

.ds-top-left {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.ds-menu-btn {
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 9px;
  padding: 9px 12px;
  cursor: pointer;
  color: #0a1f4d;
  font-size: 18px;
}

.ds-menu-btn:hover {
  background: #f1f5f9;
}

.ds-page-title {
  margin: 0;
  font-size: 21px;
  color: #0a1f4d;
  font-weight: 750;
}

.ds-breadcrumb {
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}

.ds-top-user {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #475569;
  font-size: 13px;
}

.ds-top-dot {
  width: 9px;
  height: 9px;
  background: #16a34a;
  border-radius: 50%;
}

.ds-content {
  min-height: calc(100vh - 76px);
  padding: 0;
}

.ds-side.collapsed .ds-brand-text,
.ds-side.collapsed .ds-brand-sub,
.ds-side.collapsed .ds-nav-label,
.ds-side.collapsed .ds-search,
.ds-side.collapsed .ds-link-text,
.ds-side.collapsed .ds-user-name,
.ds-side.collapsed .ds-user-role,
.ds-side.collapsed .ds-logout {
  display: none;
}

.ds-side.collapsed .ds-link {
  justify-content: center;
  padding: 12px;
}

.ds-side.collapsed .ds-user {
  justify-content: center;
  margin-bottom: 0;
}

.ds-mobile-overlay {
  display: none;
}

.ds-link:focus-visible,
.ds-menu-btn:focus-visible,
.ds-logout:focus-visible,
.ds-search:focus-visible {
  outline: 3px solid #e3c15a;
  outline-offset: 2px;
}

@media (max-width: 800px) {
  .ds-side {
    position: fixed;
    left: 0;
    top: 0;
    width: 270px;
    height: 100vh;
    transform: translateX(-100%);
    transition: transform .2s ease;
  }

  .ds-side.mobile-open {
    transform: translateX(0);
  }

  .ds-side.collapsed {
    width: 270px;
  }

  .ds-side.collapsed .ds-brand-text,
  .ds-side.collapsed .ds-brand-sub,
  .ds-side.collapsed .ds-nav-label,
  .ds-side.collapsed .ds-search,
  .ds-side.collapsed .ds-link-text,
  .ds-side.collapsed .ds-user-name,
  .ds-side.collapsed .ds-user-role,
  .ds-side.collapsed .ds-logout {
    display: revert;
  }

  .ds-side.collapsed .ds-link {
    justify-content: flex-start;
    padding: 11px 13px;
  }

  .ds-side.collapsed .ds-user {
    justify-content: flex-start;
    margin-bottom: 14px;
  }

  .ds-mobile-overlay.visible {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.45);
    z-index: 15;
  }

  .ds-topbar {
    padding: 0 15px;
    height: 68px;
  }

  .ds-page-title {
    font-size: 17px;
  }

  .ds-top-user {
    display: none;
  }

  .ds-content {
    min-height: calc(100vh - 68px);
  }
}
`;

const icons = {
  Dashboard: "▦",
  HR: "♙",
  PF: "◈",
  ESI: "✚",
  Payroll: "▤",
  CRM: "◎",
  Customers: "♧",
  Loans: "↗",
  Accounts: "▣",
  Invoice: "▧",
  Invoices: "▧",
  Banks: "▥",
  "Bank Policies": "◇",
  "Bank Recommendation": "✦",
  "DSA Codes": "♙",
  "Location/Map": "⌖",
  Reports: "▥",
  Admin: "⚙",
};

export default function PortalLayout({
  user,
  links = [],
  current,
  onLogout,
  children,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const activePage =
    links.find((item) => item.path === current)?.label ||
    "Dashboard";

  const filteredLinks = links.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [current]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  const toggleMenu = () => {
    if (window.innerWidth <= 800) {
      setMobileOpen((value) => !value);
    } else {
      setCollapsed((value) => !value);
    }
  };

  return (
    <div className="ds-shell">
      <style>{styles}</style>

      <div
        className={
          "ds-mobile-overlay" +
          (mobileOpen ? " visible" : "")
        }
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="ds-sidebar"
        className={
          "ds-side" +
          (collapsed ? " collapsed" : "") +
          (mobileOpen ? " mobile-open" : "")
        }
      >
        <div className="ds-brand">
          <a href="#/" aria-label="Dhan Setu home">
            <Logo size={40} />
          </a>

          {!collapsed && (
            <div>
              <div className="ds-brand-text">
                Dhan Setu
              </div>

              <span className="ds-brand-sub">
                Business Operations Portal
              </span>
            </div>
          )}
        </div>

        <div className="ds-nav-wrap">
          <div className="ds-nav-label">
            Main Navigation
          </div>

          <input
            className="ds-search"
            type="search"
            placeholder="Search modules..."
            aria-label="Search modules"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <nav
            className="ds-links"
            aria-label="Portal navigation"
          >
            {filteredLinks.map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                title={item.label}
                aria-current={
                  current === item.path
                    ? "page"
                    : undefined
                }
                onClick={() => setMobileOpen(false)}
                className={
                  "ds-link" +
                  (current === item.path
                    ? " active"
                    : "")
                }
              >
                <span
                  className="ds-link-icon"
                  aria-hidden="true"
                >
                  {icons[item.label] || "•"}
                </span>

                <span className="ds-link-text">
                  {item.label}
                </span>
              </a>
            ))}

            {filteredLinks.length === 0 && (
              <p
                style={{
                  padding: "12px",
                  color: "#cbd5e1",
                  fontSize: "13px",
                }}
              >
                No matching modules
              </p>
            )}
          </nav>
        </div>

        <div className="ds-side-footer">
          {user && (
            <div className="ds-user">
              <div className="ds-avatar">
                {(user.name || "U")
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>
                <div className="ds-user-name">
                  {user.name}
                </div>

                <div className="ds-user-role">
                  {ROLE_LABEL[user.role] || user.role}
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            className="ds-logout"
            onClick={onLogout}
            title="Sign out"
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="ds-main">
        <header className="ds-topbar">
          <div className="ds-top-left">
            <button
              type="button"
              className="ds-menu-btn"
              onClick={toggleMenu}
              aria-label="Toggle navigation"
              aria-controls="ds-sidebar"
              aria-expanded={
                mobileOpen || (!collapsed && window.innerWidth > 800)
              }
            >
              ☰
            </button>

            <div>
              <h1 className="ds-page-title">
                {activePage}
              </h1>

              <div className="ds-breadcrumb">
                Dhan Setu / {activePage}
              </div>
            </div>
          </div>

          <div className="ds-top-user">
            <span className="ds-top-dot" />

            <span>
              {user?.name || "User"}
            </span>
          </div>
        </header>

        <main className="ds-content" id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}