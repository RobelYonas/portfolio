import { Bar, Button, Prompt, Row, Stage, Text, Window } from '@/kit';
import './figures.css';

// Three stills for the smaller projects, one figure language: a tile ground,
// one window pinned top-left and bleeding off, at most one satellite.

// Piasta Net: the events page the team shipped, with the cross-browser
// Playwright run that gated every deploy straddling the sidebar.
export function EventsFigure() {
  return (
    <Stage width={520} height={340} compact={{ below: 500, width: 358, height: 300 }} className="fig ef">
      {() => (
        <>
          <Window url="piastanet.azurewebsites.net" urlShape="pill" className="ef-window">
            <div className="ef-body">
              <aside className="ef-side">
                {[60, 44, 52, 38].map((w, i) => (
                  <Bar key={i} w={w} h={6} tone={i === 0 ? 4 : 2} />
                ))}
              </aside>
              <div className="ef-main">
                <div className="ef-head">
                  <Text className="fig-title">Events</Text>
                  <Button size="small" variant="primary">
                    Create event
                  </Button>
                </div>
                <Row pad={0} className="ef-row" title={<Text className="fig-strong">LAN party</Text>} subtitle={<Text className="fig-muted">Saturday, 14:00</Text>} />
                <Row pad={0} className="ef-row" title={<Text className="fig-strong">Retro game night</Text>} subtitle={<Text className="fig-muted">Friday, 19:00</Text>} />
                <Row pad={0} className="ef-row" title={<Bar w={96} tone={3} />} subtitle={<Bar w={64} tone={2} />} />
              </div>
            </div>
          </Window>
          <Window chrome="terminal" title="zsh" className="ef-term">
            <Prompt path="~">npx playwright test</Prompt>
            <div className="ok">✓ chromium</div>
            <div className="ok">✓ firefox</div>
            <div className="ok">✓ webkit</div>
          </Window>
        </>
      )}
    </Stage>
  );
}

// US Accidents: the live Streamlit app, conditions in the sidebar and the
// predicted severity with the factors that drive it.
const DRIVERS: [string, number][] = [
  ['Visibility', 0.92],
  ['Precipitation', 0.7],
  ['Hour of day', 0.46],
];

export function SeverityFigure() {
  return (
    <Stage width={520} height={340} compact={{ below: 500, width: 358, height: 300 }} accent="#ff4b4b" className="fig vf">
      {() => (
        <>
          <Window url="us-accidents-safety-analysis.streamlit.app" urlShape="pill" className="vf-window">
            <div className="vf-body">
              <aside className="vf-side">
                <Text className="vf-label">Weather</Text>
                <span className="vf-select">
                  <Text className="fig-strong">Rain</Text>
                </span>
                <Text className="vf-label">Visibility</Text>
                <span className="vf-slider" style={{ ['--v' as string]: 0.22 }} />
                <Bar w={70} h={6} tone={3} style={{ marginTop: 6 }} />
                <span className="vf-slider" style={{ ['--v' as string]: 0.7 }} />
              </aside>
              <div className="vf-main">
                <Text className="vf-label">Predicted severity</Text>
                <div className="vf-value">High</div>
                <Text className="vf-label vf-gap">What drives it</Text>
                {DRIVERS.map(([name, v]) => (
                  <div key={name} className="vf-driver">
                    <Text className="fig-muted">{name}</Text>
                    <span className="vf-bar" style={{ width: `${v * 100}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </Window>
        </>
      )}
    </Stage>
  );
}

// Parking: one camera frame with detection boxes. Box positions are in the
// photo's own pixels (1344 × 768) so they stay on the cars at any crop.
const PHOTO = { x: 170, y: 352 }; // top-left of the crop in photo pixels
const SPOTS: { x: number; y: number; free?: boolean }[] = [
  { x: 224, y: 392 },
  { x: 254, y: 392 },
  { x: 284, y: 392 },
  { x: 314, y: 392, free: true },
  { x: 344, y: 392, free: true },
  { x: 374, y: 392 },
  { x: 404, y: 392 },
];

export function ParkingFigure() {
  return (
    <Stage width={520} height={340} compact={{ below: 500, width: 358, height: 300 }} className="fig kf">
      {() => (
        <>
          <Window title="Camera 2" className="kf-window">
            <div className="kf-frame">
              <img className="kf-photo" src="/project-parking.jpg" alt="" style={{ left: -PHOTO.x, top: -PHOTO.y }} />
              {SPOTS.map((p) => (
                <span
                  key={p.x}
                  className="kf-box"
                  data-free={p.free || undefined}
                  style={{ left: p.x - PHOTO.x, top: p.y - PHOTO.y }}
                />
              ))}
            </div>
          </Window>
          <div className="kf-card">
            <div className="kf-card-row">
              <span className="kf-dot" data-free />
              <Text className="fig-strong">Free</Text>
              <Text className="kf-n">{String(SPOTS.filter((p) => p.free).length)}</Text>
            </div>
            <div className="kf-card-row">
              <span className="kf-dot" />
              <Text className="fig-strong">Taken</Text>
              <Text className="kf-n">{String(SPOTS.filter((p) => !p.free).length)}</Text>
            </div>
          </div>
        </>
      )}
    </Stage>
  );
}
