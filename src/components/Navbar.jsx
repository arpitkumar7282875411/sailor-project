import React from 'react';
import { useState } from "react";

const navItems = [
  ["Home", "#home"], ["About", "#about"], ["Services", "#services"],
  ["Portfolio", "#portfolio"], ["Pricing", "#pricing"],
  ["Blog", "#blog"], ["Contact", "#contact"]
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="logo" href="#home">Sailor<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? "âœ•" : "â˜°"}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>{label}</a>
          ))}
          <a className="button button-red nav-cta" href="#contact" onClick={closeMenu}>Get Started</a>
        </nav>
      </div>
    </header>
  );
}
