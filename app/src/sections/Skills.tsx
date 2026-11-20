import { Section } from '@/components/Section';

const groups: [string, string][] = [
  ['Languages and frameworks', 'Python, TypeScript, Node.js, React, Next.js, Kotlin, SQL'],
  [
    'AI, verification and data',
    'LLM pipelines, requirements autoformalization, state machines, automated verification workflows, scikit-learn, XGBoost, SHAP, pandas, OpenCV, ML pipeline engineering',
  ],
  [
    'Cloud, CI/CD and DevOps',
    'GitLab CI/CD, GitHub Actions, Bitbucket, Docker, Kubernetes, Google Cloud Platform, GKE, Helm, GitOps, canary releases, Prometheus, Microsoft Azure Web Apps, Linux and Bash, AWS Cloud Practitioner (in progress)',
  ],
  [
    'APIs, databases and tools',
    'REST API design, GraphQL, MongoDB, Firebase Firestore, Playwright, Jira, Confluence',
  ],
  ['Spoken languages', 'Swedish, English, Amharic'],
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
