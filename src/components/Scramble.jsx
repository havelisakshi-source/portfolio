import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReduced } from '../lib/motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#*';

export default function Scramble({ text, as: Tag = 'span', className = '', play = true, onScroll = true, delay = 0 }) {
  const el = useRef();

  useEffect(() => {
    const node = el.current;
    if (!play) return;
    if (prefersReduced) { node.style.visibility = 'visible'; return; }

    let raf, timer, st, frame = 0;

    const run = () => {
      const revealed = Math.floor(frame / 2);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        out += i < revealed || text[i] === ' '
          ? text[i]
          : CHARS[(Math.random() * CHARS.length) | 0];
      }
      node.textContent = out;
      frame++;
      if (revealed < text.length) raf = requestAnimationFrame(run);
      else node.textContent = text;
    };

    const start = () => {
      timer = setTimeout(() => { node.style.visibility = 'visible'; run(); }, delay * 1000);
    };

    if (onScroll) st = ScrollTrigger.create({ trigger: node, start: 'top 92%', once: true, onEnter: start });
    else start();

    return () => { cancelAnimationFrame(raf); clearTimeout(timer); st?.kill(); node.textContent = text; };
  }, [play, text]);

  return <Tag ref={el} className={className} style={{ visibility: 'hidden' }}>{text}</Tag>;
}