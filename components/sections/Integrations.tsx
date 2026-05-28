const integrations = [
  { name: "Zoom", icon: "📹", color: "#2D8CFF", bg: "#EFF6FF" },
  { name: "YouTube", icon: "▶️", color: "#FF0000", bg: "#FEF2F2" },
  { name: "StreamYard", icon: "🎙️", color: "#7C3AED", bg: "#F5F3FF" },
  { name: "Microsoft Teams", icon: "💼", color: "#6264A7", bg: "#F0F0FF" },
  { name: "Webex", icon: "🔗", color: "#00B2CC", bg: "#ECFEFF" },
  { name: "OBS Studio", icon: "🎬", color: "#374151", bg: "#F9FAFB" },
  { name: "Vimeo", icon: "🎥", color: "#1AB7EA", bg: "#EFF9FF" },
  { name: "LinkedIn Live", icon: "💼", color: "#0A66C2", bg: "#EFF6FF" },
  { name: "Restream", icon: "📡", color: "#E63946", bg: "#FFF1F2" },
  { name: "Google Meet", icon: "📞", color: "#34A853", bg: "#F0FDF4" },
  { name: "Facebook Live", icon: "📘", color: "#1877F2", bg: "#EFF6FF" },
  { name: "Twitch", icon: "🟣", color: "#9146FF", bg: "#F5F3FF" },
];

export default function Integrations() {
  return (
    <section
      className="py-24 bg-[var(--color-surface-2)]"
      aria-labelledby="integrations-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-teal-100 text-[var(--color-primary)] text-sm font-semibold mb-4">
            Integrations
          </div>
          <h2
            id="integrations-heading"
            className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-4"
          >
            Works with your favorite streaming platforms
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-xl mx-auto">
            Connect spf.io with the tools you already use. No complex setup required.
          </p>
        </div>

        {/* Integration Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
          role="list"
          aria-label="Supported integrations"
        >
          {integrations.map((integration) => (
            <div
              key={integration.name}
              role="listitem"
              className="group flex items-center gap-3 bg-white rounded-xl p-4 border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform duration-200"
                style={{ background: integration.bg }}
                aria-hidden="true"
              >
                {integration.icon}
              </div>
              <span
                className="font-semibold text-sm text-[var(--color-text)] leading-tight"
                style={{ color: integration.color }}
              >
                {integration.name}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-[var(--color-text-muted)] mb-4">
            Don&apos;t see your platform?
          </p>
          <a
            href="https://www.spf.io/request-a-quote/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[var(--color-primary)] font-semibold hover:underline"
          >
            Contact us about custom integrations
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
