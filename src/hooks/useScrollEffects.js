import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/portfolio.js';

export function useScrollEffects(bgWrapRef, footerRef) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let blurRaf = 0;

    function updateHeaderState() {
      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 32);
    }

    function updateActiveNav() {
      const probeY = (window.scrollY || 0) + window.innerHeight * 0.32;
      let currentId = 'home';

      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
    }

    function updateBgBlur() {
      blurRaf = 0;
      const bgWrap = bgWrapRef.current;
      if (!bgWrap) return;

      const y = window.scrollY || window.pageYOffset || 0;
      const footer = footerRef.current;
      const footerBottom = footer
        ? footer.getBoundingClientRect().bottom + y
        : document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, footerBottom - window.innerHeight);
      const progress = y <= 2 ? 0 : Math.min(1, y / maxScroll);
      const eased = Math.pow(progress, 0.72);
      const blurPx = (eased * 22).toFixed(2);
      const scale = (1 + eased * 0.08).toFixed(4);
      const dim = (eased * 0.36).toFixed(3);

      bgWrap.style.setProperty('--bg-blur', `${blurPx}px`);
      bgWrap.style.setProperty('--bg-scale', scale);
      bgWrap.style.setProperty('--bg-dim', dim);
    }

    function scheduleBlur() {
      if (!blurRaf) {
        blurRaf = requestAnimationFrame(updateBgBlur);
      }
    }

    function onScroll() {
      updateHeaderState();
      updateActiveNav();
      scheduleBlur();
    }

    function onResize() {
      updateActiveNav();
      scheduleBlur();
    }

    updateHeaderState();
    updateActiveNav();
    updateBgBlur();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (blurRaf) {
        cancelAnimationFrame(blurRaf);
      }
    };
  }, [bgWrapRef, footerRef]);

  return { isScrolled, activeSection };
}
