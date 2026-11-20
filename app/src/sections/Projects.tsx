import { Section, Entry } from '@/components/Section';

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="stack">
        <Entry
          when="Jan – Mar 2026"
          title="ScalyShop"
          subtitle="Cloud-native CI/CD and microservices, M.Sc. coursework"
        >
          <ul>
            <li>
              Split a monolithic web shop into three containerised services (Node.js, Vue.js, MongoDB) with
              Docker and docker-compose.
            </li>
            <li>
              Ran the database in isolation on a two-node GKE cluster, deployed with Helm charts and with
              credentials kept in Kubernetes Secrets.
            </li>
            <li>
              Built a GitLab CI/CD pipeline with Auto DevOps and Helm-deployed cluster runners, so every push
              deploys through GitOps.
            </li>
            <li>
              Shipped zero-downtime public releases using Nginx Ingress, cert-manager, automated canary
              releases across 10 replicas and Prometheus metrics.
            </li>
          </ul>
          <p className="entry-tools">Docker, Kubernetes, GKE, Helm, GitLab CI/CD, Prometheus</p>
        </Entry>

        <Entry
          when="Jan – Mar 2026"
          title="Piasta Net"
          subtitle="Game event platform, lead frontend engineer in an Agile team"
        >
          <ul>
            <li>
              Led frontend architecture and technical triage for a cross-functional team, owning component
              lifecycles and application state.
            </li>
            <li>Set up GitHub Actions pipelines that build, test and deploy to Microsoft Azure Web Apps.</li>
            <li>Added cross-browser end-to-end API and UI tests with Playwright as production quality gates.</li>
          </ul>
          <p className="entry-tools">Next.js, TypeScript, GitHub Actions, Azure, Playwright</p>
        </Entry>

        <Entry
          when="Jul 2026"
          title="US Accidents and Road Safety Analytics"
          subtitle="Personal project"
          link={{ href: 'https://us-accidents-safety-analysis.streamlit.app/', label: 'Open the live app' }}
        >
          <ul>
            <li>
              Built an accident-severity prediction pipeline and a live Streamlit app for real-time risk
              evaluation, trained on US traffic-safety data.
            </li>
            <li>
              Used SHAP and confusion-matrix analysis to find the environmental and road factors behind
              high-severity incidents.
            </li>
          </ul>
          <p className="entry-tools">Python, scikit-learn, SHAP, Streamlit</p>
        </Entry>

        <Entry when="Jun – Jul 2025" title="Parking Spot Detection" subtitle="Personal project">
          <ul>
            <li>
              Built a computer-vision and classification pipeline that reads parking-space occupancy from
              video streams in real time.
            </li>
          </ul>
          <p className="entry-tools">Python, OpenCV</p>
        </Entry>
      </div>
    </Section>
  );
}
