import Markdown from "react-markdown";
import { ResourceLink } from "@/components/resource-link";

export function ContentMarkdown({ children }: { children: string }) {
  return (
    <Markdown
      components={{
        a: ({ href, children, title }) => (
          <ResourceLink href={href} title={title}>
            {children}
          </ResourceLink>
        ),
      }}
    >
      {children}
    </Markdown>
  );
}
