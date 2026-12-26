import { HERO, SITE } from '../data/portfolio.js';
import { DownloadIcon } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="role-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{HERO.badge}</span>
            </div>

            <h1 className="hero-title">
              I Build Scalable
              <br />
              Backend Systems
              <br />
              That <span className="accent-text">Deliver.</span>
            </h1>

            <p className="hero-subtitle">{HERO.subtitle}</p>

            <div className="hero-actions">
              <a href={SITE.resumeUrl} download={SITE.resumeFilename} className="btn-primary" id="download-cv">
                <span>Download CV</span>
                <DownloadIcon />
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="code-card" aria-label="Developer profile snippet">
              <div className="code-card-head">
                <span className="status-dot" aria-hidden="true" />
                <span>{HERO.codeHeader}</span>
              </div>
              <div className="code-body">
                <div>
                  <span className="tok-prompt">&gt;</span>
                  <span className="tok-kw">const</span> engineer = {'{'}
                </div>
                {HERO.codeFields.map((field) => (
                  <div className="tok-indent" key={field.key}>
                    <span className="tok-prop">{field.key}:</span> <span className="tok-str">{field.value}</span>,
                  </div>
                ))}
                <div>{'};'}</div>
              </div>
              <div className="code-foot">{HERO.codeFooter}</div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-hint">
          <span className="mouse-icon" aria-hidden="true">
            <span className="mouse-dot" />
          </span>
          <span>Scroll Down</span>
        </a>
      </div>
    </section>
  );
}
