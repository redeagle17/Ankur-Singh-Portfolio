import { useState } from 'react';
import { NAV_LINKS, SITE } from '../data/portfolio.js';
import { ArrowRightIcon, MenuIcon } from './Icons.jsx';

export default function Navbar({ isScrolled, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="site-header">
      <div className="nav-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>{SITE.brand}</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="nav-cta">
          <span>Let&apos;s Talk</span>
          <span className="nav-cta-icon" aria-hidden="true">
            <ArrowRightIcon />
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeSection === link.id ? 'is-active' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
