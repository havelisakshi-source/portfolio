import Scramble from './Scramble';
import RevealText from './RevealText';

export default function SectionHead({ num, label, sub, title, accent = [] }) {
  return (
    <header className="section-head">
      <div className="sh-top">
        <Scramble className="label" text={`${num} // ${label}`} />
        <span className="label muted">{sub}</span>
      </div>
      <RevealText as="h2" text={title} className="sh-title" accent={accent} />
    </header>
  );
}