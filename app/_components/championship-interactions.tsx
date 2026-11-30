"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { Icon } from "@/lib/ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ChampionshipMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.85 },
        });
        intro
          .from(".headline-line", { yPercent: 110, stagger: 0.12 })
          .from(
            ".crest-slice",
            { x: (i: number) => (i % 2 ? 90 : -90), opacity: 0, stagger: 0.09 },
            0.15,
          )
          .from(
            ".champ-intro, .champ-actions",
            { y: 12, opacity: 0, stagger: 0.1 },
            0.45,
          );
        gsap.fromTo(
          ".kit-reveal-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left",
            duration: 0.9,
            scrollTrigger: {
              trigger: ".kit-studio",
              start: "top 85%",
              once: true,
            },
          },
        );
        gsap.from(".draft-demo .draft-rule", {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.8,
          scrollTrigger: {
            trigger: ".draft-demo",
            start: "top 80%",
            once: true,
          },
        });
        gsap.to(".emblem-outline", {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: ".champ-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage =
            root.current?.querySelector<HTMLElement>(".champ-emblem");
          const frame =
            root.current?.querySelector<HTMLElement>(".emblem-frame");
          if (!stage || !frame) return;
          let bounds = stage.getBoundingClientRect();
          const rotateX = gsap.quickTo(frame, "rotationX", {
            duration: 0.6,
            ease: "power3.out",
          });
          const rotateY = gsap.quickTo(frame, "rotationY", {
            duration: 0.6,
            ease: "power3.out",
          });
          const enter = () => {
            bounds = stage.getBoundingClientRect();
          };
          const move = (e: PointerEvent) => {
            rotateX(((e.clientY - bounds.top) / bounds.height - 0.5) * -12);
            rotateY(((e.clientX - bounds.left) / bounds.width - 0.5) * 12);
          };
          const leave = () => {
            rotateX(0);
            rotateY(0);
          };
          stage.addEventListener("pointerenter", enter);
          stage.addEventListener("pointermove", move);
          stage.addEventListener("pointerleave", leave);
          return () => {
            stage.removeEventListener("pointerenter", enter);
            stage.removeEventListener("pointermove", move);
            stage.removeEventListener("pointerleave", leave);
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );
  return <div ref={root}>{children}</div>;
}

export function ChampionshipCrest() {
  return (
    <div className="champ-emblem" aria-hidden="true">
      <span className="emblem-outline" />
      <div className="emblem-frame">
        {[0, 1, 2].map((i) => (
          <img
            key={i}
            className={`crest-slice slice-${i}`}
            src="/brand/symbol-dark.svg"
            alt=""
            width={400}
            height={400}
          />
        ))}
      </div>
      <div className="emblem-footer">
        <span>MPCS.GG</span>
        <span>TEAM PvP / 4v4</span>
      </div>
    </div>
  );
}

type Kit = { title: string; summary: string; style: string; code: string };
export function KitStudio({ kits }: { kits: Kit[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".kit-detail-copy",
          { y: 18, opacity: 0.3 },
          { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
        );
        gsap.fromTo(
          ".kit-sigil",
          { rotation: -12, scale: 0.9 },
          { rotation: 0, scale: 1, duration: 0.6, ease: "power3.out" },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );
  const change = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = i;
    if (event.key === "ArrowRight") next = (i + 1) % kits.length;
    else if (event.key === "ArrowLeft")
      next = (i + kits.length - 1) % kits.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = kits.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    root.current?.querySelector<HTMLButtonElement>(`#kit-tab-${next}`)?.focus();
  };
  const kit = kits[active];
  return (
    <section className="kit-studio" ref={root} aria-labelledby="kit-title">
      <div className="wrap">
        <div className="kit-studio-heading">
          <h2 id="kit-title">Find your edge.</h2>
          <p>
            Seven kits. Different demands.
            <br />
            Select a kit to explore the pool.
          </p>
        </div>
        <div className="kit-reveal-line" />
        <div className="kit-tabs" role="tablist" aria-label="Competitive kits">
          {kits.map((k, i) => (
            <button
              key={k.code}
              type="button"
              role="tab"
              id={`kit-tab-${i}`}
              aria-selected={i === active}
              aria-controls="kit-panel"
              tabIndex={i === active ? 0 : -1}
              onKeyDown={(e) => change(e, i)}
              onClick={() => setActive(i)}
            >
              {k.title}
              <Icon name="arrow" size={16} />
            </button>
          ))}
        </div>
        <div
          className="kit-detail"
          role="tabpanel"
          tabIndex={0}
          id="kit-panel"
          aria-labelledby={`kit-tab-${active}`}
        >
          <div className="kit-sigil" aria-hidden="true">
            <span>{kit.code}</span>
            <svg viewBox="0 0 200 200">
              <path d="M100 12 178 57V143L100 188 22 143V57Z" />
              <path d="M100 38 155 70V130L100 162 45 130V70Z" />
              <path d="M22 57 45 70M178 57 155 70M100 162V188" />
            </svg>
          </div>
          <div className="kit-detail-copy">
            <span className="kit-discipline">{kit.style}</span>
            <h3>{kit.title}</h3>
            <p>{kit.summary}</p>
            <Link href="/format" className="text-action">
              Read the competition format <span aria-hidden="true">→</span>
            </Link>
          </div>
          <span className="kit-counter">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(kits.length).padStart(2, "0")}
          </span>
        </div>
        <noscript>
          <p>
            Interactive kit selection requires JavaScript.{" "}
            <Link href="/format">
              Read all seven kits and their descriptions.
            </Link>
          </p>
        </noscript>
      </div>
    </section>
  );
}

const STEPS = [
  { team: "A", action: "Ban" },
  { team: "B", action: "Ban" },
  { team: "A", action: "Pick" },
  { team: "B", action: "Pick" },
  { team: "A", action: "Pick" },
  { team: "B", action: "Pick" },
  { team: "A", action: "Pick" },
];
export function DraftDemo({ kits }: { kits: string[] }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const root = useRef<HTMLElement>(null);
  const complete = chosen.length === STEPS.length;
  const step = STEPS[chosen.length];
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".draft-status",
          { y: 8, opacity: 0.4 },
          { y: 0, opacity: 1, duration: 0.3 },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [chosen.length], revertOnUpdate: true },
  );
  return (
    <section
      ref={root}
      className="draft-demo wrap"
      aria-labelledby="draft-title"
    >
      <div className="draft-explainer">
        <h2 id="draft-title">
          The series starts
          <br />
          before the fight.
        </h2>
        <p>
          Two bans. Five picks. Try the draft from both sides and build a series
          from the seven-kit pool.
        </p>
        <p className="draft-disclaimer">
          Practice demo · current draft rulebook
        </p>
        <Link href="/rules" className="text-action">
          Read the pick / ban rules <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="draft-console">
        <div className="draft-rule" aria-hidden="true" />
        <div
          className="draft-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {complete ? (
            <>
              Draft complete<span>Games 1–5 are set.</span>
            </>
          ) : (
            <>
              Team {step.team} — {step.action.toLowerCase()} a kit
              <span>Step {chosen.length + 1} of 7</span>
            </>
          )}
        </div>
        <div className="draft-options">
          {kits.map((kit) => {
            const i = chosen.indexOf(kit);
            return (
              <button
                type="button"
                key={kit}
                disabled={complete || i >= 0}
                className={i >= 0 ? (i < 2 ? "is-banned" : "is-picked") : ""}
                onClick={() =>
                  setChosen((prev) =>
                    prev.length < 7 && !prev.includes(kit)
                      ? [...prev, kit]
                      : prev,
                  )
                }
              >
                <span>{kit}</span>
                <small>
                  {i < 0
                    ? "Select"
                    : i < 2
                      ? `Banned · ${STEPS[i].team}`
                      : `Game ${i - 1} · ${STEPS[i].team}`}
                </small>
              </button>
            );
          })}
        </div>
        <ol className="draft-history" aria-label="Draft selections">
          {chosen.map((kit, i) => (
            <li key={kit}>
              <span>Team {STEPS[i].team}</span>
              <strong>
                {STEPS[i].action} · {kit}
              </strong>
            </li>
          ))}
        </ol>
        {complete && (
          <p className="draft-result">
            If needed, game 6 uses the leading team’s banned kit; game 7 uses
            the remaining banned kit.
          </p>
        )}
        <button
          type="button"
          className="draft-reset"
          onClick={() => setChosen([])}
          disabled={!chosen.length}
        >
          Reset draft <span aria-hidden="true">↺</span>
        </button>
        <noscript>
          <p>
            Enable JavaScript to try the draft, or read the pick / ban rules.
          </p>
        </noscript>
      </div>
    </section>
  );
}
