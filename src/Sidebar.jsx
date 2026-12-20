import { useState } from "react";
import logoGIF from "./gif/software.gif";

export default function Sidebar({ selectedPage, onSelectPage }) {
  const [menuOpen, setMenuOpen] = useState(true);

  return (
    <>
      {/* Invisible left edge */}
      <div className="hover-edge" onMouseEnter={() => setMenuOpen(true)}></div>

      {/* Sidebar itself also triggers hover */}
      <header
        className={`sidebar ${menuOpen ? "open" : ""}`}
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
      >
        {/* Logo */}
        <div className="logo" onClick={() => onSelectPage("Home")}>
          <img src={logoGIF} alt="Logo" />
        </div>

        {/* Nav links */}
        <nav className="nav-links">
          {[
            "Home",
            "Tech Stack",
            "Projects",
            "Github/Resume",
            "Contact",
          ].map((page) => (
            <button
              key={page}
              className={selectedPage === page ? "active" : ""}
              onClick={() => onSelectPage(page)}
            >
              {page}
            </button>
          ))}
        </nav>
      </header>
    </>
  );
}
