export function PageIntro({
  label,
  title,
  children,
}: {
  label?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="page-intro">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      <div className="intro-copy">{children}</div>
    </header>
  );
}
