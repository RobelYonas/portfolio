import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

export const EMAIL = 'robel4872@gmail.com';

const PLACES: [string, string][] = [
  ['Volvo Group', '2026 to now'],
  ['Luday', '2024'],
  ['Youngstival', '2024 to 2025'],
  ['University of Gothenburg', '2025 to 2027'],
  ['Kristianstad University', '2022 to 2025'],
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // The page's one unprompted moment: the headline rises out of its masks on load
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const split = SplitText.create(el.querySelector('.hero-head'), { type: 'words', mask: 'words' });
      gsap.from(split.words, { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.05, delay: 0.1 });
      gsap.from(el.querySelectorAll('.hero-sub > *'), { opacity: 0, y: 14, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.55 });
      return () => split.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" className="hero wrap">
      <h1 className="hero-head">
        <span>Plain requirements in,</span>
        <span>checkable specs out.</span>
      </h1>

      <div className="hero-sub">
        <p className="hero-intro">
          I'm Robel Yonas, a software engineer in Gothenburg. At Volvo Group I research how LLMs turn requirements
          for safety-critical software into specifications a machine can verify.
        </p>
        <div>
          <p className="hero-meta">
            M.Sc. student at the University of Gothenburg. Available for full-time roles from June 2027.
          </p>
          <div className="links">
            <a href={`mailto:${EMAIL}`}>Email me</a>
            <a href="https://github.com/RobelYonas" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/robel-yonas/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="worked">
        <p className="worked-caption">Where I've worked and studied</p>
        <ul className="worked-grid">
          {PLACES.map(([place, years]) => (
            <li key={place}>
              {place}
              <span className="worked-years">{years}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
