import Image from "next/image";
import { technologyIcons } from "@/lib/technology-icons";

export function SkillList({ skills }: { skills: readonly string[] }) {
  return (
    <div className="skills-viewport">
      <div className="skills-track">
        {[false, true].map((duplicate) => (
          <div
            className="skill-list"
            key={String(duplicate)}
            aria-hidden={duplicate || undefined}
            role={duplicate ? undefined : "list"}
            aria-label={duplicate ? undefined : "Technology stacks"}
          >
            {skills.map((skill) => (
              <span key={skill} role={duplicate ? undefined : "listitem"}>
                {technologyIcons[skill] && (
                  <Image
                    src={`/icons/${technologyIcons[skill]}.svg`}
                    alt=""
                    width={24}
                    height={24}
                  />
                )}
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
