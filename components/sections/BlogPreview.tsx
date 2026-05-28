const articles = [
  {
    id: 1,
    category: "Events",
    categoryColor: "#16a08b",
    categoryBg: "#f0fdf4",
    date: "May 15, 2026",
    title: "5 Ways AI Translation is Revolutionizing Global Corporate Events",
    excerpt:
      "As companies expand globally, the demand for multilingual event solutions has never been higher. Discover how AI is making enterprise events accessible to every attendee.",
    readTime: "5 min read",
    emoji: "🎤",
  },
  {
    id: 2,
    category: "Accessibility",
    categoryColor: "#0ea5e9",
    categoryBg: "#f0f9ff",
    date: "May 8, 2026",
    title: "Why Accessibility Is the New Competitive Advantage in Live Events",
    excerpt:
      "Organizations that prioritize multilingual accessibility see 40% higher audience engagement and retention. Here's why accessibility is no longer optional.",
    readTime: "4 min read",
    emoji: "♿",
  },
  {
    id: 3,
    category: "Product",
    categoryColor: "#8b5cf6",
    categoryBg: "#faf5ff",
    date: "April 30, 2026",
    title: "Introducing Document Translation Portal: Translate Any File in Seconds",
    excerpt:
      "Our new Document Translation Portal lets you upload any file — PDFs, Word docs, PowerPoints — and get a translated version in 100+ languages within seconds.",
    readTime: "3 min read",
    emoji: "📄",
  },
];

export default function BlogPreview() {
  return (
    <section
      className="py-24 bg-white"
      aria-labelledby="blog-preview-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-teal-100 text-[var(--color-primary)] text-sm font-semibold mb-3">
              Blog
            </div>
            <h2
              id="blog-preview-heading"
              className="text-3xl md:text-4xl font-bold text-[var(--color-text)]"
            >
              Latest from spf.io
            </h2>
          </div>
          <a
            href="#"
            className="text-[var(--color-primary)] font-semibold hover:underline flex items-center gap-1.5 shrink-0"
          >
            View all articles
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

        {/* Articles Grid */}
        <div
          className="grid md:grid-cols-3 gap-6"
          role="list"
          aria-label="Latest blog articles"
        >
          {articles.map((article) => (
            <article
              key={article.id}
              role="listitem"
              className="group bg-[var(--color-surface-2)] hover:bg-white rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Thumbnail */}
              <div
                className="h-40 flex items-center justify-center text-6xl"
                style={{ background: article.categoryBg }}
                aria-hidden="true"
              >
                {article.emoji}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                    style={{
                      color: article.categoryColor,
                      background: article.categoryBg,
                    }}
                  >
                    {article.category}
                  </span>
                  <span className="text-[var(--color-text-light)] text-xs">
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-[var(--color-text)] text-base leading-snug mb-3 group-hover:text-[var(--color-primary)] transition-colors">
                  <a href="#" aria-label={`Read: ${article.title}`}>
                    {article.title}
                  </a>
                </h3>

                {/* Excerpt */}
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--color-border)]">
                  <time
                    dateTime={article.date}
                    className="text-[var(--color-text-light)] text-xs"
                  >
                    {article.date}
                  </time>
                  <a
                    href="#"
                    className="text-[var(--color-primary)] text-sm font-semibold hover:underline"
                    aria-label={`Read more about ${article.title}`}
                  >
                    Read more →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
