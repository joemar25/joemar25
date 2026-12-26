"use client";

import { LabBars, LabPlayer, usePlayer } from "@/components/lab-player";
import { sampleJobs, sampleQuantum, schedule } from "@/lib/algorithm-lab.mjs";

const policies = [
  ["fcfs", "First come, first served", "Runs jobs in the order they arrive."],
  ["sjf", "Shortest job first", "Runs the quickest job next."],
  ["priority", "Priority", "Runs the most important job next."],
  [
    "rr",
    "Round Robin",
    `Gives each job ${sampleQuantum} ms, then moves to the next.`,
  ],
] as const;
const plans = policies.map(([id, name, rule]) => ({
  id,
  name,
  rule,
  ...schedule(id, sampleJobs),
}));
const total = sampleJobs.reduce((sum, job) => sum + job.burst, 0);
const ticks = [0, 5, 10, 15, 20];
const best = plans.reduce((a, b) => (b.averageWait < a.averageWait ? b : a));

export function CpuLab() {
  // Open on the finished charts rather than empty tracks.
  const player = usePlayer(total + 1, 260, total);
  const until = player.frame;
  return (
    <>
      <p className="lab-lead">
        Four jobs arrive together and share one processor. Press play to see who
        runs, and who is left waiting.
      </p>
      <ul className="lab-legend" aria-label="Jobs">
        {sampleJobs.map((job) => (
          <li key={job.id}>
            <i data-job={job.id} aria-hidden="true" />
            <span>
              <b>Job {job.id}</b> needs {job.burst} ms, priority {job.priority}
            </span>
          </li>
        ))}
      </ul>
      <LabPlayer
        player={player}
        label="Time"
        value={until === total ? `${total} ms, all done` : `${until} ms`}
      />
      <div className="gantt">
        {plans.map((plan) => (
          <div key={plan.id} className="gantt-row">
            <h3>{plan.name}</h3>
            <p>{plan.rule}</p>
            <div
              className="gantt-track"
              role="img"
              aria-label={`${plan.name}: ${plan.segments
                .map(
                  ({ id, start, end }) => `job ${id} from ${start} to ${end}`,
                )
                .join(", ")} milliseconds.`}
            >
              {plan.segments.map(({ id, start, end }) => {
                const shown = Math.min(end, until) - start;
                if (shown <= 0) return null;
                return (
                  <span
                    key={start}
                    data-job={id}
                    title={`Job ${id}: ${start}–${end} ms`}
                    style={{
                      left: `${(start / total) * 100}%`,
                      width: `${(shown / total) * 100}%`,
                    }}
                  >
                    {id}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
        <div className="gantt-axis" aria-hidden="true">
          {ticks.map((tick) => (
            <span key={tick} style={{ left: `${(tick / total) * 100}%` }}>
              {tick}
            </span>
          ))}
          <b>ms</b>
        </div>
      </div>
      <LabBars
        title="Average wait per job"
        best={best.name}
        rows={plans.map((plan) => ({
          name: plan.name,
          value: plan.averageWait,
          text: `${plan.averageWait} ms`,
        }))}
      />
      <p className="lab-result">
        <b>{best.name} wins here:</b> short jobs no longer queue behind long
        ones. Round Robin waits longest on average, but every job gets started
        within {sampleQuantum * (sampleJobs.length - 1)} ms.
      </p>
    </>
  );
}
