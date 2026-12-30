import Logo from "../Logo";

const loanServices = [
  {
    icon: "⌂",
    title: "Home Loans",
    description:
      "Explore financing options for purchasing or building your home.",
  },
  {
    icon: "▣",
    title: "Loan Against Property",
    description:
      "Explore secured loan options against eligible property.",
  },
  {
    icon: "↗",
    title: "Business Loans",
    description:
      "Discover financing options to support business needs and growth.",
  },
  {
    icon: "◇",
    title: "Personal Loans",
    description:
      "Explore personal financing options based on lender eligibility.",
  },
];

const platformModules = [
  "CRM & Lead Management",
  "Loan Processing",
  "Customer KYC",
  "HR & Payroll",
  "Accounts & Invoices",
  "Bank Policy Management",
  "DSA Management",
  "Business Reports",
];

const workflow = [
  "Lead",
  "Customer",
  "KYC",
  "Loan",
  "Bank Login",
  "Sanction",
  "Disbursement",
];

const styles = `
.dh-home {
  font-family: Inter, Arial, sans-serif;
  background: #f7f9fc;
  color: #0a1f4d;
}

.dh-home * {
  box-sizing: border-box;
}

.dh-nav {
  background: #0a1f4d;
  padding: 16px 28px;
}

.dh-nav-inner {
  max-width: 1250px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.dh-nav-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 22px;
}

.dh-nav-links a {
  color: white;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
}

.dh-nav-links a:hover {
  color: #e3c15a;
}

.dh-nav-links .dh-login {
  background: #e3c15a;
  color: #0a1f4d;
  padding: 11px 18px;
  border-radius: 9px;
}

.dh-hero {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 80% 35%,
      #244a87 0%,
      transparent 45%
    ),
    linear-gradient(135deg, #06142f, #0a1f4d);
  color: white;
}

.dh-hero::after {
  content: "";
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  right: -200px;
  bottom: -300px;
  background: rgba(227,193,90,.08);
  pointer-events: none;
}

.dh-hero-inner {
  max-width: 1250px;
  margin: auto;
  padding: 100px 28px;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 60px;
}

.dh-eyebrow {
  display: inline-block;
  border: 1px solid rgba(227,193,90,.6);
  color: #e3c15a;
  border-radius: 30px;
  padding: 9px 16px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.dh-hero h1 {
  font-size: clamp(40px, 5vw, 68px);
  line-height: 1.12;
  letter-spacing: -1.5px;
  margin: 25px 0;
}

.dh-gold {
  color: #e3c15a;
}

.dh-hero p {
  max-width: 580px;
  color: #dce5f5;
  line-height: 1.8;
  font-size: 18px;
}

.dh-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 32px;
}

.dh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 24px;
  min-height: 48px;
  border-radius: 10px;
  font-weight: 700;
  text-decoration: none;
  transition: transform .2s, background .2s;
}

.dh-btn:hover {
  transform: translateY(-3px);
}

.dh-primary {
  background: #e3c15a;
  color: #0a1f4d;
}

.dh-secondary {
  color: white;
  border: 1px solid #cbd5e1;
  background: rgba(255,255,255,.06);
}

.dh-highlights {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  margin-top: 35px;
  color: #e3c15a;
  font-size: 13px;
  font-weight: 600;
}

.dh-visual {
  position: relative;
  min-width: 0;
}

.dh-visual-glow {
  position: absolute;
  inset: 10%;
  background: #e3c15a;
  opacity: .12;
  filter: blur(65px);
  border-radius: 50%;
}

.dh-finance-card {
  position: relative;
  background: rgba(255,255,255,.97);
  border-radius: 22px;
  padding: 30px;
  color: #0a1f4d;
  box-shadow: 0 25px 70px rgba(0,0,0,.25);
}

.dh-finance-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
  font-size: 12px;
  font-weight: 800;
}

.dh-badge {
  background: #edf2fc;
  color: #0a1f4d;
  padding: 7px 10px;
  border-radius: 20px;
  font-size: 10px;
}

.dh-finance-card h3 {
  font-size: 27px;
  margin: 28px 0 8px;
}

.dh-finance-card > p {
  color: #64748b;
  margin-bottom: 25px;
  font-size: 14px;
}

.dh-finance-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 15px 0;
  border-bottom: 1px solid #e2e8f0;
  font-size: 14px;
}

.dh-finance-item strong {
  color: #a8841a;
}

.dh-finance-footer {
  background: #0a1f4d;
  color: #e3c15a;
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  margin-top: 25px;
  font-weight: 700;
  font-size: 13px;
}

.dh-section {
  padding: 85px 24px;
}

.dh-container {
  max-width: 1200px;
  margin: auto;
}

.dh-heading {
  text-align: center;
  margin-bottom: 45px;
}

.dh-heading h2 {
  font-size: clamp(28px, 4vw, 40px);
  margin: 0 0 15px;
}

.dh-heading p {
  color: #64748b;
  max-width: 720px;
  margin: auto;
  line-height: 1.7;
}

.dh-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0,1fr));
  gap: 20px;
}

.dh-card {
  background: white;
  border: 1px solid #e5eaf3;
  border-radius: 18px;
  padding: 28px;
  box-shadow: 0 8px 25px rgba(10,31,77,.05);
  transition: transform .2s, box-shadow .2s;
}

.dh-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 35px rgba(10,31,77,.12);
}

.dh-icon {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
  background: #edf2fc;
  color: #0a1f4d;
  font-size: 24px;
  margin-bottom: 20px;
}

.dh-card h3 {
  margin: 0 0 12px;
  font-size: 18px;
}

.dh-card p {
  color: #64748b;
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.dh-platform {
  background: white;
}

.dh-module-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 15px;
}

.dh-module {
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-weight: 600;
  background: #f8fafc;
}

.dh-module::before {
  content: "✓";
  color: #a8841a;
  margin-right: 10px;
}

.dh-workflow {
  background: #0a1f4d;
  color: white;
}

.dh-workflow .dh-heading p {
  color: #cbd5e1;
}

.dh-stages {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.dh-stage {
  flex: 1 1 130px;
  max-width: 190px;
  background: #17366c;
  border: 1px solid #375586;
  border-radius: 12px;
  padding: 20px 15px;
  text-align: center;
  font-weight: 700;
}

.dh-stage span {
  display: block;
  color: #e3c15a;
  font-size: 12px;
  margin-bottom: 9px;
}

.dh-contact {
  background: linear-gradient(135deg,#102b5e,#0a1f4d);
  color: white;
  text-align: center;
}

.dh-contact p {
  color: #dce5f5;
  line-height: 1.8;
}

.dh-contact .dh-actions {
  justify-content: center;
}

.dh-footer {
  background: #071632;
  color: white;
  text-align: center;
  padding: 45px 24px;
}

.dh-footer p {
  color: #cbd5e1;
  line-height: 1.7;
  font-size: 13px;
}

.dh-footer a {
  color: #e3c15a;
}

.dh-home a:focus-visible {
  outline: 3px solid #e3c15a;
  outline-offset: 4px;
}

@media(max-width:1000px) {
  .dh-grid,
  .dh-module-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }
}

@media(max-width:900px) {
  .dh-hero-inner {
    grid-template-columns: 1fr;
    padding: 70px 24px;
    gap: 45px;
  }

  .dh-hero-copy {
    text-align: center;
  }

  .dh-hero p {
    margin-left: auto;
    margin-right: auto;
  }

  .dh-actions,
  .dh-highlights {
    justify-content: center;
  }

  .dh-visual {
    max-width: 520px;
    width: 100%;
    margin: auto;
  }
}

@media(max-width:600px) {
  .dh-nav {
    padding: 16px;
  }

  .dh-nav-links {
    gap: 14px;
  }

  .dh-hero-inner {
    padding: 60px 18px;
  }

  .dh-hero h1 {
    font-size: 40px;
  }

  .dh-section {
    padding: 65px 18px;
  }

  .dh-grid,
  .dh-module-grid {
    grid-template-columns: 1fr;
  }

  .dh-finance-card {
    padding: 22px;
  }
}

@media(prefers-reduced-motion:reduce) {
  .dh-btn,
  .dh-card {
    transition: none;
  }

  .dh-btn:hover,
  .dh-card:hover {
    transform: none;
  }
}
`;

export default function Home({ signedIn }) {
  return (
    <div className="dh-home">
      <style>{styles}</style>

      {/* NAVIGATION */}
      <nav className="dh-nav">
        <div className="dh-nav-inner">
          <a href="#/" aria-label="Dhan Setu homepage">
            <Logo />
          </a>

          <div className="dh-nav-links">
            <a href="#services">Loan Services</a>
            <a href="#platform">Our Platform</a>
            <a href="#workflow">How It Works</a>
            <a href="#contact">Contact</a>

            <a
              className="dh-login"
              href={signedIn ? "#/dashboard" : "#/login"}
            >
              {signedIn ? "Dashboard" : "Staff Login"}
            </a>
          </div>
        </div>
      </nav>

      {/* PREMIUM HERO */}
      <section className="dh-hero">
        <div className="dh-hero-inner">
          <div className="dh-hero-copy">
            <span className="dh-eyebrow">
              DHAN SETU LOAN SERVICES
            </span>

            <h1>
              Finance Made Simple.
              <br />
              <span className="dh-gold">
                Opportunities Made Possible.
              </span>
            </h1>

            <p>
              Connecting customers, lending partners and
              financial opportunities through streamlined
              loan services and technology-driven operations.
            </p>

            <div className="dh-actions">
              <a
                href="#services"
                className="dh-btn dh-primary"
              >
                Explore Loan Services
              </a>

              <a
                href="#contact"
                className="dh-btn dh-secondary"
              >
                Contact Our Team
              </a>
            </div>

            <div className="dh-highlights">
              <span>✓ Loan Assistance</span>
              <span>✓ Banking Network</span>
              <span>✓ Digital Operations</span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="dh-visual">
            <div className="dh-visual-glow" />

            <div className="dh-finance-card">
              <div className="dh-finance-top">
                <span>DHAN SETU</span>

                <span className="dh-badge">
                  PLATFORM PREVIEW
                </span>
              </div>

              <h3>Your Financial Bridge</h3>

              <p>Connected Loan Services</p>

              {[
                ["Customer Onboarding", "01"],
                ["Loan Processing", "02"],
                ["Bank Coordination", "03"],
                ["Application Tracking", "04"],
              ].map(([label, number]) => (
                <div className="dh-finance-item" key={label}>
                  <span>{label}</span>
                  <strong>{number}</strong>
                </div>
              ))}

              <div className="dh-finance-footer">
                Simplifying Every Step
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN SERVICES */}
      <section className="dh-section" id="services">
        <div className="dh-container">
          <div className="dh-heading">
            <h2>Explore Our Loan Services</h2>
            <p>
              Discover financing options for personal,
              property and business requirements.
            </p>
          </div>

          <div className="dh-grid">
            {loanServices.map((service) => (
              <article className="dh-card" key={service.title}>
                <div className="dh-icon" aria-hidden="true">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM MODULES */}
      <section
        className="dh-section dh-platform"
        id="platform"
      >
        <div className="dh-container">
          <div className="dh-heading">
            <h2>Technology That Connects Operations</h2>

            <p>
              Dhan Setu's business portal brings essential
              loan operations into one organised platform.
            </p>
          </div>

          <div className="dh-module-grid">
            {platformModules.map((module) => (
              <div className="dh-module" key={module}>
                {module}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOAN WORKFLOW */}
      <section
        className="dh-section dh-workflow"
        id="workflow"
      >
        <div className="dh-container">
          <div className="dh-heading">
            <h2>From Enquiry to Disbursement</h2>

            <p>
              A structured journey for managing loan
              applications through each stage.
            </p>
          </div>

          <div className="dh-stages">
            {workflow.map((stage, index) => (
              <div className="dh-stage" key={stage}>
                <span>
                  STEP {String(index + 1).padStart(2, "0")}
                </span>

                {stage}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="dh-section dh-contact"
        id="contact"
      >
        <div className="dh-container">
          <h2
            style={{
              fontSize: "clamp(28px,4vw,42px)",
            }}
          >
            Let's Discuss Your Financial Needs
          </h2>

          <p>
            Connect with the Dhan Setu team to learn
            more about our loan services.
          </p>

          <div className="dh-actions">
            <a
              className="dh-btn dh-primary"
              href="mailto:dhansetuloanservicespvtltd@gmail.com?subject=Dhan%20Setu%20Enquiry"
            >
              Email Our Team
            </a>

            <a
              className="dh-btn dh-secondary"
              href="tel:+916300988789"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="dh-footer">
        <Logo size={44} />

        <p>
          8-3-315/7/1, B R Raju Building,
          Maruthi Nagar, Yousufguda,
          Hyderabad, Telangana – 500045
        </p>

        <p>
          <a href="tel:+916300988789">
            +91 6300988789
          </a>
          {" · "}
          <a href="mailto:dhansetuloanservicespvtltd@gmail.com">
            dhansetuloanservicespvtltd@gmail.com
          </a>
        </p>

        <p>
          Loan approval, interest rates and terms are
          subject to applicable lender eligibility and policies.
        </p>

        <p>
          © {new Date().getFullYear()} Dhan Setu Loan Services.
        </p>
      </footer>
    </div>
  );
}