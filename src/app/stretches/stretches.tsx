"use client";
import { useState, useSyncExternalStore } from "react";
import { ROUTINES, WARM_UP } from "@/lib/stretches";

const STORAGE_KEY = "stretch-level";

const neverChanges = () => () => {};

type Level = { tab: "warm-up" | "cooldown"; phase: number; day: string };

function Toggle<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (value: T) => void }) {
  return (
    <fieldset className="toggle" aria-label={label}>
      {options.map(([optionValue, text]) => (
        <button key={optionValue} type="button" aria-pressed={value === optionValue} onClick={() => onChange(optionValue)}>
          {text}
        </button>
      ))}
    </fieldset>
  );
}

function Slider<T>({ label, options, value, onChange }: { label: string; options: [[T, string], [T, string]]; value: T; onChange: (value: T) => void }) {
  const [[left, leftText], [right, rightText]] = options;
  const isRight = value === right;
  return (
    <div className="slider">
      {/* Label taps are a pointer shortcut; keyboard and screen readers use the button. */}
      <span aria-hidden="true" data-on={!isRight} onClick={() => onChange(left)}>{leftText}</span>
      <button type="button" aria-label={`${label}: ${isRight ? rightText : leftText}`} data-right={isRight} onClick={() => onChange(isRight ? left : right)} />
      <span aria-hidden="true" data-on={isRight} onClick={() => onChange(right)}>{rightText}</span>
    </div>
  );
}

export function Stretches() {
  const saved: Level | null = JSON.parse(useSyncExternalStore(neverChanges, () => localStorage.getItem(STORAGE_KEY), () => null) ?? "null");
  const [chosen, setChosen] = useState<Level | null>(null);
  const known = ROUTINES.some((r) => r.phase === saved?.phase && r.day === saved?.day);
  const level: Level = chosen ?? { tab: "cooldown", phase: 1, day: "easy", ...(known && saved) };

  function choose(change: Partial<Level>) {
    const next = { ...level, ...change };
    setChosen(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  const warmUp = level.tab === "warm-up";
  const routine = warmUp ? WARM_UP : ROUTINES.find((r) => r.phase === level.phase && r.day === level.day)!;

  return (
    <div className="stack">
      <Toggle label="Routine" options={[["warm-up", "Warm up"], ["cooldown", "Cooldown"]]} value={level.tab} onChange={(tab) => choose({ tab })} />
      {!warmUp && <Slider label="Phase" options={[[1, "Phase 1"], [2, "Phase 2"]]} value={level.phase} onChange={(phase) => choose({ phase })} />}
      {!warmUp && <Slider label="Day" options={[["easy", "Easy day"], ["hard", "Hard day"]]} value={level.day} onChange={(day) => choose({ day })} />}
      {routine.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.video && (
            <iframe className="video" src={`https://www.youtube-nocookie.com/embed/${section.video}`} title={`${section.title} video`} loading="lazy" allowFullScreen />
          )}
          {section.exercises.map((exercise, i) => (
            <article key={i} className="exercise">
              {/* shortcut: placeholder frame until /public/stretches/<slug>.svg drawings exist (required for launch). */}
              {exercise.alt && <div className="figure">Drawing coming: {exercise.alt}</div>}
              <h3>{exercise.name}</h3>
              <div className="reps">× {exercise.reps}</div>
              <p>{exercise.cue}</p>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
