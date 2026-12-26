import { EDUCATION } from '../data/portfolio.js';
import { GraduationIcon } from './Icons.jsx';

export default function Education() {
  return (
    <section className="experience-section" id="education">
      <div className="container">
        <div className="exp-head reveal">
          <p className="section-eyebrow">Academic Background</p>
          <h2 className="section-heading">Education</h2>
        </div>

        <div className="edu-bar glass-panel reveal">
          <div className="edu-main">
            <span className="edu-icon" aria-hidden="true">
              <GraduationIcon size={20} />
            </span>
            <div>
              <h3 className="edu-school">{EDUCATION.school}</h3>
              <p className="edu-degree">{EDUCATION.degree}</p>
            </div>
          </div>
          <div className="edu-meta">
            <span className="exp-date">{EDUCATION.date}</span>
            <span className="edu-cgpa">{EDUCATION.cgpa}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
