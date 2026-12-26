import { PROJECTS } from '../data/portfolio.js';
import { ArrowUpRightIcon } from './Icons.jsx';

function ProjectCardContent({ project }) {
  return (
    <>
      <div className="project-preview preview-dashboard" aria-hidden="true">
        <div className="mock-dash">
          <div className="mock-sidebar">
            <div className="mock-dot-row">
              <i />
              <i />
              <i />
            </div>
            <div className="mock-nav-pill active" />
            <div className="mock-nav-pill" />
            <div className="mock-nav-pill" />
            <div className="mock-nav-pill" />
          </div>
          <div className="mock-dash-main">
            <div className="mock-kpis">
              {project.previewKpis.map((kpi) => (
                <div className="mock-kpi" key={kpi.label}>
                  <span>{kpi.label}</span>
                  <strong className={kpi.accent ? 'mock-kpi-accent' : undefined}>{kpi.value}</strong>
                </div>
              ))}
            </div>
            <div className="mock-chart-box">
              <div className="mock-prompt">{project.prompt}</div>
              <div className="mock-bar mock-bar--1" />
              <div className="mock-bar mock-bar--2" />
              <div className="mock-bar mock-bar--3" />
            </div>
          </div>
        </div>
      </div>
      <div className="project-body">
        <span className="project-tag">{project.tag}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-foot">
          <span className="project-stack">{project.stack}</span>
          {project.url && (
            <span className="project-link-icon" aria-hidden="true">
              <ArrowUpRightIcon />
            </span>
          )}
        </div>
      </div>
    </>
  );
}

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="projects-top reveal">
          <div>
            <h2 className="section-heading">My Projects</h2>
          </div>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) =>
            project.url ? (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card project-card-link glass-panel reveal"
              >
                <ProjectCardContent project={project} />
              </a>
            ) : (
              <article key={project.id} className="project-card glass-panel reveal">
                <ProjectCardContent project={project} />
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
