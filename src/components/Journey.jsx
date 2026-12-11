import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHead from './SectionHead';
import { journey } from '../data/content';
import { prefersReduced } from '../lib/motion';

export default function Journey() {
  const root = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.fromTo('.tl-fill', { scaleY: 0 }, {
          scaleY: 1, ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true },
        });
      }
      gsap.utils.toArray('.epoch').forEach((el) => {
        ScrollTrigger.create({
          trigger: el, start: 'top 70%',
          onEnter: () => el.classList.add('is-active'),
          onLeaveBack: () => el.classList.remove('is-active'),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root}>
      <SectionHead num="05" label="JOURNEY" sub="TIMELINE & MILESTONES" title="How I got here" accent={['here']} />

      <div className="timeline">
        <div className="tl-line"><div className="tl-fill" /></div>
        {journey.map((e) => (
          <div key={e.tag} className="epoch reveal">
            <div className="epoch-top">
              <span className="label">{e.period}</span>
              <span className="label muted">{e.tag}</span>
            </div>
            <h3>{e.title}</h3>
            <p className="role mono">{e.role}</p>
            <p>{e.text}</p>
            <div className="chips">{e.chips.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}