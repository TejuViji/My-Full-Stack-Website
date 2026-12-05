import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

// This function renders the top navigation and mobile menu.
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // This code closes the menu after a visitor chooses a section.
  function closeMenu() {
    setIsMenuOpen(false);
  }

  // This code renders the name, menu button, and section links.
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={closeMenu}>
          {portfolioData.name}
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
        <div id="main-menu" className={`nav-links ${isMenuOpen ? "is-open" : ""}`}>
          {portfolioData.navigation.map((item) => (
            // This link moves the visitor to a real page section.
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
