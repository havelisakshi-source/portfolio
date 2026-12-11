import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll, lenis, store, prefersReduced } from './lib/motion';
import { chapters } from './data/content';
import Scene from './components/Scene';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import ChapterIndex from './components/ChapterIndex';
import Hero from './components/Hero';
import About from './components/About';
import Toolkit from './components/Toolkit';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';

const SECTIONS = chapters.map((c) => `#${c.id}`);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  // smooth scroll engine
  useEffect(() => initSmoothScroll(), []);

  // lock scroll during the preloader, then play the intro
  useEffect(() => {
    if (!loaded) {
      lenis?.stop();
      return;
    }
    lenis?.start();
    if (prefersReduced) store.intro = 1;
    else gsap.to(store, { intro: 1, duration: 2.4, ease: 'elastic.out(1, 0.5)' });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, [loaded]);

  useLayoutEffect(() => {
    // tell the orb which chapter is active
    const triggers = SECTIONS.map((id, i) =>
      ScrollTrigger.create({
        trigger: id,
        start: 'top center',
        onEnter: () => { store.section = i; },
        onLeaveBack: () => { store.section = Math.max(i - 1, 0); },
      })
    );

    // fade-up for every element with the .reveal class
    let batch = [];
    if (!prefersReduced) {
      batch = ScrollTrigger.batch('.reveal', {
        start: 'top 90%',
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.1, overwrite: true }
          ),
      });
    }

    return () => {
      triggers.forEach((t) => t.kill());
      batch.forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <Scene />
      <Cursor />
      {showLoader && (
        <Preloader
          onDone={() => {
            setLoaded(true);
            setTimeout(() => setShowLoader(false), 50);
          }}
        />
      )}
      <Navbar ready={loaded} />
      <ChapterIndex ready={loaded} />
      <main>
        <Hero ready={loaded} />
        <About />
        <Toolkit />
        <Projects />
        <Journey />
        <Contact />
      </main>
    </>
  );
}