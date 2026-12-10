import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section, Figure } from "@/components/Section";
import PipelineFigure from "@/figures/PipelineFigure";
import {
  EventsFigure,
  ParkingFigure,
  SeverityFigure,
} from "@/figures/StillFigures";

type Project = {
  id: string;
  name: string;
  meta: string;
  wide?: boolean;
  figure: ReactNode;
  label: string;
  tools: string;
  link?: { href: string; label: string };
  body: ReactNode;
};

const PROJECTS: Project[] = [
  {
    id: "scalyshop",
    name: "ScalyShop",
    meta: "Cloud-native CI/CD, 2026",
    wide: true,
    figure: <PipelineFigure />,
    label:
      "Animation: a GitLab pipeline builds and tests ScalyShop, rolls a canary release out to 10 pods while the error rate stays flat, then promotes it to production.",
    tools: "Docker, Kubernetes, GKE, Helm, GitLab CI/CD, Prometheus",
    body: (
      <>
        <p>
          M.Sc. coursework, January to March 2026. I split a monolithic web shop
          into three containerised services (Node.js, Vue.js, MongoDB) and ran
          them on a two-node GKE cluster with Helm. Every push runs a GitLab
          CI/CD pipeline that deploys through GitOps.
        </p>
        <p>
          Releases go out as canaries across 10 replicas behind Nginx Ingress
          and cert-manager, with Prometheus watching, so the public site never
          goes down during a deploy.
        </p>
      </>
    ),
  },
  {
    id: "piasta",
    name: "Piasta Net",
    meta: "Game event platform, 2026",
    figure: <EventsFigure />,
    label:
      "Illustration: the Piasta Net events page with a terminal showing Playwright tests passing in Chromium, Firefox and WebKit.",
    tools: "Next.js, TypeScript, GitHub Actions, Azure, Playwright",
    body: (
      <p>
        Lead frontend engineer in an Agile team, January to March 2026. I led
        frontend architecture and triage. GitHub Actions builds, tests and
        deploys to Azure Web Apps, and cross-browser Playwright tests gate every
        release.
      </p>
    ),
  },
  {
    id: "accidents",
    name: "Road Safety",
    meta: "ML and Streamlit, 2026",
    figure: <SeverityFigure />,
    label:
      "Illustration: the US Accidents Streamlit app, with weather and visibility inputs, a predicted severity of High, and the top factors driving it.",
    tools: "Python, scikit-learn, SHAP, Streamlit",
    link: {
      href: "https://us-accidents-safety-analysis.streamlit.app/",
      label: "Open the live app",
    },
    body: (
      <p>
        US Accidents and Road Safety Analytics, a personal project from July
        2026. A live Streamlit app that predicts accident severity from road and
        weather conditions. I used SHAP and confusion-matrix analysis to find
        the factors behind high-severity incidents.
      </p>
    ),
  },
  {
    id: "parking",
    name: "Parking Spots",
    meta: "Computer vision, 2025",
    figure: <ParkingFigure />,
    label:
      "Illustration: an aerial camera frame of a parking lot with detection boxes, red over taken spaces and green over two free ones.",
    tools: "Python, OpenCV",
    body: (
      <p>
        Parking Spot Detection, a personal project from June to July 2025. A
        computer-vision and classification pipeline that reads which parking
        spaces are free from a video stream, in real time.
      </p>
    ),
  },
];

// Opens and closes its height with the click that caused it; stays mounted
// until the close finishes so the illustration leaves with it
function Panel({
  open,
  id,
  wide,
  children,
}: {
  open: boolean;
  id: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true); // mount before the open animation runs

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = () => ScrollTrigger.refresh();
    if (open) {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: still ? 0 : 0.7,
          ease: "power3.inOut",
          onComplete: done,
        },
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: still ? 0 : 0.5,
        ease: "power3.inOut",
        onComplete: () => (setMounted(false), done()),
      });
    }
  }, [open, mounted]);

  if (!mounted) return null;
  return (
    <div ref={ref} id={id} className="proj-clip">
      <div className="proj-panel" data-wide={wide || undefined}>
        {children}
      </div>
    </div>
  );
}

// Shown in the nav; keep in step with PROJECTS above
export const PROJECT_COUNT = 4;

export default function Projects() {
  // The lead project starts open so the page shows work before anyone clicks
  const [open, setOpen] = useState<string[]>(["scalyshop"]);
  const toggle = (id: string) =>
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  return (
    <div className="band">
      <Section id="projects" title="Projects" count={PROJECTS.length}>
        {PROJECTS.map((p) => {
          const isOpen = open.includes(p.id);
          return (
            <article key={p.id} className="proj">
              <h3 style={{ margin: 0 }}>
                <button
                  type="button"
                  className="proj-toggle"
                  aria-expanded={isOpen}
                  aria-controls={`${p.id}-panel`}
                  onClick={() => toggle(p.id)}
                >
                  <span className="proj-name">{p.name}</span>
                  <span className="proj-side">
                    <span className="proj-meta">{p.meta}</span>
                    <span className="proj-mark" aria-hidden="true" />
                  </span>
                </button>
              </h3>
              <Panel open={isOpen} id={`${p.id}-panel`} wide={p.wide}>
                <Figure label={p.label}>{p.figure}</Figure>
                <div className="proj-text">
                  {p.body}
                  <p className="entry-tools">{p.tools}</p>
                  {p.link && (
                    <p>
                      <a href={p.link.href} target="_blank" rel="noreferrer">
                        {p.link.label}
                      </a>
                    </p>
                  )}
                </div>
              </Panel>
            </article>
          );
        })}
      </Section>
    </div>
  );
}
