import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import SectionHead from './SectionHead';
import { principles, workflow, stats, about } from '../data/content';
import { prefersReduced } from '../lib/motion';
import { spot, tilt, untilt } from '../lib/spot';

export default function About() {
  const root = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // numbers count up once they scroll into view
      gsap.utils.toArray('.stat-num').forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        if (prefersReduced) { el.textContent = end + suffix; return; }
        const counter = { v: 0 };
        gsap.to(counter, {
          v: end, duration: 2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { el.textContent = Math.round(counter.v) + suffix; },
        });
      });

      if (prefersReduced) return;

      // 1. frame + photo: curtain wipe from the bottom
      gsap.fromTo('.portrait-frame',
        { clipPath: 'inset(100% 0% 0% 0% round 24px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.6, ease: 'expo.inOut',
          scrollTrigger: { trigger: '.portrait-wrap', start: 'top 80%', once: true } });

      // 2. photo slowly zooms out while you scroll past
      gsap.fromTo('.portrait img',
        { scale: 1.25 },
        { scale: 1, ease: 'none',
          scrollTrigger: { trigger: '.portrait-wrap', start: 'top bottom', end: 'bottom top', scrub: true } });

      // 3. badge pops in after the reveal
      gsap.fromTo('.portrait-badge',
        { scale: 0, rotate: -90 },
        { scale: 1, rotate: 0, duration: 1.2, ease: 'back.out(1.7)', delay: 1.2,
          scrollTrigger: { trigger: '.portrait-wrap', start: 'top 80%', once: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  // if /sakshi.jpg is missing, show the GitHub avatar instead
  const useFallback = (e) => {
    if (e.currentTarget.src !== about.fallback) e.currentTarget.src = about.fallback;
  };

  return (
    <section id="about" ref={root}>
      <SectionHead
        num="02" label="MINDSET" sub="HOW I THINK & BUILD"
        title="Models are the engine. Grounding is the product."
        accent={['Grounding']}
      />

      <div className="about-grid">
        <div className="portrait-wrap" onPointerMove={tilt} onPointerLeave={untilt} data-cursor>
          <div className="portrait-frame">
            <div className="portrait">
              <img src={about.photo} alt="Sakshi" onError={useFallback} />
              <div className="portrait-tint" />
              <div className="portrait-scan" />
              <div className="portrait-tag">
                <span className="label">SAKSHI</span>
                <span className="label muted">GENERATIVE AI DEVELOPER</span>
              </div>
            </div>
          </div>

          {/* rotating circular badge */}
          <svg className="portrait-badge" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <circle cx="60" cy="60" r="58" className="badge-bg" />
            <text className="badge-text">
              <textPath href="#badge-circle">GENERATIVE AI DEVELOPER · OPEN TO WORK ·</textPath>
            </text>
            <text x="60" y="68" textAnchor="middle" className="badge-star">✦</text>
          </svg>
        </div>

        <div className="about-text reveal">
          <p className="lead">
            I'm a final-year B.Tech student specialising in Generative AI, and I like building
            systems where models do real, reliable work — from language to vision to robotics.
          </p>
          <p>
            My focus is everything that makes AI trustworthy in practice: retrieval that grounds
            answers in real sources, agents that break complex tasks into clear steps, safety layers
            that check what goes in and out, and vision models that act on what they see.
          </p>
          <p>
            Right now I'm working at Inphora Pvt. Limited while building larger systems on the side —
            an autonomous surveillance drone, a multi-agent mesh and an AI trading screener.
          </p>
          <p className="note">↳ Current focus: agent orchestration with LangGraph and production-grade RAG.</p>

          <div className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat glass spot" onPointerMove={spot}>
                <span className="stat-num" data-count={s.value} data-suffix={s.suffix}>0{s.suffix}</span>
                <span className="label muted stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-meta">
        <div>
          <p className="label" style={{ marginBottom: 14 }}>[ PRINCIPLES ]</p>
          <ul className="principles">
            {principles.map((p, i) => (
              <li key={p} className="reveal"><span className="mono">0{i + 1}</span>{p}</li>
            ))}
          </ul>
        </div>
        <p className="about-quote reveal">
          “I'd rather ship a small system that is <span className="accent">right</span> than a big one that only looks smart.”
        </p>
      </div>

      <p className="label">[ HOW A PROJECT MOVES ]</p>
      <div className="stages">
        {workflow.map((s) => (
          <div key={s.stage} className="stage glass spot reveal" onPointerMove={spot}>
            <span className="label muted">STAGE {s.stage} ↳</span>
            <h4>{s.title}</h4>
            <p>{s.line}</p>
            <span className="out">OUTPUT: {s.output}</span>
          </div>
        ))}
      </div>
    </section>
  );
}