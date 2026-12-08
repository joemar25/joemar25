import Image from "next/image";
import type { CSSProperties } from "react";
import { technologyIcons } from "@/lib/technology-icons";

export function ConnectedSystems({ skills }: { skills: readonly string[] }) {
  const groups = Array.from(
    { length: Math.ceil(skills.length / 3) },
    (_, index) => skills.slice(index * 3, index * 3 + 3),
  );
  return (
    <div
      className="hero-visual"
      role="img"
      aria-label={`Connected technology stacks: ${skills.join(", ")}`}
    >
      <div className="visual-top">
        <span>ENGINEERING / TECHNOLOGY STACKS</span>
      </div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div
        className="systems-slides"
        aria-hidden="true"
        style={
          {
            "--group-count": groups.length,
            "--cycle-duration": `${groups.length * 6}s`,
          } as CSSProperties
        }
      >
        {groups.map((group, index) => (
          <div className="systems-slide" key={index}>
            <span className="visual-counter">
              {String(index * 3 + 1).padStart(2, "0")} —{" "}
              {String(Math.min(index * 3 + 3, skills.length)).padStart(2, "0")}
            </span>
            {group.map((skill, position) => (
              <div
                className={`system-node ${["node-web", "node-cloud", "node-mobile"][position]}`}
                key={skill}
              >
                <Image
                  src={`/icons/${technologyIcons[skill]}.svg`}
                  alt=""
                  width={36}
                  height={36}
                  loading="eager"
                />
                <small>{skill}</small>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="visual-bottom">
        <span className="status-dot" />
        Built to work together.
      </div>
    </div>
  );
}
