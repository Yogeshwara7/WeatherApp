export default function InfoPage() {
  const devName = (import.meta.env.VITE_APP_AUTHOR && String(import.meta.env.VITE_APP_AUTHOR).trim()) || "Yogeshwara B";
  const company = (import.meta.env.VITE_APP_COMPANY && String(import.meta.env.VITE_APP_COMPANY).trim()) || "";
  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">About Weather App</h1>
        <p className="page-subtitle">
          A modern, full‑stack weather application with free Open‑Meteo data, beautiful UI, and saved history.
        </p>
      </div>

      <div className="two-col">
        {/* LEFT CONTENT */}
        <div className="col-left">
          {/* Feature Highlights */}
          <div className="section grid grid-3">
            <div className="section-card">
              <div className="emoji">🌤️</div>
              <div className="card-title">Real‑time Weather</div>
              <div className="card-sub">
                Current conditions and 5‑day forecast with temperature, humidity, wind, and descriptions.
              </div>
            </div>

            <div className="section-card">
              <div className="emoji">💾</div>
              <div className="card-title">Save & Manage</div>
              <div className="card-sub">
                Keep your favorite locations with notes. Full CRUD via a MongoDB Atlas database.
              </div>
            </div>

            <div className="section-card">
              <div className="emoji">📤</div>
              <div className="card-title">Export Data</div>
              <div className="card-sub">
                Download your saved data as JSON, CSV, or PDF for sharing or analysis.
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="section grid grid-2">
            <div className="section-card">
              <div className="card-title">Frontend</div>
              <div className="card-sub">
                Built with React (Vite). The UI uses modern, responsive CSS with smooth interactions.
              </div>
              <div className="pills">
                <span className="pill">React 18</span>
                <span className="pill">Vite</span>
                <span className="pill">Axios</span>
                <span className="pill">React Router</span>
              </div>
            </div>

            <div className="section-card">
              <div className="card-title">Backend</div>
              <div className="card-sub">
                Node.js + Express API with MongoDB (Mongoose). Weather from Open‑Meteo with geocoding support.
              </div>
              <div className="pills">
                <span className="pill">Node.js</span>
                <span className="pill">Express</span>
                <span className="pill">MongoDB Atlas</span>
                <span className="pill">Mongoose</span>
                <span className="pill">Open‑Meteo API</span>
              </div>
            </div>
          </div>

          {/* PM Accelerator Program Info */}
          <div className="section">
            <div className="section-card">
              <div className="emoji">🚀</div>
              <div className="card-title">PM Accelerator Program</div>
              <div className="card-sub" style={{marginBottom: '.75rem'}}>
                Hiring and getting hired for product management roles is hard. In the short timeframe of an interview, it is difficult to precisely assess and display the necessary, complex skills.
                <br /><br />
                Product Managers play key roles in a company. Hiring for those positions shouldn‘t be a guessing game.
                <br /><br />
                It is our vision, to make it simple and beneficial for Product Managers to accurately display their skills and empower hiring companies to choose the right Product Manager every time.
              </div>
              <a
                className="link-btn"
                href="https://www.linkedin.com/company/pm-accelerator"
                target="_blank"
                rel="noreferrer"
              >
                PM Accelerator on LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR - Developer Highlight */}
        <div className="col-right">
          <div className="sticky">
            <div className="highlight-card">
              <div className="avatar">YB</div>
              <div className="highlight-title">{devName}</div>
              {company && <div className="highlight-sub">{company}</div>}
              <div className="highlight-badges">
                <span className="highlight-badge">Builder</span>
                <span className="highlight-badge">Full‑stack</span>
                <span className="highlight-badge">Weather</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
