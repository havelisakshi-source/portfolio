import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { scrollTo, prefersReduced } from '../lib/motion';
import { chapters } from '../data/content';
import Magnetic from './Magnetic';

export default function Navbar({ ready }) {
  const nav = useRef();
  const bar = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    }, nav);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!ready || prefersReduced) return;
    gsap.fromTo(nav.current, { yPercent: -100, y: 0 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', delay: 0.5 });
  }, [ready]);

  const go = (e, id) => { e.preventDefault(); scrollTo(id); };

  return (
    <nav ref={nav} className="nav">
      <a href="#hero" className="nav-logo" onClick={(e) => go(e, '#hero')}>
        SAKSHI<span>.AI</span>
      </a>
      <div className="nav-links">
        {chapters.slice(1).map((c) => (
          <Magnetic key={c.id} strength={0.25}>
            <a href={`#${c.id}`} onClick={(e) => go(e, `#${c.id}`)}>({c.num}) {c.label}</a>
          </Magnetic>
        ))}
      </div>
      <div className="nav-progress" ref={bar} />
    </nav>
  );
}