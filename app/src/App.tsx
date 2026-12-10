import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Hero from '@/sections/Hero';
import Translate from '@/sections/Translate';
import Work, { WORK_COUNT } from '@/sections/Work';
import Projects, { PROJECT_COUNT } from '@/sections/Projects';
import Skills from '@/sections/Skills';
import Education from '@/sections/Education';
import Recommendations from '@/sections/Recommendations';
import Contact from '@/sections/Contact';

const links: [string, string, number?][] = [
  ['Work', '#work', WORK_COUNT],
  ['Projects', '#projects', PROJECT_COUNT],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

const gothenburgTime = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Stockholm', hour: '2-digit', minute: '2-digit' }).format(new Date());

function Clock() {
  const [time, setTime] = useState(gothenburgTime);
  useEffect(() => {
    const id = setInterval(() => setTime(gothenburgTime()), 15_000);
    return () => clearInterval(id);
  }, []);
  return <span className="clock">Gothenburg {time}</span>;
}

// Machine view: the same CV as plain text, from /cv.md, for AI agents and people who want to copy it
function Machine() {
  const [text, setText] = useState('Loading the plain-text CV…');
  useEffect(() => {
    fetch('/cv.md')
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then(setText)
      .catch(() => setText('The plain-text CV did not load. Open /cv.md directly, or switch back to Human.'));
  }, []);
  return (
    <div className="wrap">
      <pre className="machine">{text}</pre>
    </div>
  );
}

gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling driven by GSAP's clock, so pinned and scrubbed sections stay in step
function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ anchors: { offset: -64 } });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

export default function App() {
  const [machine, setMachine] = useState(false);
  useSmoothScroll();

  return (
    <>
      <header className="topbar">
        <nav className="wrap topbar-inner" aria-label="Main">
          <a href="#top" className="topbar-name">
            Robel Yonas
          </a>
          {/* Hidden, not removed, in Machine view so the switch keeps its place */}
          <ul className="topbar-links" style={machine ? { visibility: 'hidden' } : undefined}>
            {links.map(([label, href, count]) => (
              <li key={href}>
                <a href={href}>
                  {label}
                  {count !== undefined && <sup>{count}</sup>}
                </a>
              </li>
            ))}
          </ul>
          <Clock />
          <div className="view-switch" role="group" aria-label="View">
            <button type="button" aria-pressed={!machine} onClick={() => setMachine(false)}>
              Human
            </button>
            <button type="button" aria-pressed={machine} onClick={() => setMachine(true)}>
              Machine
            </button>
          </div>
        </nav>
      </header>

      {machine ? (
        <main>
          <Machine />
        </main>
      ) : (
        <main>
          <Hero />
          <Translate />
          <Work />
          <Projects />
          <Skills />
          <Education />
          <Recommendations />
          <Contact />
        </main>
      )}

      <footer className="footer wrap">© {new Date().getFullYear()} Robel Yonas</footer>

      <Analytics />
    </>
  );
}
