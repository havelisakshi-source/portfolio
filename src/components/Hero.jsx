import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import Scramble from './Scramble';
import Magnetic from './Magnetic';
import { links } from '../data/content';
import { prefersReduced } from '../lib/motion';

export default function Hero({ ready }) {
  const root = useRef();

  useLayoutEffect(() => {
    if (!ready || prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ delay: 0.2 })
        .fromTo('.hn-l', { yPercent: 105, y: 0 }, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.07 })
        .fromTo('.hero-fade', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.1 }, '-=0.8');

      const scroll = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-name', { yPercent: 25, letterSpacing: '0.04em', opacity: 0.1, ease: 'none', scrollTrigger: scroll });
      gsap.to('.hero-sub, .hero-meta', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { ...scroll, end: '60% top' } });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" ref={root} className="hero">
      <div className="hero-meta">
        <Scramble className="label" text="INDIA // OPEN TO AI-ML INTERNSHIPS" play={ready} onScroll={false} delay={0.5} />
        <Scramble className="label muted" text="(01) HELLO" play={ready} onScroll={false} delay={0.7} />
      </div>

      <h1 className="hero-name" aria-label="Sakshi">
        {'SAKSHI'.split('').map((c, i) => (
          <span className="hn-mask" key={i}><span className="hn-l">{c}</span></span>
        ))}
      </h1>

      <div className="hero-sub">
        <Scramble as="p" className="hero-role" text="GENERATIVE AI DEVELOPER" play={ready} onScroll={false} delay={1} />
        <p className="hero-intro hero-fade">
          Final-year B.Tech student building agentic systems, RAG pipelines and LLM tools
          that turn plain language into working software.
        </p>
        <div className="hero-links hero-fade">
          <Magnetic><a href={links.github} target="_blank" rel="noreferrer">GITHUB</a></Magnetic>
          <span className="muted">/</span>
          <Magnetic><a href={links.linkedin} target="_blank" rel="noreferrer">LINKEDIN</a></Magnetic>
          <span className="muted">/</span>
          <Magnetic><a href={`mailto:${links.email}`}>EMAIL</a></Magnetic>
        </div>
      </div>

      <div className="scroll-hint hero-fade">
        <span className="scroll-line" /> SCROLL TO EXPLORE
      </div>
    </section>
  );
}