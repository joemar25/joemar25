"use client";

import { useEffect, useState } from "react";

/** Steps through a fixed number of frames. Starts only when asked to. */
export function usePlayer(length: number, delay: number, first = 0) {
  const last = length - 1;
  const [frame, setFrame] = useState(first);
  const [playing, setPlaying] = useState(false);
  const running = playing && frame < last;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setFrame((current) => Math.min(current + 1, last)),
      delay,
    );
    return () => clearInterval(timer);
  }, [running, last, delay]);

  return {
    frame: Math.min(frame, last),
    last,
    running,
    toggle: () => {
      if (!running && frame >= last) setFrame(0);
      setPlaying(!running);
    },
    seek: (next: number) => {
      setPlaying(false);
      setFrame(next);
    },
    restart: () => {
      setPlaying(false);
      setFrame(0);
    },
  };
}

export function LabPlayer({
  player,
  label,
  value,
}: {
  player: ReturnType<typeof usePlayer>;
  label: string;
  /** What the current step means, shown and read out with the slider. */
  value: string;
}) {
  return (
    <div className="lab-player">
      <button type="button" className="lab-button" onClick={player.toggle}>
        {player.running ? "Pause" : "Play"}
      </button>
      <label>
        <span>{label}</span>
        <input
          type="range"
          min={0}
          max={player.last}
          value={player.frame}
          aria-valuetext={value}
          onChange={(event) => player.seek(Number(event.target.value))}
        />
      </label>
      <output>{value}</output>
    </div>
  );
}

export function LabChoice<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="lab-choice" role="group" aria-label={legend}>
      {options.map(([id, name]) => (
        <button
          key={id}
          type="button"
          className="lab-button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

/** Horizontal bars for one measure, with every value written beside its bar. */
export function LabBars({
  title,
  rows,
  best,
}: {
  title: string;
  rows: { name: string; value: number; text: string }[];
  best?: string;
}) {
  const top = Math.max(...rows.map((row) => row.value), Number.EPSILON);
  return (
    <div className="lab-bars">
      <h3>{title}</h3>
      <dl>
        {rows.map((row) => (
          <div key={row.name}>
            <dt>{row.name}</dt>
            <dd>
              <span className="lab-bar" aria-hidden="true">
                <i
                  data-best={row.name === best || undefined}
                  style={{ width: `${(row.value / top) * 100}%` }}
                />
              </span>
              <b>{row.text}</b>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
