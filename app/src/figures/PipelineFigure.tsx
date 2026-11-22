import { Badge, Bar, Chart, Check, Count, Meter, Roll, Stage, Text, Window, type Act } from '@/kit';
import './figures.css';

// ScalyShop: a push runs the GitLab pipeline, the canary rolls out across ten
// pods while the error rate stays flat, then the release is promoted.
// What the system does, so there is no cursor.

type S = { run: number; started: boolean; done: number; canary: number; passed: boolean };

const initial: S = { run: 412, started: false, done: 0, canary: 0, passed: false };
const POSTER: S = { run: 412, started: true, done: 4, canary: 10, passed: true };

const STAGES = [
  { stage: 'Build', job: 'docker build' },
  { stage: 'Test', job: 'unit and e2e' },
  { stage: 'Canary', job: 'helm upgrade' },
  { stage: 'Production', job: 'promote' },
];
const ERRORS = [3, 3.4, 2.8, 3.1, 2.9, 3.2, 2.7, 3, 2.9, 3.1, 2.8, 3];

async function script(a: Act<S>) {
  await a.wait(500);
  await a.set({ started: true });
  await a.wait(1100);
  await a.set({ done: 1 });
  await a.wait(1000);
  await a.set({ done: 2 });
  for (const pods of [1, 4, 7, 10]) {
    await a.wait(650);
    await a.set({ canary: pods });
  }
  await a.wait(600);
  await a.set({ done: 3 });
  await a.wait(900);
  await a.set({ done: 4, passed: true });
  await a.wait(2600);
  // The next push starts a new pipeline: its number rolls and the board clears for it
  await a.set((s) => ({ run: s.run + 1, passed: false, started: false }));
  for (const done of [3, 2, 1, 0]) {
    await a.wait(70);
    await a.set({ done, canary: done > 2 ? 10 : 0 });
  }
  await a.wait(500);
}

export default function PipelineFigure() {
  return (
    <Stage
      width={880}
      height={380}
      compact={{ below: 720, width: 358, height: 336 }}
      initial={initial}
      poster={POSTER}
      script={script}
      className="fig pf"
    >
      {(s) => (
        <>
          <Window url="gitlab.com/robelyonas/scalyshop/-/pipelines" urlShape="pill" className="pf-window">
            <div className="pf-page">
              <div className="pf-head">
                <Text className="pf-title">Pipeline</Text>
                <span className="pf-run">
                  #<Count value={s.run} format={(n) => String(n)} />
                </span>
                <Badge tone={s.passed ? 'success' : s.started ? 'accent' : 'neutral'} dot>
                  <Roll variant="fade">{s.passed ? 'Passed' : s.started ? 'Running' : 'Queued'}</Roll>
                </Badge>
              </div>
              <div className="pf-stages">
                {STAGES.map((st, i) => (
                  <div key={st.stage} className="pf-col">
                    <Text className="pf-col-name">{st.stage}</Text>
                    <div className="pf-job" data-done={s.done > i || undefined}>
                      <Check on={s.done > i} pending={s.started && s.done === i} size={14} />
                      <Text className="pf-job-name">{st.job}</Text>
                    </div>
                    {i === 2 && (
                      <div className="pf-canary">
                        <Meter value={s.canary / 10} tone={s.canary === 10 ? 'success' : 'accent'} />
                        <span className="pf-pods">
                          <Roll>{String(s.canary)}</Roll> of 10 pods
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="pf-log">
                {[
                  [120, 220],
                  [90, 260],
                  [140, 180],
                  [100, 240],
                ].map(([a, b], i) => (
                  <div key={i} className="pf-log-row">
                    <Bar w={a} h={6} tone={3} />
                    <Bar w={b} h={6} tone={2} />
                  </div>
                ))}
              </div>
            </div>
          </Window>

          <div className="pf-errors">
            <div className="pf-errors-head">
              <Text className="pf-title">Error rate</Text>
              <Text className="pf-muted">Prometheus</Text>
            </div>
            {/* Monitoring is always on; the flat line during the rollout is the point */}
            <Chart data={ERRORS} width={252} height={56} max={20} dot={false} />
          </div>
        </>
      )}
    </Stage>
  );
}
