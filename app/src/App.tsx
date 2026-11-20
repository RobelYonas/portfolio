import { Analytics } from '@vercel/analytics/react';
import Hero from '@/sections/Hero';
import Work from '@/sections/Work';
import Projects from '@/sections/Projects';
import Skills from '@/sections/Skills';
import Education from '@/sections/Education';
import Recommendations from '@/sections/Recommendations';
import Contact from '@/sections/Contact';

const links = [
  ['Work', '#work'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

export default function App() {
  return (
    <>
      <header className="topbar">
        <nav className="wrap topbar-inner" aria-label="Main">
          <a href="#top" className="topbar-name">
            Robel Yonas
          </a>
          <ul className="topbar-links">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <Hero />
        <Work />
        <Projects />
        <Skills />
        <Education />
        <Recommendations />
        <Contact />
      </main>

      <footer className="footer wrap">© {new Date().getFullYear()} Robel Yonas</footer>

      <Analytics />
    </>
  );
}
