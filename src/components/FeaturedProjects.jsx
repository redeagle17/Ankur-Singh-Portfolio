import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FEATURED_PROJECTS } from '../data/portfolio.js';
import FeaturedVisual from './FeaturedVisual.jsx';
import { ArrowUpRightIcon } from './Icons.jsx';

function ChevronIcon({ dir }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M10 3.5L5.5 8 10 12.5' : 'M6 3.5L10.5 8 6 12.5'}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export default function FeaturedProjects() {
  const trackRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [navState, setNavState] = useState({ canPrev: false, canNext: true, index: 0, maxIndex: 1 });

  const updateNavState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector('.fp-card');
    const gap = 20;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 1;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const maxIndex = Math.max(0, Math.round(maxScroll / step));
    const index = Math.min(maxIndex, Math.round(track.scrollLeft / step));
    setNavState({
      canPrev: track.scrollLeft > 4,
      canNext: track.scrollLeft < maxScroll - 4,
      index,
      maxIndex,
    });
  }, []);

  useEffect(() => {
    updateNavState();
    const track = trackRef.current;
    if (!track) return undefined;

    track.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState, { passive: true });

    return () => {
      track.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, [updateNavState]);

  useEffect(() => {
    if (!selected) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector('.fp-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function scrollToIndex(targetIndex) {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector('.fp-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : track.clientWidth * 0.8;
    track.scrollTo({ left: targetIndex * step, behavior: 'smooth' });
  }

  return (
    <section className="fp-section" id="featured-projects">
      <div className="container">
        <div className="fp-head reveal">
          <div>
            <p className="section-eyebrow">Production Impact</p>
            <h2 className="section-heading">Featured Projects</h2>
          </div>

          <div className="fp-controls">
            <button
              type="button"
              className="fp-scroll-btn"
              onClick={() => scrollByCard(-1)}
              disabled={!navState.canPrev}
              aria-label="Previous featured project"
            >
              <ChevronIcon dir="left" />
            </button>
            <button
              type="button"
              className="fp-scroll-btn"
              onClick={() => scrollByCard(1)}
              disabled={!navState.canNext}
              aria-label="Next featured project"
            >
              <ChevronIcon dir="right" />
            </button>
          </div>
        </div>

        <div className="fp-track reveal" ref={trackRef} role="region" aria-label="Featured projects carousel">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="fp-card glass-panel"
              role="button"
              tabIndex={0}
              onClick={() => setSelected(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              aria-label={`View details for ${project.title}`}
            >
              <FeaturedVisual project={project} />

              <div className="fp-card-body">
                <p className="fp-meta">{project.meta}</p>
                <h3 className="fp-title">{project.title}</h3>
                <p className="fp-summary">{project.summary}</p>
              </div>

              <div className="fp-card-foot">
                <div className="fp-tags">
                  {project.techStack.map((tech) => (
                    <span className="fp-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="fp-open-btn" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </div>
            </article>
          ))}
        </div>

        {navState.maxIndex > 0 && (
          <div className="fp-dots reveal" aria-label="Carousel position">
            {Array.from({ length: navState.maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`fp-dot${navState.index === i ? ' is-active' : ''}`}
                onClick={() => scrollToIndex(i)}
                aria-label={`Show projects starting at position ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {selected &&
        createPortal(
          <div
            className="fp-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fp-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="fp-modal" onClick={(e) => e.stopPropagation()}>
              <div className="fp-modal-head">
                <div>
                  <p className="fp-modal-eyebrow">
                    <span>{selected.category}</span> &bull; {selected.date}
                  </p>
                  <h3 className="fp-modal-title" id="fp-modal-title">
                    {selected.title}
                  </h3>
                  <p className="fp-modal-subtitle">{selected.summary}</p>
                </div>
                <button
                  type="button"
                  className="fp-modal-close"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                >
                  <CloseIcon />
                </button>
              </div>

              <FeaturedVisual project={selected} large />

              <div className="fp-modal-metrics">
                {selected.metrics.map((metric) => (
                  <div className="fp-metric-box" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="fp-detail-box">
                <p className="fp-detail-label">Challenge</p>
                <p className="fp-detail-text">{selected.challenge}</p>
              </div>

              <div className="fp-detail-box">
                <p className="fp-detail-label">System Architecture</p>
                <p className="fp-detail-text">{selected.architecture}</p>
              </div>

              <div className="fp-detail-box">
                <p className="fp-detail-label">Key Highlights</p>
                <ul className="fp-detail-list">
                  {selected.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="fp-modal-stack">
                <p className="fp-detail-label">Technologies Used</p>
                <div className="fp-tags">
                  {selected.techStack.map((tech) => (
                    <span className="fp-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
