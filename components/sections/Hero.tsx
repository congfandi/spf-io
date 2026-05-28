export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #164e63 40%, #0d9488 100%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative circles */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10 -z-10"
        style={{ background: "radial-gradient(circle, #16a08b, transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-60 -left-40 w-[500px] h-[500px] rounded-full opacity-10 -z-10"
        style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }}
        aria-hidden="true"
      />

      <div className="section-container w-full pt-32 pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6">
              <span
                className="w-2 h-2 rounded-full bg-[var(--color-primary-light)] animate-pulse"
                aria-hidden="true"
              />
              AI-Powered Translation & Accessibility
            </div>

            <h1
              id="hero-heading"
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Make your events{" "}
              <span className="gradient-text">accessible</span> in any language
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed mb-8 max-w-lg">
              spf.io (<em>spiffy-oh</em>) is the all-in-one AI translation platform for events,
              content, and conversations. AI captions, voice translation, and document translation
              — all in one place.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#pricing-calculator"
                id="hero-calculate-price-cta"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold text-lg transition-all duration-200 shadow-lg shadow-teal-900/40 hover:shadow-xl hover:-translate-y-1"
              >
                Calculate Your Price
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
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
              <a
                href="https://www.spf.io/request-a-quote/"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-request-quote-cta"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all duration-200"
              >
                Request a Quote
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                "100+ Languages",
                "10,000+ Events",
                "Enterprise-Ready",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 text-slate-300 text-sm"
                >
                  <svg
                    className="text-[var(--color-primary-light)]"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden md:block">
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl">
              {/* Mock UI card */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-white/40 text-xs">spf.io Live Translation</span>
              </div>

              {/* Waveform visual */}
              <div className="bg-[var(--color-navy)] rounded-xl p-5 mb-4" aria-label="Live translation interface preview">
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="text-green-400 text-xs font-medium">LIVE</span>
                </div>
                {/* Simulated captions */}
                {[
                  { lang: "🇺🇸 English", text: "Welcome to our global summit..." },
                  { lang: "🇪🇸 Español", text: "Bienvenidos a nuestra cumbre global..." },
                  { lang: "🇫🇷 Français", text: "Bienvenue à notre sommet mondial..." },
                  { lang: "🇯🇵 日本語", text: "グローバルサミットへようこそ..." },
                ].map(({ lang, text }) => (
                  <div key={lang} className="flex gap-3 mb-2 last:mb-0">
                    <span className="text-xs text-slate-500 w-24 shrink-0">{lang}</span>
                    <span className="text-xs text-slate-300">{text}</span>
                  </div>
                ))}
              </div>

              {/* Language selector chips */}
              <div className="flex flex-wrap gap-2">
                {["EN", "ES", "FR", "DE", "ZH", "JA", "+96"].map((l) => (
                  <span
                    key={l}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      l === "EN"
                        ? "bg-[var(--color-primary)] text-white"
                        : "bg-white/10 text-white/70"
                    }`}
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating stat cards */}
            <div
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3"
              aria-label="100+ languages supported"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-xl" aria-hidden="true">
                🌐
              </div>
              <div>
                <p className="font-bold text-[var(--color-text)] text-lg leading-none">100+</p>
                <p className="text-xs text-[var(--color-text-muted)]">Languages</p>
              </div>
            </div>

            <div
              className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3"
              aria-label="Real-time AI captions"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-xl" aria-hidden="true">
                ⚡
              </div>
              <div>
                <p className="font-bold text-[var(--color-text)] text-sm leading-none">Real-time</p>
                <p className="text-xs text-[var(--color-text-muted)]">AI Captions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div
        className="absolute bottom-0 left-0 right-0"
        aria-hidden="true"
        style={{ lineHeight: 0 }}
      >
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,60 C360,0 1080,60 1440,20 L1440,60 Z" />
        </svg>
      </div>
    </section>
  );
}
