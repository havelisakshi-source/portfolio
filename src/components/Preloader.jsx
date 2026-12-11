import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReduced } from '../lib/motion';

export default function Preloader({ onDone }) {
  const root = useRef();
  const num = useRef();

  useLayoutEffect(() => {
    if (prefersReduced) { onDone(); return; }

    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      gsap.timeline({ onComplete: onDone })
        .to(counter, {
          v: 100, duration: 2.2, ease: 'power3.inOut',
          onUpdate: () => {
            num.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        })
        .to('.pl-bar', { scaleX: 1, duration: 2.2, ease: 'power3.inOut' }, 0)
        .to('.pl-inner', { yPercent: -60, opacity: 0, duration: 0.6, ease: 'power2.in' })
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' }, '-=0.2');
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="preloader" ref={root}>
      <p className="pl-name">SAKSHI — GENERATIVE AI DEVELOPER</p>
      <div>
        <div className="pl-inner">
          <span className="pl-name">LOADING EXPERIENCE</span>
          <span className="pl-num" ref={num}>000</span>
        </div>
        <div className="pl-bar" style={{ marginTop: 24 }} />
      </div>
    </div>
  );
}