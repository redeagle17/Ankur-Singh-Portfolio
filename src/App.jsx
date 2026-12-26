import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import BackgroundPhoto from './components/BackgroundPhoto.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import FeaturedProjects from './components/FeaturedProjects.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import { useScrollReveal } from './hooks/useScrollReveal.js';

export default function App() {
  const bgWrapRef = useRef(null);
  const footerRef = useRef(null);
  const toastTimerRef = useRef(0);
  const [toast, setToast] = useState({ message: '', visible: false });

  const { isScrolled, activeSection } = useScrollEffects(bgWrapRef, footerRef);
  useScrollReveal();

  const notify = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  return (
    <>
      <Navbar isScrolled={isScrolled} activeSection={activeSection} />

      <div className="page-wrap" id="page-wrap">
        <BackgroundPhoto ref={bgWrapRef} />

        <main>
          <Hero />
          <About />
          <Experience />
          <FeaturedProjects />
          <Skills />
          <Projects />
          <Education />
          <Contact onNotify={notify} />
        </main>

        <Footer ref={footerRef} />
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
