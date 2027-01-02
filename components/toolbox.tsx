import Image from "next/image";
import { toolbox } from "@/lib/toolbox.mjs";

export function Toolbox({ compact = false }: { compact?: boolean }) {
  return (
    <section className="toolbox" aria-label="Full technology toolbox">
      {!compact && (
        <>
          <h2>Tools across the stack</h2>
          <p>
            The full set of tools I have worked with. Each project page lists
            what that project uses.
          </p>
        </>
      )}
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
