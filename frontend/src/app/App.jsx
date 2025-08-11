import { Outlet, Link, useLocation } from "react-router-dom";

function NavLink({ to, children }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`nav-link ${active ? 'active' : ''}`}
    >
      {children}
    </Link>
  );
}

export default function App() {
  return (
    <div className="weather-app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              🌤️
            </div>
            <h1 className="logo-text">Weather App</h1>
          </div>
          
          <nav className="nav">
            <NavLink to="/">
              🔍 Search
            </NavLink>
            <NavLink to="/saved">
              💾 Saved
            </NavLink>
            <NavLink to="/info">
              ℹ️ Info
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
