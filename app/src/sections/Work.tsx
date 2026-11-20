import { Section, Entry } from '@/components/Section';

export default function Work() {
  return (
    <Section id="work" title="Work">
      <div className="stack">
        <Entry
          id="volvo"
          when="Sep 2026 – now"
          where="Gothenburg"
          title="Volvo Technology AB"
          subtitle="Software Engineer Intern, AI Engineering"
        >
          <ul>
            <li>
              Researched how LLMs can turn informal, natural-language requirements for safety-critical
              embedded software into structured, machine-checkable specifications built on state machines.
            </li>
            <li>
              Ran gap analyses comparing prompting and verification techniques on feasibility, translation
              accuracy and failure modes under real embedded-engineering constraints.
            </li>
            <li>
              Designed the architecture blueprint and feasibility roadmap for an internal AI pipeline,
              covering automated verification loops, risk mitigation and tooling recommendations for
              engineering teams.
            </li>
          </ul>
          <p className="muted">Continuing as an M.Sc. thesis student, January to May 2027.</p>
        </Entry>

        <Entry
          id="kristianstad"
          when="Feb – Jun 2025"
          where="Kristianstad"
          title="Kristianstad University"
          subtitle="Data Engineering Researcher, B.Sc. thesis"
          link={{
            href: 'https://researchportal.hkr.se/en/studentTheses/predicting-us-domestic-flight-delays-with-machine-learning/',
            label: 'Read the thesis',
          }}
        >
          <ul>
            <li>
              Built an end-to-end Python ML pipeline over 17M+ US flight records, with reproducible
              preprocessing: cyclical sine/cosine time encoding, one-hot encoding and stratified 80/20 splits.
            </li>
            <li>
              Benchmarked four supervised models, including XGBoost, with 3-fold cross-validation and
              scikit-learn ColumnTransformer pipelines, reaching 90% accuracy and 0.85 precision.
            </li>
            <li>
              Removed post-departure data leakage and used SHAP to find the 15 strongest delay drivers in an
              imbalanced dataset.
            </li>
          </ul>
        </Entry>

        <Entry
          id="youngstival"
          when="Oct 2024 – Jun 2025"
          where="Kristianstad"
          title="Youngstival"
          subtitle="Mobile Software Engineer"
          link={{ href: 'https://github.com/RobelYonas/SpacesbyYG', label: 'View the code on GitHub' }}
        >
          <ul>
            <li>
              Shipped core Android features in 17+ production commits: real-time data sync, automated alerts
              and Stripe payments, built with Kotlin and Firebase.
            </li>
            <li>
              Diagnosed, debugged and refactored legacy modules to make live services more stable, working in
              an Agile team.
            </li>
          </ul>
        </Entry>

        <Entry
          id="luday"
          when="Jun – Sep 2024"
          where="Gothenburg"
          title="Luday AB"
          subtitle="Software Engineer Intern, Full Stack"
        >
          <ul>
            <li>
              Built a reusable Python content adapter for Content API email records, with configurable
              schemas, full CRUD support and strict error handling.
            </li>
            <li>
              Wrote the Software Design Document and architecture viewpoint diagrams for the notifications
              module of CreditWiz, a loan application.
            </li>
            <li>
              Built responsive React and TypeScript views for deliveries and order confirmation in
              BestDealNaija, with dynamic product-category APIs and 404 error boundaries.
            </li>
          </ul>
        </Entry>
      </div>
    </Section>
  );
}
