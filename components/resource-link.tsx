import type { ComponentProps } from "react";

export function ResourceLink({
  href,
  children,
  ...props
}: ComponentProps<"a">) {
  const external = /^(https?:)?\/\//i.test(href ?? "");
  return (
    <a
      {...props}
      href={href}
      target={external ? "_blank" : props.target}
      rel={external ? "noopener noreferrer" : props.rel}
    >
      {children}
      {external && (
        <span className="visually-hidden"> (opens in a new tab)</span>
      )}
    </a>
  );
}
