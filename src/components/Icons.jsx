export function ArrowRightIcon({ size = 12, strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.5v7.5M5 7.5l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

export function GraduationIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </svg>
  );
}

export function StatIcon({ id }) {
  if (id === 'overhead') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18M5 10l7-7 7 7" />
      </svg>
    );
  }
  if (id === 'reliability') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  return <GraduationIcon size={18} />;
}

export function ContactIcon({ id }) {
  if (id === 'email') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  if (id === 'phone') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L9.1 11a16 16 0 0 0 3.9 3.9l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function SocialIcon({ id }) {
  if (id === 'github') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.17 10.17 0 0 0 22 12.22C22 6.58 17.52 2 12 2z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-3.27-1.74-4.8-4.07-4.8-1.88 0-2.72 1.03-3.19 1.76V8.5H9.8c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.46V19.5h3.44v-6.48z" />
      </svg>
    );
  }
  if (id === 'leetcode') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18l-6-6 6-6M15 6l6 6-6 6M13 4l-2 16" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function TechLogo({ id }) {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="4" fill="#f7df1e" />
          <text x="29" y="36" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="18" fill="#181818">
            JS
          </text>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="4" fill="#3178c6" />
          <text x="27" y="36" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="18" fill="#ffffff">
            TS
          </text>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="24,5 40,14.5 40,33.5 24,43 8,33.5 8,14.5" fill="none" stroke="#68a063" strokeWidth="3" strokeLinejoin="round" />
          <text x="24" y="29" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13" fill="#68a063">
            JS
          </text>
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <text x="24" y="31" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="400" fontSize="24" letterSpacing="-1" fill="#ffffff">
            ex
          </text>
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="#60a5fa" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="24" cy="12" rx="14" ry="6" />
          <path d="M10 12v12c0 3.3 6.3 6 14 6s14-2.7 14-6V12" />
          <path d="M10 24v12c0 3.3 6.3 6 14 6s14-2.7 14-6V24" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#47a248" d="M24 5c0 0 10 9 10 21 0 7.4-4.2 12.6-8.6 15.2l-1.4 3.3-1.4-3.3C18.2 38.6 14 33.4 14 26 14 14 24 5 24 5z" />
          <path fill="#6cc26d" d="M24 5v36.2C28.4 38.6 34 33.4 34 26 34 14 24 5 24 5z" opacity="0.5" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <polygon points="24,8 42,16 24,24 6,16" fill="#dc382d" />
          <polyline points="6,23 24,31 42,23" stroke="#ef5350" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="6,30 24,38 42,30" stroke="#b71c1c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <text x="24" y="27" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16" fill="#ffffff">
            aws
          </text>
          <path d="M10 32c9 6 19 6 28 0" fill="none" stroke="#ff9900" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 31l4 1-1.5 4" fill="none" stroke="#ff9900" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
    default:
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="11" y="18" width="5.5" height="5" fill="#2496ed" rx="1" />
          <rect x="18" y="18" width="5.5" height="5" fill="#2496ed" rx="1" />
          <rect x="25" y="18" width="5.5" height="5" fill="#2496ed" rx="1" />
          <rect x="18" y="11.5" width="5.5" height="5" fill="#2496ed" rx="1" />
          <rect x="25" y="11.5" width="5.5" height="5" fill="#2496ed" rx="1" />
          <path d="M6 25h29c2.5 0 4.5-1.5 6-3 1.5 1.5 1.8 4 0.5 6.5C39 34 31.5 37 22 37 12.5 37 6 32.5 6 25z" fill="#2496ed" />
        </svg>
      );
  }
}
