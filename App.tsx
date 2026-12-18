import { useState } from "react";

const features = [
  { number: "01", title: "Customer relationships", text: "Keep enquiries, customer details and conversations organized in one place.", tag: "CRM" },
  { number: "02", title: "Projects that move forward", text: "Bring tasks, milestones, files and approvals into a clear shared workflow.", tag: "Operations" },
  { number: "03", title: "Your digital presence", text: "Plan, create and manage business websites with a consistent experience.", tag: "Website Studio" },
  { number: "04", title: "Understand the numbers", text: "Turn verified business activity into useful reports and decisions.", tag: "Analytics" },
  { number: "05", title: "Marketing with direction", text: "Organize campaigns, content ideas and growth activities.", tag: "Growth" },
  { number: "06", title: "Helpful AI assistance", text: "A future-ready place for assisted workflows, with actions kept under human control.", tag: "AI Workspace" }
];

const modules = ["CRM", "Projects", "Website Studio", "Growth", "Analytics", "BusinessOS Connect"];

function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"EN" | "HI">("EN");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const hindi = language === "HI";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        {hindi ? "BusinessOS — व्यवसाय को व्यवस्थित करने का एक नया तरीका" : "Introducing BusinessOS — a clearer way to run your business"}
        <a href="#platform">{hindi ? "जानें" : "Explore"} <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="BusinessOS home">
          <span className="brand-mark"><i /><i /><i /><i /></span>
          <span>Business<span className="brand-os">OS</span></span>
        </a>

        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span /><span />
        </button>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#platform" onClick={() => setMenuOpen(false)}>{hindi ? "प्लेटफ़ॉर्म" : "Platform"}</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>{hindi ? "फ़ीचर्स" : "Features"}</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>{hindi ? "डेमो" : "Experience"}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{hindi ? "हमारे बारे में" : "About"}</a>
        </nav>

        <div className="header-actions">
          <button className="language-button" onClick={() => setLanguage(hindi ? "EN" : "HI")} aria-label="Change language">{language} <span>⌄</span></button>
          <a className="sign-in" href="#contact">{hindi ? "संपर्क" : "Contact"}</a>
          <a className="button button-small button-dark" href="#contact">{hindi ? "शुरू करें" : "Get started"} <span>↗</span></a>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> BUSINESS OPERATING SYSTEM</div>
          <h1>{hindi ? <>आपका पूरा व्यवसाय।<br /><span>एक ही जगह।</span></> : <>One platform.<br /><span>Your entire business.</span></>}</h1>
          <p className="hero-description">
            {hindi
              ? "ग्राहक, प्रोजेक्ट, वेबसाइट और रोज़मर्रा के काम — BusinessOS के साथ अपने व्यवसाय को एक स्पष्ट और व्यवस्थित अनुभव दें।"
              : "Bring customers, projects, websites and everyday operations into one clear workspace built to help your business move forward."}
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#platform">{hindi ? "प्लेटफ़ॉर्म देखें" : "Explore BusinessOS"} <span>↗</span></a>
            <a className="button button-light" href="#experience"><span className="play-icon">▶</span> {hindi ? "अनुभव देखें" : "See the experience"}</a>
          </div>
          <div className="hero-note"><span className="check-icon">✓</span> {hindi ? "शुरुआत से ही स्पष्टता और नियंत्रण" : "Designed for clarity, control and steady growth"}</div>
        </div>

        <div className="hero-visual" aria-label="Illustrative BusinessOS dashboard preview">
          <div className="visual-glow" />
          <div className="dashboard-window">
            <div className="window-top">
              <div className="window-brand"><span className="mini-mark">B</span> BusinessOS <span className="demo-label">ILLUSTRATIVE PREVIEW</span></div>
              <div className="window-user"><span className="user-dot">A</span><span>Workspace</span><b>⌄</b></div>
            </div>
            <div className="dash-content">
              <div className="dash-heading"><div><small>MONDAY, YOUR WORKSPACE</small><h3>Good morning.</h3><p>Here’s a snapshot of your workspace.</p></div><span className="date-pill">This month⌄</span></div>
              <div className="metric-grid">
                <div className="metric-card"><span>Open projects</span><strong>08</strong><small><b className="positive">●</b> Workspace preview</small></div>
                <div className="metric-card"><span>New enquiries</span><strong>24</strong><small><b className="positive">●</b> Illustrative data</small></div>
                <div className="metric-card"><span>Tasks in progress</span><strong>16</strong><small><b className="blue-dot">●</b> Illustrative data</small></div>
              </div>
              <div className="dash-lower">
                <div className="activity-card">
                  <div className="card-heading"><b>Workspace activity</b><span>•••</span></div>
                  <div className="chart-area">
                    <div className="chart-y"><span>100</span><span>75</span><span>50</span><span>25</span></div>
                    <div className="chart">
                      <div className="chart-grid"><i /><i /><i /><i /></div>
                      <svg viewBox="0 0 360 120" role="img" aria-label="Illustrative activity trend">
                        <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#557cf5" stopOpacity=".22"/><stop offset="100%" stopColor="#557cf5" stopOpacity="0"/></linearGradient></defs>
                        <path d="M0 90 C25 80 35 87 55 65 S90 78 115 53 S150 63 175 42 S210 57 235 35 S275 49 300 22 S335 34 360 12 L360 120 L0 120Z" fill="url(#chartFill)"/>
                        <path d="M0 90 C25 80 35 87 55 65 S90 78 115 53 S150 63 175 42 S210 57 235 35 S275 49 300 22 S335 34 360 12" fill="none" stroke="#5278ef" strokeWidth="2.5" strokeLinecap="round"/>
                      </svg>
                      <div className="chart-x"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div>
                    </div>
                  </div>
                </div>
                <div className="tasks-card">
                  <div className="card-heading"><b>Next up</b><span>View all ↗</span></div>
                  <div className="task-row"><span className="task-check">✓</span><div><b>Review project brief</b><small>Today · Projects</small></div></div>
                  <div className="task-row"><span className="task-empty" /><div><b>Prepare website content</b><small>Tomorrow · Website</small></div></div>
                  <div className="task-row"><span className="task-empty" /><div><b>Follow up on enquiry</b><small>Friday · CRM</small></div></div>
                </div>
              </div>
              <div className="preview-disclaimer">Illustrative interface · Sample data, not live business metrics</div>
            </div>
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon blue">↗</span><span><b>One connected workspace</b><small>Work in one clear flow</small></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-icon green">✓</span><span><b>Built around your work</b><small>People · Projects · Progress</small></span></div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="section-wrap trust-inner"><span>ONE CONNECTED WORKSPACE</span><div className="trust-items"><b>Customers</b><i /><b>Projects</b><i /><b>Websites</b><i /><b>Growth</b><i /><b>Insights</b></div></div>
      </section>

      <section className="platform-section section-wrap" id="platform">
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> THE BUSINESSOS PLATFORM</div>
          <h2>Less switching.<br /><span>More meaningful work.</span></h2>
          <p>Bring the essential parts of running a business together. Start with what you need and expand as your operations grow.</p>
        </div>
        <div className="module-tabs" role="tablist" aria-label="Platform modules">
          {["Overview", "Customers", "Projects", "Websites"].map((tab) => (
            <button key={tab} role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "module-tab active" : "module-tab"} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </div>
        <div className="platform-feature">
          <div className="platform-feature-copy">
            <span className="feature-index">0{["Overview", "Customers", "Projects", "Websites"].indexOf(activeTab) + 1} / 04</span>
            <h3>{activeTab === "Overview" ? "A clearer view of your business." : activeTab === "Customers" ? "Every customer relationship, in context." : activeTab === "Projects" ? "Keep work moving with shared clarity." : "Build a digital presence with purpose."}</h3>
            <p>{activeTab === "Overview" ? "A connected workspace helps you understand what needs attention, what is moving and what comes next." : activeTab === "Customers" ? "Organize enquiries, customer details, follow-ups and communication history in a structured customer workspace." : activeTab === "Projects" ? "Bring tasks, milestones, responsibilities and approvals together so teams and customers can follow progress." : "Plan website content, review designs and manage the steps involved in creating a professional online presence."}</p>
            <a href="#features" className="text-link">Explore capabilities <span>↗</span></a>
          </div>
          <div className="module-visual">
            <div className="module-visual-top"><span className="mini-mark">B</span><b>{activeTab === "Overview" ? "Workspace overview" : activeTab === "Customers" ? "Customer workspace" : activeTab === "Projects" ? "Project workspace" : "Website studio"}</b><span className="preview-tag">PREVIEW</span></div>
            <div className="module-visual-body">
              {modules.slice(0, 4).map((module, index) => <div className="module-list-row" key={module}><span className={`module-symbol symbol-${index}`}>{["◫", "◎", "▧", "↗"][index]}</span><span>{module}</span><span className="module-row-arrow">↗</span></div>)}
            </div>
            <div className="module-visual-foot"><span>Designed to work together</span><span className="status-pill">Concept preview</span></div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-wrap">
          <div className="features-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> ONE PLATFORM, MANY POSSIBILITIES</div><h2>Everything connected.<br /><span>Nothing overcomplicated.</span></h2></div>
            <p>A thoughtful foundation for the everyday work behind a growing business.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => <article className="feature-card" key={feature.number}>
              <div className="feature-card-top"><span>{feature.number}</span><span className="feature-arrow">↗</span></div>
              <div className="feature-tag">{feature.tag}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="experience-section section-wrap" id="experience">
        <div className="experience-panel">
          <div className="experience-copy">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> SEE WHAT'S POSSIBLE</div>
            <h2>Explore the experience.<br /><span>Before you commit.</span></h2>
            <p>Discover illustrative product journeys and understand how the pieces of BusinessOS are intended to work together.</p>
            <a href="#contact" className="button button-white">Explore the experience <span>↗</span></a>
          </div>
          <div className="experience-orbit" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><span className="brand-mark orbit-mark"><i /><i /><i /><i /></span><b>BusinessOS</b><small>ONE CONNECTED WORKSPACE</small></div>
            <span className="orbit-node node-one">CRM</span><span className="orbit-node node-two">WEB</span><span className="orbit-node node-three">AI</span><span className="orbit-node node-four">OPS</span>
          </div>
        </div>
      </section>

      <section className="principles-section section-wrap" id="about">
        <div className="principles-intro"><div className="eyebrow"><span className="eyebrow-line" /> BUILT WITH INTENTION</div><h2>Powerful where it matters.<br /><span>Simple where it counts.</span></h2></div>
        <div className="principle-list">
          <div><span>01</span><b>Clarity first</b><p>Useful information, clear decisions and less interface clutter.</p></div>
          <div><span>02</span><b>Designed for people</b><p>Workflows that respect customers, owners and teams.</p></div>
          <div><span>03</span><b>Trust by design</b><p>Honest product status, thoughtful permissions and transparent expectations.</p></div>
          <div><span>04</span><b>Ready to evolve</b><p>A modular foundation that can grow in a deliberate, maintainable way.</p></div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-card">
          <div><div className="eyebrow"><span className="eyebrow-line" /> THE NEXT STEP</div><h2>Build your business.<br /><span>With more clarity.</span></h2><p>Register your interest to follow the BusinessOS journey.</p></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="interest-email">Your email address</label>
            <div className="email-field"><input id="interest-email" type="email" required placeholder="you@company.com" value={email} onChange={(e) => { setEmail(e.target.value); setSubmitted(false); }} /><button type="submit" aria-label="Submit email">↗</button></div>
            <small>{submitted ? "Thanks. This demo form has recorded your input only in this page session; no email has been sent." : "Demo interaction only. Connect a secure backend before collecting real enquiries."}</small>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div className="footer-brand-col"><a className="brand" href="#home"><span className="brand-mark"><i /><i /><i /><i /></span><span>Business<span className="brand-os">OS</span></span></a><p>One platform. Your entire business.</p><span className="footer-status"><i /> Product foundation in development</span></div>
          <div className="footer-links"><div><b>Platform</b><a href="#platform">Overview</a><a href="#features">Features</a><a href="#experience">Experience</a></div><div><b>Company</b><a href="#about">About</a><a href="#contact">Contact</a><a href="#home">Updates</a></div><div><b>Information</b><a href="#contact">Privacy policy — planned</a><a href="#contact">Terms — planned</a><a href="#contact">Help center — planned</a></div></div>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} BusinessOS. All rights reserved.</span><span>Designed for clarity. Built to evolve.</span></div>
      </footer>
    </main>
  );
}

export default App;