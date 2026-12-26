export default function FeaturedVisual({ project, large = false }) {
  return (
    <div className={`fp-visual${large ? ' fp-visual--large' : ''}`} aria-hidden="true">
      <div className="fp-visual-top">
        <span className="fp-visual-label">
          {project.visual === 'curve' && <i className="fp-visual-dot" />}
          {project.previewTopLeft}
        </span>
        <span className={`fp-visual-right${project.visual === 'bars' || project.visual === 'ring' ? ' is-accent' : ''}`}>
          {project.previewTopRight}
        </span>
      </div>

      <div className="fp-visual-body">
        {project.visual === 'curve' && (
          <svg className="fp-svg-curve" viewBox="0 0 280 86" fill="none">
            <path
              d="M16 64 C52 56, 74 34, 110 42 C142 48, 168 62, 198 30 C216 12, 238 14, 260 32"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
              strokeDasharray="3 4"
            />
            <path
              d="M16 60 C56 48, 76 22, 116 34 C150 44, 174 58, 206 24 C222 8, 240 12, 258 28"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="204" cy="26" r="4.5" fill="var(--accent)" />
            <circle cx="204" cy="26" r="10" fill="var(--accent)" opacity="0.18" />
          </svg>
        )}

        {project.visual === 'nodes' && (
          <svg className="fp-svg-nodes" viewBox="0 0 280 86" fill="none">
            <path d="M74 43 H114" stroke="rgba(255,255,255,0.28)" strokeWidth="1.6" />
            <path d="M158 43 H184 V24 H206" stroke="var(--accent)" strokeWidth="1.6" strokeOpacity="0.8" />
            <path d="M158 43 H184 V62 H206" stroke="rgba(255,255,255,0.26)" strokeWidth="1.6" />
            <rect x="26" y="29" width="48" height="28" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.24)" strokeWidth="1.4" />
            <rect x="114" y="25" width="44" height="36" rx="7" fill="var(--accent)" />
            <rect x="206" y="10" width="48" height="28" rx="6" fill="rgba(53,208,115,0.12)" stroke="var(--accent)" strokeWidth="1.4" />
            <rect x="206" y="48" width="48" height="28" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.24)" strokeWidth="1.4" />
          </svg>
        )}

        {project.visual === 'bars' && (
          <div className="fp-bars">
            {project.previewBars.map((bar) => (
              <div className="fp-bar-row" key={bar.label}>
                <div className="fp-bar-track">
                  <div
                    className={`fp-bar-fill${bar.accent ? ' is-accent' : ''}`}
                    style={{ width: `${bar.pct}%` }}
                  />
                </div>
                <span className="fp-bar-label">{bar.label}</span>
              </div>
            ))}
          </div>
        )}

        {project.visual === 'ring' && (
          <svg className="fp-svg-ring" viewBox="0 0 120 90" fill="none">
            <circle cx="60" cy="45" r="26" stroke="var(--accent)" strokeWidth="2.5" strokeOpacity="0.88" />
            <circle cx="60" cy="45" r="34" stroke="rgba(53,208,115,0.18)" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="60" cy="19" r="3.8" fill="#ffffff" />
            <circle cx="85" cy="52" r="3.4" fill="var(--accent)" />
            <circle cx="35" cy="52" r="3.4" fill="var(--accent)" />
          </svg>
        )}
      </div>

      {project.visual !== 'bars' && (
        <div className="fp-visual-bottom">
          <span className={project.visual === 'curve' ? 'fp-mini-pill' : 'fp-visual-foot-text'}>
            {project.previewBottomLeft}
          </span>
          {project.previewBottomRight && (
            <span className={project.visual === 'curve' ? 'fp-mini-pill is-accent' : 'fp-visual-foot-text'}>
              {project.previewBottomRight}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
