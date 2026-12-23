import { profile } from "@/lib/profile.mjs";

export function EngineeringFocus() {
  return (
    <ul className="engineering-focus">
      {profile.focusAreas.map((area) => (
        <li key={area.title}>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
        </li>
      ))}
    </ul>
  );
}
