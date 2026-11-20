import type { CSSProperties } from 'react';

export const CV_URL = '/Robel_Bekele_Master_CV.pdf';
export const EMAIL = 'robel4872@gmail.com';

type Kind = 'past' | 'current' | 'next';

// Career as a state machine; each edge is labelled with when that state began.
const states: { name: string; note: string; href: string; since: string; kind: Kind }[] = [
  { name: 'kristianstad', note: 'B.Sc. Computer Science', href: '#education', since: 'aug 2022', kind: 'past' },
  { name: 'luday', note: 'Full-stack intern', href: '#luday', since: 'jun 2024', kind: 'past' },
  { name: 'youngstival', note: 'Android engineer', href: '#youngstival', since: 'oct 2024', kind: 'past' },
  { name: 'gothenburg', note: 'M.Sc. Software Engineering', href: '#education', since: 'aug 2025', kind: 'past' },
  { name: 'volvo', note: 'AI engineering intern, now', href: '#volvo', since: 'sep 2026', kind: 'current' },
  { name: 'thesis', note: 'M.Sc. thesis at Volvo Group', href: '#volvo', since: 'jan 2027', kind: 'next' },
  { name: 'available', note: 'Full-time roles', href: '#contact', since: 'jun 2027', kind: 'next' },
];

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div>
        <h1 className="hero-name">Robel Yonas</h1>
        <p className="hero-lead">
          Software engineer in Gothenburg. At Volvo Group I build AI pipelines that turn loosely written
          requirements into specifications a machine can check.
        </p>
        <p className="hero-meta">
          M.Sc. student at the University of Gothenburg, available for full-time roles from June 2027. I
          work in Swedish and English.
        </p>
        <div className="actions">
          <a className="btn" href={`mailto:${EMAIL}`}>
            Email me
          </a>
          <a className="btn btn-quiet" href={CV_URL} download>
            Download CV
          </a>
          <a href="https://github.com/RobelYonas" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/robel-yonas/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <figure className="sm">
        <figcaption className="sm-caption">
          My path so far, drawn as a state machine. Select a state to read more.
        </figcaption>
        <ol className="sm-list">
          {states.map((s, i) => (
            <li key={s.name} className="sm-step" data-kind={s.kind} style={{ '--i': i } as CSSProperties}>
              <span className="sm-edge" aria-hidden="true">
                <span className="sm-label">{s.since}</span>
              </span>
              <a href={s.href} className="sm-node" aria-current={s.kind === 'current' ? 'step' : undefined}>
                {s.name}
              </a>
              <span className="sm-note">{s.note}</span>
            </li>
          ))}
        </ol>
      </figure>
    </section>
  );
}
