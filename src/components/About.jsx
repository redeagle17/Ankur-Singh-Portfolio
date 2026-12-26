import { ABOUT } from '../data/portfolio.js';

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-shell reveal">
          <div className="about-content">
            <p className="section-eyebrow">{ABOUT.eyebrow}</p>
            <h2 className="section-heading">
              Turning complex backend problems
              <br />
              <span className="accent-text">into dependable systems.</span>
            </h2>
            <p className="about-copy" style={{ marginBottom: 0 }}>
              {ABOUT.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
