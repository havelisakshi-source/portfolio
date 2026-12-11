import SectionHead from './SectionHead';
import { toolkit, marquee } from '../data/content';
import { spot } from '../lib/spot';

export default function Toolkit() {
  return (
    <section id="skills">
      <SectionHead
        num="03" label="STACK" sub="TOOLS I BUILD WITH"
        title="Systems & frameworks" accent={['frameworks']}
      />

      <div className="modules">
        {toolkit.map((m) => (
          <div key={m.module} className="module glass spot reveal" onPointerMove={spot}>
            <span className="label">MODULE {m.module}</span>
            <h3>{m.title}</h3>
            <p className="muted">{m.desc}</p>
            <ul>
              {m.items.map(([name, detail]) => (
                <li key={name}>
                  <span>{name}</span>
                  <span className="mono muted">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i}>{t}<em>✦</em></span>
          ))}
        </div>
      </div>
    </section>
  );
}