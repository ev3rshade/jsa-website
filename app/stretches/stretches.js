"use client";
import { useEffect, useState } from "react";
import { ROUTINES } from "@/lib/stretches";

const STORAGE_KEY = "stretch-level";

function Toggle({ label, options, value, onChange }) {
  return (
    <div className="toggle" role="group" aria-label={label}>
      {options.map(([optionValue, text]) => (
        <button key={optionValue} type="button" aria-pressed={value === optionValue} onClick={() => onChange(optionValue)}>
          {text}
        </button>
      ))}
    </div>
  );
}

export function Stretches() {
  const [level, setLevel] = useState({ phase: 1, day: "easy" });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (ROUTINES.some((r) => r.phase === saved?.phase && r.day === saved?.day)) setLevel(saved);
  }, []);

  function choose(change) {
    const next = { ...level, ...change };
    setLevel(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  const routine = ROUTINES.find((r) => r.phase === level.phase && r.day === level.day);

  return (
    <div className="stack">
      <Toggle label="Phase" options={[[1, "Phase 1"], [2, "Phase 2"]]} value={level.phase} onChange={(phase) => choose({ phase })} />
      <Toggle label="Day" options={[["easy", "Easy day"], ["hard", "Hard day"]]} value={level.day} onChange={(day) => choose({ day })} />
      {routine.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.exercises.map((exercise, i) => (
            <article key={i} className="exercise">
              {/* shortcut: placeholder frame until /public/stretches/<slug>.svg drawings exist (required for launch). */}
              <div className="figure" role="img" aria-label={exercise.alt}>Drawing coming: {exercise.alt}</div>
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
