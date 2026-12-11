import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import SectionHead from './SectionHead';
import Magnetic from './Magnetic';
import { featured, moreProjects, links } from '../data/content';
import { prefersReduced } from '../lib/motion';
import { spot } from '../lib/spot';

const pad = (n) => String(n).padStart(2, '0');
const hide = (e) => { e.currentTarget.style.display = 'none'; };

function Preview({ p, i }) {
  return (
    <div className="case-preview" data-cursor>
      {/* code-window mockup (always underneath) */}
      <div className="mock">
        <div className="mock-bar"><i /><i /><i /><span>{p.repo}</span></div>
        <div className="mock-body">
          <div><span className="ln">1</span><span className="cm"># {p.title}</span></div>
          {p.stack.slice(0, 5).map((s, k) => (
            <div key={s}><span className="ln">{k + 2}</span>import <b>{s}</b></div>
          ))}
          <div>
            <span className="ln">{Math.min(p.stack.length, 5) + 2}</span>
            {'> '}run {p.repo} <span className="cursor-blink" />
          </div>
        </div>
      </div>
      <span className="cp-big">{pad(i + 1)}</span>

      {/* real media on top, if provided */}
      {p.video && <video className="case-media" src={p.video} autoPlay muted loop playsInline onError={hide} />}
      {!p.video && p.image && <img className="case-media" src={p.image} alt={`${p.title} preview`} onError={hide} />}
    </div>
  );
}

export default function Projects() {
  const root = useRef();

  useLayoutEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.case-preview').forEach((el) => {
        gsap.fromTo(el,
          { clipPath: 'inset(12% 10% 12% 10% round 28px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: true } });

        const big = el.querySelector('.cp-big');
        gsap.fromTo(big, { yPercent: 30 }, { yPercent: -30, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });

        const mock = el.querySelector('.mock');
        gsap.fromTo(mock, { y: 60 }, { y: -20, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={root}>
      <SectionHead num="04" label="WORK" sub="PROJECT CASE STUDIES" title="Selected work" accent={['work']} />

      <div className="cases">
        {featured.map((p, i) => (
          <article className="case" key={p.title}>
            <div className="case-head reveal">
              <span className="label">PROJECT {pad(i + 1)} · {p.category}</span>
              <span className="label muted status">{p.status}</span>
            </div>
            <h3 className="case-title reveal">{p.title}</h3>
            <p className="case-sub reveal">{p.subtitle}</p>

            <Preview p={p} i={i} />

            <div className="case-grid">
              <div className="case-block glass spot reveal" onPointerMove={spot}>
                <span className="label">[ THE PROBLEM ]</span>
                <p>{p.problem}</p>
              </div>
              <div className="case-block glass spot reveal" onPointerMove={spot}>
                <span className="label">[ THE SOLUTION ]</span>
                <p>{p.solution}</p>
              </div>
            </div>

            <div className="case-foot">
              <div className="case-block glass reveal">
                <span className="label">[ KEY CONTRIBUTIONS ]</span>
                <ul className="contrib">{p.contributions.map((c, k) => <li key={k}>{c}</li>)}</ul>
              </div>
              <div className="case-block glass reveal">
                <span className="label">[ TECH STACK ]</span>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <span className="label">[ ARCHITECTURE ]</span>
                <p className="pattern">{p.pattern}</p>
                {p.github && (
                  <Magnetic>
                    <a className="btn" href={p.github} target="_blank" rel="noreferrer">VIEW CODEBASE ↗</a>
                  </Magnetic>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="more">
        <div className="more-head">
          <p className="label">[ MORE BUILDS ]</p>
          <a className="label" href={links.github} target="_blank" rel="noreferrer">ALL REPOSITORIES ↗</a>
        </div>
        <div className="more-grid">
          {moreProjects.map((p) => (
            <a
              key={p.title}
              className="more-card glass spot reveal"
              href={p.github || links.github}
              target="_blank"
              rel="noreferrer"
              onPointerMove={spot}
            >
              <div className="more-top">
                <span className="label">{p.category}</span>
                <span className="label muted status">{p.status}</span>
              </div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              <span className="more-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}