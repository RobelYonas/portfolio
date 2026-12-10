import { Section } from '@/components/Section';

const groups: [string, string][] = [
  ['Languages and frameworks', 'Python, TypeScript, Node.js, React, Next.js, Kotlin, SQL'],
  [
    'AI and data',
    'LLM pipelines, automated verification workflows, ML pipeline engineering, pandas, scikit-learn, XGBoost, SHAP, OpenCV',
  ],
  [
    'Cloud, CI/CD and DevOps',
    'Docker, Kubernetes, Google Cloud Platform (GKE), Helm, GitLab CI/CD, GitHub Actions, Bitbucket, GitOps, canary releases, Prometheus, Microsoft Azure Web Apps, basic Linux and Bash, AWS (Cloud Practitioner in progress)',
  ],
  [
    'APIs, databases and tools',
    'REST API design, GraphQL (academic), MongoDB, Firebase Firestore, Playwright end-to-end testing, Jira, Confluence',
  ],
  ['Spoken languages', 'English, Swedish, Amharic'],
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skills">
        {groups.map(([name, items]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
