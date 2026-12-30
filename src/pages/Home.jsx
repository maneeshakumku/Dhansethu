import Logo from "../Logo";
import "./Home.css";

const services = [
  ["⌂", "Home Loans", "Explore financing options for a new home."],
  ["▤", "Loan Against Property", "Financing against eligible property."],
  ["▥", "Business Loans", "Options to support business needs."],
  ["◇", "Personal Loans", "Financing for personal goals."],
];

export default function Home({ signedIn = false }) {
  const jump = (id) => (event) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="ds-home">
      <header className="ds-public-nav">
        <a href="#/" aria-label="Dhan Setu home"><Logo /></a>
        <nav aria-label="Homepage navigation">
          <a href="#services" onClick={jump("services")}>Loan Services</a>
          <a href="#contact" onClick={jump("contact")}>Contact</a>
          <a className="ds-login" href={signedIn ? "#/dashboard" : "#/login"}>
            {signedIn ? "Dashboard" : "Staff Login"}
          </a>
        </nav>
      </header>

      <main>
        <section className="ds-hero">
          <div className="ds-hero-text">
            <span className="ds-kicker">DHAN SETU LOAN SERVICES</span>
            <h1>Your Ambitions Deserve a <em>Stronger Financial Future.</em></h1>
            <p>From home ownership to business growth, explore loan solutions with guidance at every step.</p>
            <div className="ds-actions">
              <a className="ds-btn ds-gold" href="#services" onClick={jump("services")}>Explore Loan Solutions</a>
              <a className="ds-btn ds-outline" href="#contact" onClick={jump("contact")}>Speak to an Adviser</a>
            </div>
          </div>
          <div className="ds-hero-photo"><img src="/images/home-hero.png" alt="Illustrative family outside a modern home" /></div>
        </section>

        <section className="ds-services" id="services">
          <h2>Financial Solutions for Every Milestone</h2>
          <div className="ds-service-grid">
            {services.map(([icon, title, text]) => (
              <article className="ds-service" key={title}>
                <span className="ds-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ds-contact" id="contact">
          <div><h2>Let's Talk About Your Financial Goals</h2><p>Our team can discuss available loan options and next steps.</p></div>
          <div className="ds-actions">
            <a className="ds-btn ds-gold" href="tel:+916300988789">Call +91 6300988789</a>
            <a className="ds-btn ds-outline" href="mailto:dhansetuloanservicespvtltd@gmail.com?subject=Dhan%20Setu%20Loan%20Enquiry">Email an Adviser</a>
          </div>
        </section>
      </main>
      <footer className="ds-footer">
        <p>8-3-315/7/1, B R Raju Building, Maruthi Nagar, Yousufguda, Hyderabad, Telangana – 500045</p>
        <p>Loan approval, rates and terms depend on lender eligibility and policies.</p>
        <small>Visual in this file was generated with Microsoft Copilot.</small>
      </footer>
    </div>
  );
}
