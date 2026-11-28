interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/** Rótulo de sección: texto chico en mayúsculas, sin numeración. */
export function SectionLabel({ children, className = "", tone = "light" }: SectionLabelProps) {
  return <p className={`type-eyebrow ${tone === "dark" ? "text-fog" : "text-muted"} ${className}`}>{children}</p>;
}
