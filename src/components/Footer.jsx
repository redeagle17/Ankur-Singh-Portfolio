import { forwardRef } from 'react';
import { SITE, SOCIAL_LINKS } from '../data/portfolio.js';
import { SocialIcon } from './Icons.jsx';

const Footer = forwardRef(function Footer(_, ref) {
  return (
    <footer className="site-footer" ref={ref}>
      <div className="footer-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>{SITE.brand}</span>
        </a>

        <p className="footer-copy">{SITE.copyright}</p>

        <div className="social-row">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="social-link"
              aria-label={item.label}
            >
              <SocialIcon id={item.id} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
});

export default Footer;
