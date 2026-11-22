import { Bar, Button, Check, Connector, Stage, Text, Window, type Act, type Rect } from '@/kit';
import './figures.css';

// Hero: a written requirement is selected, formalized into a state machine,
// and two properties of that machine are verified. Corner of the Volvo work,
// told with a made-up wiper requirement (nothing internal).

type Phase = 'idle' | 'running' | 'done';
type S = { selected: boolean; phase: Phase; spec: boolean; edges: boolean; checks: number };

const initial: S = { selected: false, phase: 'idle', spec: false, edges: false, checks: 0 };
const POSTER: S = { selected: true, phase: 'done', spec: true, edges: true, checks: 2 };
// Rests on filler rows, near the requirement it selects next
const REST = { wide: { x: 210, y: 230 }, compact: { x: 250, y: 158 } };

const STATES = ['Wiping', 'Returning', 'Parked'];
const EDGES = ['ignition off', 'within 2 s'];
const PROPERTIES = ['Parked is reachable from every state', 'Wipers park within 2 s'];

async function script(a: Act<S>) {
  await a.wait(700);
  await a.move('req');
  await a.click();
  await a.set({ selected: true });
  await a.wait(500);
  // Aim at the button's edge, never over its label
  await a.move({ at: 'formalize', x: 0.88, y: 0.7 });
  await a.click();
  await a.set({ phase: 'running' });
  await a.wait(700);
  await a.set({ spec: true });
  a.move('rest');
  await a.wait(450);
  await a.set({ edges: true });
  await a.wait(1300);
  await a.set({ checks: 1 });
  await a.wait(550);
  await a.set({ checks: 2 });
  await a.wait(250);
  await a.set({ phase: 'done' });
  await a.wait(2600);
  // The next requirement starts clean: what the run added leaves last-first
  await a.set({ checks: 0, phase: 'idle' });
  await a.wait(80);
  await a.set({ edges: false });
  await a.wait(80);
  await a.set({ spec: false });
  await a.wait(260);
  await a.set({ selected: false });
  await a.wait(600);
}

export default function SpecFigure() {
  return (
    <Stage
      width={720}
      height={400}
      compact={{ below: 560, width: 358, height: 358 }}
      initial={initial}
      poster={POSTER}
      script={script}
      cursor={{ at: REST }}
      className="fig sf"
    >
      {(s, rect, layout) => {
        const label = s.phase === 'done' ? 'Verified' : s.phase === 'running' ? 'Checking' : 'Formalize';
        return (
          <>
            <Window title="wiper-control.req" className="sf-window">
              <div className="sf-doc">
                <div className="sf-head">
                  <Text className="sf-title">Requirements</Text>
                  <Button
                    data-target="formalize"
                    data-cursor="pointer"
                    variant="primary"
                    size="small"
                  >
                    {label}
                  </Button>
                </div>
                <div className="sf-req" data-target="req" data-cursor="pointer" data-selected={s.selected || undefined}>
                  <span className="sf-id">REQ-13</span>
                  <span className="sf-text">
                    When the ignition is switched off, the wipers shall return to park within 2 seconds.
                  </span>
                </div>
                {[
                  [210, 150],
                  [240, 120],
                  [180, 200],
                ].map(([w1, w2], i) => (
                  <div key={i} className="sf-req">
                    <Bar w={44} h={6} tone={3} />
                    <span className="sf-lines">
                      <Bar w={w1} h={6} tone={2} />
                      <Bar w={w2} h={6} tone={2} />
                    </span>
                  </div>
                ))}
              </div>
            </Window>

            <div className="sf-spec" data-show={s.spec || undefined}>
              <div className="sf-spec-head">
                <Text className="sf-title">State machine</Text>
                <Text className="sf-muted">REQ-13</Text>
              </div>
              <div className="sf-diagram">
                {STATES.map((name, i) => (
                  <span key={name} className="sf-state" data-target={`st-${i}`} data-final={i === 2 || undefined}>
                    {name}
                  </span>
                ))}
              </div>
              <div className="sf-checks">
                {PROPERTIES.map((p, i) => (
                  <div key={p} className="sf-check">
                    <Check on={s.checks > i} pending={s.edges && s.checks === i && s.phase === 'running'} size={14} />
                    <Text className="sf-check-text">{p}</Text>
                  </div>
                ))}
              </div>
            </div>

            {EDGES.map((name, i) => {
              const a: Rect = rect(`st-${i}`);
              const b: Rect = rect(`st-${i + 1}`);
              const from = { x: a.x + a.width, y: a.y + a.height / 2 };
              const to = { x: b.x, y: b.y + b.height / 2 };
              return (
                <span key={name}>
                  <Connector from={from} to={to} route="straight" arrow show={s.edges} />
                  {/* Compact drops the labels: the checks below already name the deadline */}
                  <span className="sf-edge" data-show={s.edges || undefined} style={{ left: (from.x + to.x) / 2, top: from.y - 19 }}>
                    {name}
                  </span>
                </span>
              );
            })}
            <span data-target="rest" style={{ position: 'absolute', left: REST[layout].x, top: REST[layout].y }} />
          </>
        );
      }}
    </Stage>
  );
}
