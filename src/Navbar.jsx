import { useEffect, useState } from "react";
import logoGIF from "./gif/software.gif";

const PAGES = ["Home", "Tech Stack", "Projects", "Contact"];

export default function Navbar({ selectedPage, onSelectPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (page) => {
    onSelectPage(page);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <button
        type="button"
        className="navbar-brand"
        onClick={() => goTo("Home")}
        aria-label="Go to home"
      >
        <img src={logoGIF} alt="" className="navbar-logo" />
        <span className="navbar-name">Carine</span>
      </button>

      <button
        type="button"
        className={`navbar-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="primary-nav"
        className={`navbar-links ${menuOpen ? "open" : ""}`}
        aria-label="Primary"
      >
        {PAGES.map((page) => (
          <button
            key={page}
            type="button"
            className={selectedPage === page ? "active" : ""}
            aria-current={selectedPage === page ? "page" : undefined}
            onClick={() => goTo(page)}
          >
            {page}
          </button>
        ))}
      </nav>
    </header>
  );
}
