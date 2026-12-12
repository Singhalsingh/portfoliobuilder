import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Built-in Responsive CSS */}
      <style>{`
        .custom-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 24px;
          background-color: #020304;
          border-bottom: 1px solid #1f2937;
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .custom-logo {
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          text-decoration: none;
        }
        .custom-logo span {
          color: #0284c7;
        }
        .custom-toggle {
          display: none;
          background: none;
          border: none;
          color: #ffffff;
          font-size: 26px;
          cursor: pointer;
        }
        .custom-nav-links {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .custom-nav-links a {
          color: #9ca3af;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .custom-nav-links a:hover, .custom-nav-links a.active {
          color: #ffffff;
        }
        .custom-btn {
          background-color: #0284c7;
          color: #ffffff !important;
          padding: 8px 16px;
          border-radius: 6px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          font-weight: 500;
        }
        .custom-btn:hover {
          background-color: #0369a1;
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .custom-toggle {
            display: block;
          }
          .custom-nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: #020304;
            border-bottom: 1px solid #1f2937;
            padding: 20px;
            gap: 16px;
            box-sizing: border-box;
          }
          .custom-nav-links.open {
            display: flex;
          }
          .custom-nav-links a, .custom-nav-links button {
            width: 100%;
            text-align: center;
            padding: 8px 0;
          }
        }
      `}</style>

      <nav className="custom-navbar">
        <Link to="/" className="custom-logo" onClick={closeMenu}>
          Portfo<span>Build</span>
        </Link>

        <button
          type="button"
          className="custom-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`custom-nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/templates" onClick={closeMenu}>
            Templates
          </NavLink>

          <NavLink to="/create" onClick={closeMenu}>
            Create Portfolio
          </NavLink>

          {isLoggedIn ? (
            <>
              <NavLink to="/dashboard" onClick={closeMenu}>
                Dashboard
              </NavLink>

              <button
                type="button"
                className="custom-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu}>
                Login
              </NavLink>

              <Link to="/register" className="custom-btn" onClick={closeMenu}>
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
