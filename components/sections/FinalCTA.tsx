export default function FinalCTA() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      aria-labelledby="final-cta-heading"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #0d4a40 50%, #134e4a 100%)",
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Decorative circles */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(22,160,139,0.3), transparent)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.2), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 text-center">
        {/* Language flags banner */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-8 text-3xl"
          aria-label="Supported languages"
          role="img"
        >
          {["🇺🇸", "🇪🇸", "🇫🇷", "🇩🇪", "🇯🇵", "🇧🇷", "🇨🇳", "🇮🇳", "🇰🇷", "🇷🇺", "🇸🇦", "🇮🇹"].map(
            (flag, i) => (
              <span
                key={i}
                className="hover:scale-125 transition-transform duration-200 cursor-default"
                aria-hidden="true"
              >
                {flag}
              </span>
            )
          )}
          <span className="text-teal-400 text-2xl font-bold self-center">
            +88
          </span>
        </div>

        {/* Heading */}
        <h2
          id="final-cta-heading"
          className="text-4xl md:text-5xl font-bold text-white mb-6 max-w-2xl mx-auto leading-tight"
        >
          Make your events{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #16a08b, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            accessible
          </span>{" "}
          today
        </h2>

        <p className="text-slate-400 text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Join thousands of organizations using spf.io to reach a truly global
          audience. Start with a free consultation.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://www.spf.io/request-a-quote/"
            target="_blank"
            rel="noopener noreferrer"
            id="final-cta-request-quote"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold text-lg shadow-lg shadow-teal-900/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            Request a Quote
            <svg
              width="20"
              height="20"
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
          <a
            href="#pricing-calculator"
            id="final-cta-calculator-link"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all duration-200"
          >
            Calculate Your Price
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap gap-8 justify-center mt-14">
          {[
            { icon: "🔒", label: "SOC 2 Certified" },
            { icon: "⚡", label: "99.9% Uptime SLA" },
            { icon: "🌍", label: "100+ Languages" },
            { icon: "🛡️", label: "GDPR Compliant" },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-slate-400 text-sm"
            >
              <span className="text-xl" aria-hidden="true">
                {icon}
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
