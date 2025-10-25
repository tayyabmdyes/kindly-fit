import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const handleScrollToCompose = (e) => {
    e.preventDefault();

    // If we're already on the homepage, just scroll down
    if (location.pathname === "/") {
      const composePanel = document.getElementById("compose-panel");
      if (composePanel) {
        composePanel.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // If not on homepage, go to homepage then scroll
      window.location.href = "/#compose-panel";
    }
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand">
          <h1 className="brand-signature">kindly,</h1>
        </Link>

        <nav className="nav-links">
          <Link to="/about">About</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <a href="#compose-panel" onClick={handleScrollToCompose} className="cta">
            Write a Message
          </a>
        </nav>
      </div>
    </header>
  );
}
