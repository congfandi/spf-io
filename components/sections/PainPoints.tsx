const painPoints = [
  {
    icon: "😓",
    text: "Overwhelmed by the complexity of creating a multilingual event?",
  },
  {
    icon: "💸",
    text: "Concerned about costs blowing up as you add more and more languages?",
  },
  {
    icon: "🔍",
    text: "Frustrated by the process of finding and managing quality interpreters and translators?",
  },
  {
    icon: "😰",
    text: "Anxious about burning out staff and volunteers?",
  },
  {
    icon: "🤔",
    text: "Worried few people will actually use your translations?",
  },
  {
    icon: "📈",
    text: "Looking for a solution that scales as your audience grows?",
  },
];

export default function PainPoints() {
  return (
    <section
      className="py-24 bg-[var(--color-surface-2)]"
      aria-labelledby="pain-points-heading"
    >
      <div className="section-container">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            id="pain-points-heading"
            className="text-3xl md:text-4xl font-bold text-[var(--color-text)] max-w-2xl mx-auto leading-tight"
          >
            Delighting your multilingual audience{" "}
            <span className="text-[var(--color-primary)]">
              doesn&apos;t have to be stressful.
            </span>
          </h2>
          <p className="mt-4 text-[var(--color-text-muted)] text-lg max-w-xl mx-auto">
            We understand the challenges. spf.io is built to solve every one of them.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
        >
          {painPoints.map((point, i) => (
            <div
              key={i}
              role="listitem"
              className="group bg-white rounded-2xl p-6 border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span
                  className="text-3xl shrink-0 group-hover:scale-110 transition-transform duration-200"
                  aria-hidden="true"
                >
                  {point.icon}
                </span>
                <p className="text-[var(--color-text)] text-base leading-relaxed">
                  {point.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Solution teaser */}
        <div className="mt-12 text-center">
          <p className="text-[var(--color-text-muted)] text-lg">
            spf.io (<em>spiffy-oh</em>) makes it easy to translate events, content, and
            conversations.{" "}
            <strong className="text-[var(--color-text)]">
              Our AI translation platform streamlines your localization efforts
            </strong>{" "}
            and{" "}
            <strong className="text-[var(--color-text)]">
              elevates the end-to-end experience
            </strong>{" "}
            for your multilingual audience.
          </p>
        </div>
      </div>
    </section>
  );
}
