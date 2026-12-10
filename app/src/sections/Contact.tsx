import { Section } from '@/components/Section';
import { EMAIL } from '@/sections/Hero';

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="hero-meta">
        I'm looking for full-time software engineering roles from June 2027. Email me and I'll send my
        full CV.
      </p>
      <a className="contact-email" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="actions" style={{ marginTop: 0 }}>
        <a href="https://github.com/RobelYonas" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/robel-yonas/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </Section>
  );
}
