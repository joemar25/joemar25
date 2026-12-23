const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function demoStatusLabel(status?: string, checked?: string) {
  const label =
    status === "reachable" ? "Live demo" : "Demo may be slow or offline";
  const date = checked ? new Date(checked) : undefined;
  return date && !Number.isNaN(date.getTime())
    ? `${label} · checked ${dateFormat.format(date)}`
    : label;
}
