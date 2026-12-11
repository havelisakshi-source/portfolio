import { useLayoutEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { chapters } from '../data/content';
import { scrollTo } from '../lib/motion';

export default function ChapterIndex({ ready }) {
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const triggers = chapters.map((c, i) =>
      ScrollTrigger.create({
        trigger: `#${c.id}`,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => self.isActive && setActive(i),
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <aside className={`chapter-index ${ready ? 'is-ready' : ''}`}>
      {chapters.map((c, i) => (
        <button key={c.id} className={i === active ? 'is-active' : ''} onClick={() => scrollTo(`#${c.id}`)}>
          <span className="ci-bar" />
          <span className="ci-text">{c.num} // {c.label}</span>
        </button>
      ))}
    </aside>
  );
}