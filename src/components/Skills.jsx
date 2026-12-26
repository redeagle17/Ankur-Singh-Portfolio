import { useState } from 'react';
import { SKILL_CATEGORIES, SKILLS_GRID } from '../data/portfolio.js';

function SkillIcon({ id }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (id) {
    case 'js':
    case 'ts':
    case 'cpp':
      return (
        <svg {...props}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            fill="currentColor"
            stroke="none"
          >
            {id === 'cpp' ? 'C++' : id.toUpperCase()}
          </text>
        </svg>
      );
    case 'sql':
    case 'postgres':
    case 'oracle-db':
    case 'dynamodb':
    case 'mongo':
    case 'redis':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
          <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
        </svg>
      );
    case 'python':
    case 'node':
    case 'micro':
    case 'docker':
      return (
        <svg {...props}>
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      );
    case 'express':
    case 'rest':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9.5 9.5L7 12l2.5 2.5M14.5 9.5L17 12l-2.5 2.5M12.7 8.5l-1.4 7" />
        </svg>
      );
    case 'events':
      return (
        <svg {...props}>
          <path d="M13 2.5L4 13.5h6.5l-1 8L20 10.5h-6.5l-.5-8z" />
        </svg>
      );
    case 'queues':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="4" rx="1.2" />
          <rect x="3" y="10.5" width="18" height="4" rx="1.2" />
          <rect x="3" y="16" width="12" height="3.5" rx="1.2" />
          <path d="M18 17.8h3.5M20 16.2l1.5 1.6-1.5 1.5" />
        </svg>
      );
    case 'rbac':
      return (
        <svg {...props}>
          <rect x="5" y="11" width="14" height="9.5" rx="2" />
          <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
        </svg>
      );
    case 'redash':
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
          <path d="M7.5 15l3-3.5 3 2.5 3.5-5" />
        </svg>
      );
    case 'aws':
    case 'oci':
      return (
        <svg {...props}>
          <path d="M7.2 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.4 8.6 3.8 3.8 0 0 0 7.2 18z" />
        </svg>
      );
    case 'git':
      return (
        <svg {...props}>
          <circle cx="6.5" cy="6.5" r="2.2" />
          <circle cx="17.5" cy="8.5" r="2.2" />
          <circle cx="6.5" cy="17.5" r="2.2" />
          <path d="M6.5 8.7v6.6M15.3 8.5h-4a3 3 0 0 0-3 3v3.8" />
        </svg>
      );
    case 'jest':
    case 'playwright':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 12.2l2.3 2.3 4.7-5" />
        </svg>
      );
    case 'dsa':
      return (
        <svg {...props}>
          <circle cx="12" cy="5.5" r="2" />
          <circle cx="6.5" cy="18" r="2" />
          <circle cx="17.5" cy="18" r="2" />
          <path d="M11 7.3L7.5 16.2M13 7.3l3.5 8.9" />
        </svg>
      );
    case 'sysdesign':
      return (
        <svg {...props}>
          <rect x="3" y="3.5" width="7" height="6" rx="1.5" />
          <rect x="14" y="3.5" width="7" height="6" rx="1.5" />
          <rect x="8.5" y="14.5" width="7" height="6" rx="1.5" />
          <path d="M10 6.5h4M6.5 9.5v2.5h11V9.5M12 12v2.5" />
        </svg>
      );
    case 'oop':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M4 9.5h16M10 9.5V20" />
        </svg>
      );
    case 'os':
    default:
      return (
        <svg {...props}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
  }
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? SKILLS_GRID
      : SKILLS_GRID.filter((skill) => skill.category === activeCategory);

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="tk-shell glass-panel reveal">
          <div className="tk-head">
            <div>
              <p className="section-eyebrow">Core Technologies &amp; Platforms</p>
              <h2 className="section-heading">Technical Skills</h2>
            </div>

            <div className="tk-tabs" role="tablist" aria-label="Filter technical skills by category">
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`tk-tab${activeCategory === category ? ' is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="tk-grid">
            {filtered.map((skill) => (
              <div className="tk-card" key={skill.id}>
                <span className="tk-icon">
                  <SkillIcon id={skill.id} />
                </span>
                <span className="tk-name">{skill.name}</span>
                <span className="tk-cat">{skill.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
