import { Figure } from '@/components/Section';
import SpecFigure from '@/figures/SpecFigure';

export const CV_URL = '/Robel_Bekele_Master_CV.pdf';
export const EMAIL = 'robel4872@gmail.com';

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div>
        <h1 className="hero-name">
          <span>Robel</span>
          <span>Yonas</span>
        </h1>
        <p className="hero-lead">
          I build AI pipelines that turn loosely written requirements into specifications a machine can
          check.
        </p>
        <p className="hero-meta">
          Software engineer intern at Volvo Group in Gothenburg, writing my M.Sc. thesis there in 2027.
          Available for full-time roles from June 2027.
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

      <Figure
        label="Animation: a written wiper requirement is formalized into a three-state machine (wiping, returning, parked) and two properties are verified."
        caption="A made-up requirement, formalized and verified. This is the kind of workflow I research at Volvo."
      >
        <SpecFigure />
      </Figure>
    </section>
  );
}
