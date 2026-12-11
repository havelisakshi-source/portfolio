import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReduced } from '../lib/motion';

export default function RevealText({
  text, as: Tag = 'h2', className = '', style, accent = [],
  play = true, onScroll = true, delay = 0,
}) {
  const el = useRef();

  useLayoutEffect(() => {
    if (!play || prefersReduced) return;
    const ctx = gsap.context(() => {
      const vars = {
        yPercent: 0, rotate: 0, duration: 1.2, ease: 'expo.out', stagger: 0.07, delay,
      };
      if (onScroll) vars.scrollTrigger = { trigger: el.current, start: 'top 85%' };
      gsap.fromTo('.rw-i', { yPercent: 110, y: 0, rotate: 5 }, vars);
    }, el);
    return () => ctx.revert();
  }, [play]);

  return (
    <Tag ref={el} className={className} style={style}>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="rw">
            <span className={`rw-i ${accent.includes(w) ? 'accent' : ''}`}>{w}</span>
          </span>{' '}
        </span>
      ))}
    </Tag>
  );
}