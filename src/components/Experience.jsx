import { EXPERIENCES } from '../data/portfolio.js';

function renderBullet(parts) {
  return parts.map((part, index) =>
    typeof part === 'string' ? part : <strong key={index}>{part.strong}</strong>
  );
}

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <div className="exp-head reveal">
          <p className="section-eyebrow">Work History</p>
          <h2 className="section-heading">Experience</h2>
        </div>

        <div className="exp-grid">
          {EXPERIENCES.map((exp) => (
            <article className="exp-card glass-panel reveal" key={exp.company}>
              <div className="exp-card-top">
                <div>
                  <h3 className="exp-company">{exp.company}</h3>
                  <p className="exp-role">{exp.role}</p>
                </div>
                <span className="exp-date">{exp.date}</span>
              </div>
              <ul className="exp-bullets">
                {exp.bullets.map((parts, idx) => (
                  <li key={idx}>{renderBullet(parts)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
