const logos = [
  { name: "Volvo", abbr: "VOLVO" },
  { name: "Accenture", abbr: "Accenture" },
  { name: "Databricks", abbr: "Databricks" },
  { name: "T4 Education", abbr: "T4 Education" },
  { name: "Wycliffe", abbr: "Wycliffe" },
  { name: "Barna Group", abbr: "Barna Group" },
  { name: "Harvard", abbr: "Harvard" },
  { name: "Microsoft", abbr: "Microsoft" },
  { name: "UN Global", abbr: "UN Global" },
  { name: "World Vision", abbr: "World Vision" },
];

// Duplicate for seamless infinite scroll
const allLogos = [...logos, ...logos];

export default function TrustedLogos() {
  return (
    <section
      className="py-16 bg-white border-b border-[var(--color-border)]"
      aria-labelledby="trusted-logos-heading"
    >
      <div className="section-container mb-8">
        <p
          id="trusted-logos-heading"
          className="text-center text-sm font-semibold uppercase tracking-widest text-[var(--color-text-muted)]"
        >
          Trusted by leading organizations worldwide
        </p>
      </div>

      {/* Scrolling container */}
      <div
        className="overflow-hidden relative"
        aria-label="Trusted company logos"
        role="region"
      >
        {/* Fade masks */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, white, transparent)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, white, transparent)",
          }}
          aria-hidden="true"
        />

        <div
          className="animate-scroll flex gap-12 items-center"
          style={{ width: "max-content" }}
          aria-hidden="true"
        >
          {allLogos.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="flex items-center justify-center px-6 py-3 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 shrink-0"
            >
              <LogoMark name={logo.name} abbr={logo.abbr} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoMark({ name, abbr }: { name: string; abbr: string }) {
  // Brand-specific styling
  const styles: Record<string, { color: string; size: string; weight: string }> = {
    Volvo: { color: "#003057", size: "text-2xl", weight: "font-black" },
    Accenture: { color: "#a100ff", size: "text-lg", weight: "font-bold" },
    Databricks: { color: "#e34c2e", size: "text-lg", weight: "font-bold" },
    "T4 Education": { color: "#1e40af", size: "text-base", weight: "font-bold" },
    Wycliffe: { color: "#b45309", size: "text-base", weight: "font-bold" },
    "Barna Group": { color: "#374151", size: "text-base", weight: "font-bold" },
    Harvard: { color: "#a51c30", size: "text-lg", weight: "font-black" },
    Microsoft: { color: "#00a4ef", size: "text-lg", weight: "font-bold" },
    "UN Global": { color: "#009edb", size: "text-base", weight: "font-bold" },
    "World Vision": { color: "#0072b8", size: "text-base", weight: "font-bold" },
  };

  const s = styles[name] || { color: "#374151", size: "text-base", weight: "font-bold" };

  return (
    <span
      className={`${s.size} ${s.weight} tracking-tight whitespace-nowrap`}
      style={{ color: s.color }}
    >
      {abbr}
    </span>
  );
}
