import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section } from "@/components/Section";

gsap.registerPlugin(ScrollTrigger);

// One made-up requirement and the spec it becomes. Each key pairs a phrase
// with the spec lines it produces; the highlight colour says which is which.
type Key = "a" | "b" | "c";
const SENTENCE: { text: string; key?: Key }[] = [
  { text: "When the " },
  { text: "ignition is switched off", key: "a" },
  { text: ", the wipers shall " },
  { text: "return to park", key: "b" },
  { text: " " },
  { text: "within 2 seconds", key: "c" },
  { text: "." },
];
const SPEC: { line: string; key?: Key | "check" }[] = [
  { line: "state Wiping" },
  { line: "  on ignition_off → Returning", key: "a" },
  { line: "state Returning", key: "b" },
  { line: "  reach Parked within 2 s", key: "c" },
  { line: "final state Parked", key: "b" },
  { line: "check  ignition_off ⇒ Parked ≤ 2 s", key: "check" },
];
const STEPS: (Key | "check")[] = ["a", "b", "c", "check"];

export default function Translate() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    // Without motion the section simply shows its finished state (the CSS default)
    mm.add(
      {
        pin: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        flow: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const q = gsap.utils.selector(el);
        gsap.set(q(".tr-mark"), { backgroundSize: "0% 42%" });
        gsap.set(q(".tr-line"), { opacity: 0, x: -10 });
        gsap.set(q(".tr-result"), { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: ctx.conditions?.pin
            ? {
                trigger: el,
                start: "center 52%",
                end: "+=1800",
                scrub: 0.6,
                pin: true,
              }
            : { trigger: el, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
        });
        tl.to(q(".tr-line:not([data-key])"), {
          opacity: 1,
          x: 0,
          duration: 0.5,
        });
        for (const key of STEPS) {
          if (key !== "check")
            tl.to(
              q(`.tr-mark[data-key="${key}"]`),
              { backgroundSize: "100% 42%", duration: 1, ease: "none" },
              "+=0.3",
            );
          tl.to(
            q(`.tr-line[data-key="${key}"]`),
            { opacity: 1, x: 0, duration: 0.6, stagger: 0.2 },
            "<0.4",
          );
        }
        tl.to(q(".tr-result"), { opacity: 1, duration: 0.5 }, "+=0.2");
        tl.to({}, { duration: 0.6 }); // a beat to read the result before the pin releases
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <Section id="method" title="What I work on">
      <div ref={root} className="tr">
        <div className="tr-copy">
          <p className="tr-sentence">
            {SENTENCE.map((part, i) =>
              part.key ? (
                <span key={i} className="tr-mark" data-key={part.key}>
                  {part.text}
                </span>
              ) : (
                part.text
              ),
            )}
          </p>
          <p className="tr-caption">
            A made-up requirement, not Volvo's. My thesis automates this
            translation with LLMs and checks the result, so an engineer's plain
            sentence becomes a spec a machine can verify.
          </p>
        </div>
        <div className="tr-spec">
          <pre aria-label="The requirement as a formal specification">
            {SPEC.map((s) => (
              <span key={s.line} className="tr-line" data-key={s.key}>
                {s.line}
                {"\n"}
              </span>
            ))}
          </pre>
          <p className="tr-result">Holds in every reachable state.</p>
        </div>
      </div>
    </Section>
  );
}
