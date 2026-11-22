import type { ReactNode } from 'react';
import { Section, Figure } from '@/components/Section';
import PipelineFigure from '@/figures/PipelineFigure';
import { EventsFigure, ParkingFigure, SeverityFigure } from '@/figures/StillFigures';

type ProjectProps = {
  layout?: 'wide' | 'side';
  figure: ReactNode;
  label: string;
  title: string;
  meta: string;
  tools: string;
  link?: { href: string; label: string };
  children: ReactNode;
};

function Project({ layout, figure, label, title, meta, tools, link, children }: ProjectProps) {
  return (
    <article className={`project${layout ? ` project-${layout}` : ''}`}>
      <Figure label={label}>{figure}</Figure>
      <div className="project-text">
        <div>
          <h3 className="project-title">{title}</h3>
          <p className="project-meta">{meta}</p>
        </div>
        <div className="project-body">
          {children}
          <p className="entry-tools">{tools}</p>
          {link && (
            <p>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="projects">
        <Project
          layout="wide"
          figure={<PipelineFigure />}
          label="Animation: a GitLab pipeline builds and tests ScalyShop, rolls a canary release out to 10 pods while the error rate stays flat, then promotes it to production."
          title="ScalyShop"
          meta="M.Sc. coursework, Jan to Mar 2026"
          tools="Docker, Kubernetes, GKE, Helm, GitLab CI/CD, Prometheus"
        >
          <p>
            I split a monolithic web shop into three containerised services (Node.js, Vue.js, MongoDB) and
            ran them on a two-node GKE cluster with Helm. Every push runs a GitLab CI/CD pipeline that deploys
            through GitOps.
          </p>
          <p>
            Releases go out as canaries across 10 replicas behind Nginx Ingress and cert-manager, with
            Prometheus watching, so the public site never goes down during a deploy.
          </p>
        </Project>

        <Project
          figure={<EventsFigure />}
          label="Illustration: the Piasta Net events page with a terminal showing Playwright tests passing in Chromium, Firefox and WebKit."
          title="Piasta Net"
          meta="Game event platform, lead frontend engineer, Jan to Mar 2026"
          tools="Next.js, TypeScript, GitHub Actions, Azure, Playwright"
        >
          <p>
            I led frontend architecture and triage for a cross-functional Agile team. GitHub Actions builds,
            tests and deploys to Azure Web Apps, and cross-browser Playwright tests gate every release.
          </p>
        </Project>

        <Project
          figure={<SeverityFigure />}
          label="Illustration: the US Accidents Streamlit app, with weather and visibility inputs, a predicted severity of High, and the top factors driving it."
          title="US Accidents and Road Safety"
          meta="Personal project, Jul 2026"
          tools="Python, scikit-learn, SHAP, Streamlit"
          link={{ href: 'https://us-accidents-safety-analysis.streamlit.app/', label: 'Open the live app' }}
        >
          <p>
            A live Streamlit app that predicts accident severity from road and weather conditions. I used SHAP
            and confusion-matrix analysis to find the factors behind high-severity incidents.
          </p>
        </Project>

        <Project
          layout="side"
          figure={<ParkingFigure />}
          label="Illustration: an aerial camera frame of a parking lot with detection boxes, red over taken spaces and green over two free ones."
          title="Parking Spot Detection"
          meta="Personal project, Jun to Jul 2025"
          tools="Python, OpenCV"
        >
          <p>
            A computer-vision and classification pipeline that reads which parking spaces are free from a video
            stream, in real time.
          </p>
        </Project>
      </div>
    </Section>
  );
}
