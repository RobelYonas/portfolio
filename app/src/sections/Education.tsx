import { Section, Entry } from '@/components/Section';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="stack">
        <Entry
          when="Aug 2025 – Jun 2027"
          where="Gothenburg"
          title="University of Gothenburg"
          subtitle="M.Sc. Software Engineering and Management, expected June 2027"
        >
          <p>Thesis at Volvo Group, January to May 2027.</p>
          <p className="muted">
            Focus on architectures for scale-out systems (Docker, Kubernetes, GKE, Helm, GitLab CI/CD,
            GitOps), data-intensive systems and requirements engineering.
          </p>
          <p className="muted">
            Course representative for the Software Evolution Project (DAT266/DIT265): I gather classmates'
            feedback and present it to the course leadership.
          </p>
        </Entry>

        <Entry
          when="Aug 2022 – Jun 2025"
          where="Kristianstad"
          title="Kristianstad University"
          subtitle="B.Sc. Computer Science"
          link={{
            href: 'https://researchportal.hkr.se/en/studentTheses/predicting-us-domestic-flight-delays-with-machine-learning/',
            label: 'Read the thesis',
          }}
        >
          <p>Thesis: predicting US domestic flight delays with machine learning, on 17M+ records.</p>
          <p className="muted">
            Coursework in database systems (SQL), data structures, software testing and object-oriented
            design.
          </p>
        </Entry>
      </div>
    </Section>
  );
}
