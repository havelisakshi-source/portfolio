import { useEffect, useState } from 'react';
import SectionHead from './SectionHead';
import RevealText from './RevealText';
import Magnetic from './Magnetic';
import { links } from '../data/content';
import { scrollTo } from '../lib/motion';
import { spot } from '../lib/spot';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');

  // live IST clock in the footer
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked by browser */
    }
  };

  return (
    <section id="contact" className="contact">
      <SectionHead
        num="06"
        label="CONTACT"
        sub="GET IN TOUCH"
        title="Open for opportunities"
        accent={['opportunities']}
      />

      <span className="label contact-status status">STATUS: OPEN TO AI/ML INTERNSHIPS</span>

      <RevealText
        as="h2"
        className="contact-title"
        text="Let's build something intelligent."
        accent={['intelligent.']}
      />

      <p className="contact-lead reveal">
        I'm most interested in agentic systems, grounded RAG and practical GenAI products. Working on
        something interesting or hiring for an internship? My inbox is open.
      </p>

      <div className="contact-grid">
        <div className="mail-card glass spot reveal" onPointerMove={spot}>
          <span className="label">DIRECT EMAIL</span>
          <a className="mail-addr" href={`mailto:${links.email}`}>{links.email}</a>
          <div className="mail-actions">
            <Magnetic>
              <a className="btn primary" href={`mailto:${links.email}`}>COMPOSE MAIL</a>
            </Magnetic>
            <Magnetic>
              <button className="btn" onClick={copy}>
                {copied ? 'COPIED ✓' : 'COPY ADDRESS'}
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="link-cards">
          <a className="link-card glass reveal" href={links.github} target="_blank" rel="noreferrer">
            <span>
              <span className="label">GITHUB</span>
              <strong>View my repositories</strong>
            </span>
            <span>↗</span>
          </a>
          <a className="link-card glass reveal" href={links.linkedin} target="_blank" rel="noreferrer">
            <span>
              <span className="label">LINKEDIN</span>
              <strong>Connect with me</strong>
            </span>
            <span>↗</span>
          </a>
        </div>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} SAKSHI · BUILT WITH REACT THREE FIBER & GSAP</span>
        <span>INDIA · IST {time}</span>
        <button onClick={() => scrollTo('#hero')}>BACK TO TOP ↑</button>
      </footer>
    </section>
  );
}