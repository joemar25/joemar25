import Image from "next/image";
import { toolbox } from "@/lib/toolbox.mjs";

export function Toolbox() {
  return (
    <section className="toolbox" aria-label="Full technology toolbox">
      <h2>Tools across the stack</h2>
      <p>
        The homepage highlights a selection; this is the full toolbox shared
        with my GitHub profile. Project pages show the technologies supported by
        their source review.
      </p>
      {toolbox.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <ul className="toolbox-list">
            {group.tools.map((tool) => (
              <li key={tool.name}>
                {tool.icon && (
                  <Image
                    src={`/icons/${tool.icon}.svg`}
                    alt=""
                    width={24}
                    height={24}
                  />
                )}
                {tool.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
