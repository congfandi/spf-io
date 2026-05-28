const services = [
  {
    icon: "🎧",
    title: "On-Call Support",
    description:
      "Dedicated technicians available throughout your event to ensure everything runs smoothly. Real-time monitoring and instant issue resolution.",
    highlight: "24/7 availability",
  },
  {
    icon: "✍️",
    title: "Professional Captioners",
    description:
      "Human captioners who specialize in your industry terminology. Perfect for legal, medical, government, or highly technical events.",
    highlight: "99%+ accuracy",
  },
  {
    icon: "🔌",
    title: "Custom Integrations",
    description:
      "Need spf.io to connect with a platform we don't support yet? Our engineering team can build custom integrations for your workflow.",
    highlight: "Tailored to you",
  },
  {
    icon: "🌟",
    title: "Dedicated Success Manager",
    description:
      "A personal success manager who knows your organization inside and out. Strategic planning, onboarding, and ongoing optimization.",
    highlight: "White-glove service",
  },
];

export default function AdditionalServices() {
  return (
    <section
      className="py-24 bg-white"
      aria-labelledby="additional-services-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-teal-100 text-[var(--color-primary)] text-sm font-semibold mb-4">
            Additional Services
          </div>
          <h2
            id="additional-services-heading"
            className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-4"
          >
            Need extra support? We&apos;ve got you covered.
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-xl mx-auto">
            Beyond the platform, our team offers premium services to ensure
            every event exceeds expectations.
          </p>
        </div>

        {/* Services Grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
        >
          {services.map((service) => (
            <div
              key={service.title}
              role="listitem"
              className="group relative bg-[var(--color-surface-2)] hover:bg-white rounded-2xl p-6 border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Highlight badge */}
              <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-teal-100 text-[var(--color-primary)] text-xs font-semibold">
                {service.highlight}
              </div>

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 bg-white shadow-sm group-hover:scale-110 transition-transform duration-200"
                aria-hidden="true"
              >
                {service.icon}
              </div>
              <h3 className="font-bold text-[var(--color-text)] text-base mb-2">
                {service.title}
              </h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.spf.io/request-a-quote/"
            target="_blank"
            rel="noopener noreferrer"
            id="additional-services-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold hover:bg-[var(--color-primary)] hover:text-white transition-all duration-200"
          >
            Discuss your needs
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
