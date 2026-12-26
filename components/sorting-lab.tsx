"use client";

import { useMemo, useState } from "react";
import {
  LabBars,
  LabChoice,
  LabPlayer,
  usePlayer,
} from "@/components/lab-player";
import { recordedSortTimes, sortFrames } from "@/lib/algorithm-lab.mjs";

const methods = [
  ["insertion", "Insertion sort", "Slides each number back into place."],
  ["merge", "Merge sort", "Splits in half, then zips the halves together."],
  ["quick", "Quick sort", "Splits around a chosen number."],
  ["heap", "Heap sort", "Keeps pulling out the largest number."],
] as const;
const orders = [
  ["shuffled", "Shuffled numbers"],
  ["sorted", "Already sorted"],
] as const;
type Order = (typeof orders)[number][0];
const size = 24;
const inputs: Record<Order, number[]> = {
  shuffled: [
    15, 4, 21, 9, 1, 18, 12, 24, 6, 20, 3, 14, 10, 23, 7, 17, 2, 11, 22, 5, 19,
    8, 16, 13,
  ],
  sorted: Array.from({ length: size }, (_, index) => index + 1),
};

/** Fixed pivots keep the server and browser drawings the same. */
function seeded() {
  let seed = 7;
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

export function SortingLab() {
  const [order, setOrder] = useState<Order>("shuffled");
  const races = useMemo(
    () =>
      methods.map(([id, name, rule]) => ({
        id,
        name,
        rule,
        frames: sortFrames(id, inputs[order], seeded()),
      })),
    [order],
  );
  const longest = Math.max(...races.map((race) => race.frames.length));
  const player = usePlayer(longest, 45);
  const times = recordedSortTimes[order];
  return (
    <>
      <p className="lab-lead">
        Four methods sort the same {size} numbers, one comparison or move at a
        time. Press play to race them.
      </p>
      <LabChoice
        legend="Starting order"
        options={orders}
        value={order}
        onChange={(next) => {
          setOrder(next);
          player.restart();
        }}
      />
      <LabPlayer
        player={player}
        label="Step"
        value={`${player.frame} of ${player.last}`}
      />
      <div className="sort-race">
        {races.map((race) => {
          const steps = race.frames.length - 1;
          const done = player.frame >= steps;
          const { values, active } = race.frames[Math.min(player.frame, steps)];
          return (
            <div key={race.id} data-done={done || undefined}>
              <h3>{race.name}</h3>
              <p>{race.rule}</p>
              <div className="sort-bars" aria-hidden="true">
                {values.map((value, index) => (
                  <i
                    key={index}
                    data-active={active.includes(index) || undefined}
                    style={{ height: `${(value / size) * 100}%` }}
                  />
                ))}
              </div>
              <p className="sort-steps">
                {done ? `✓ Sorted in ${steps} steps` : "Sorting…"}
              </p>
            </div>
          );
        })}
      </div>
      <LabBars
        title="Our recorded time for 100,000 numbers"
        best={order === "shuffled" ? "Quick sort" : "Insertion sort"}
        rows={methods.map(([id, name]) => ({
          name,
          value: times[id],
          text: times[id] === 0 ? "too fast to measure" : `${times[id]} s`,
        }))}
      />
      <p className="lab-result">
        {order === "shuffled" ? (
          <>
            <b>Method matters more as data grows:</b> insertion sort took about
            3.6 seconds, while the other three finished in under 0.02.
          </>
        ) : (
          <>
            <b>The slowest method can also be the fastest:</b> on numbers
            already in order, insertion sort has almost nothing to do.
          </>
        )}{" "}
        Average processor times recorded by our team in 2022.
      </p>
    </>
  );
}
