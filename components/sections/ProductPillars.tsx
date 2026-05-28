"use client";

import { useState } from "react";

type Pillar = "events" | "content" | "conversations";

const pillars: Record<
  Pillar,
  {
    label: string;
    emoji: string;
    headline: string;
    features: string[];
    quote: string;
    author: string;
    authorTitle: string;
    visual: string;
  }
> = {
  events: {
    label: "Events",
    emoji: "🎤",
    headline: "Host multilingual events with ease",
    features: [
      "Display real-time captions and translations in 100+ languages",
      "Stream audio interpretation to any device — no hardware needed",
      "Use autopilot or supervise AI and swiftly correct errors in real-time",
      "Poll audiences in multiple languages simultaneously",
      "Works for in-person, online, and hybrid events of all sizes",
    ],
    quote:
      "I can't think of a better partner than spf.io for a global event requiring caption and translation in multiple languages at the right cost.",
    author: "Vikas Pota",
    authorTitle: "Founder and CEO of T4 Education",
    visual: "🎪",
  },
  content: {
    label: "Content",
    emoji: "📹",
    headline: "Make your content globally accessible",
    features: [
      "Add captions and subtitles to any video in 100+ languages",
      "Translate documents and materials with one click",
      "Translate presentation slides automatically",
      "Build a searchable multilingual content library",
      "Integrate with your existing content management workflow",
    ],
    quote:
      "spf.io transformed how we deliver our online courses to a global audience. Our completion rates jumped 40% after adding multilingual captions.",
    author: "Dr. Sarah Chen",
    authorTitle: "Director of Learning at Global Academy",
    visual: "📺",
  },
  conversations: {
    label: "Conversations",
    emoji: "💬",
    headline: "Break language barriers in real-time",
    features: [
      "Enable multilingual live chat and Q&A during events",
      "Translate conversations instantly across 100+ languages",
      "AI moderates and routes questions to the right presenters",
      "Participants engage in their native language",
      "Full transcript and translation export after the event",
    ],
    quote:
      "For the first time, our Spanish-speaking members could fully participate in our community meetings. It was transformative.",
    author: "Pastor Miguel Rodriguez",
    authorTitle: "Senior Pastor, Global Community Church",
    visual: "🌐",
  },
};

const pillarKeys: Pillar[] = ["events", "content", "conversations"];

export default function ProductPillars() {
  const [active, setActive] = useState<Pillar>("events");
  const data = pillars[active];

  return (
    <section
      className="py-24 bg-white"
      aria-labelledby="product-pillars-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            id="product-pillars-heading"
            className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-4"
          >
            One platform for all your multilingual needs
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
            Select a pillar to discover how spf.io can help:
          </p>
        </div>

        {/* Tab Buttons */}
        <div
          role="tablist"
          aria-label="Product pillars"
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {pillarKeys.map((key) => (
            <button
              key={key}
              role="tab"
              id={`tab-${key}`}
              aria-selected={active === key}
              aria-controls={`panel-${key}`}
              onClick={() => setActive(key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-base transition-all duration-200 ${
                active === key
                  ? "bg-[var(--color-primary)] text-white shadow-lg shadow-teal-100"
                  : "bg-[var(--color-surface-2)] text-[var(--color-text-muted)] hover:bg-teal-50 hover:text-[var(--color-primary)]"
              }`}
            >
              <span aria-hidden="true">{pillars[key].emoji}</span>
              {pillars[key].label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="grid md:grid-cols-2 gap-12 items-center"
          key={active}
          style={{ animation: "fade-in-up 0.4s ease" }}
        >
          {/* Left: Features */}
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-teal-100 text-[var(--color-primary)] text-sm font-semibold mb-4">
              {data.label}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] mb-6 leading-tight">
              {data.headline}
            </h3>

            <ul className="space-y-4 mb-8" role="list">
              {data.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="mt-1 w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16a08b"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-[var(--color-text)] leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* Testimonial Quote */}
            <blockquote className="border-l-4 border-[var(--color-primary)] pl-4 bg-teal-50 py-4 pr-4 rounded-r-xl">
              <p className="text-[var(--color-text)] italic text-base leading-relaxed mb-3">
                &ldquo;{data.quote}&rdquo;
              </p>
              <footer>
                <strong className="text-[var(--color-text)] text-sm">
                  {data.author}
                </strong>
                <span className="text-[var(--color-text-muted)] text-sm">
                  {" "}— {data.authorTitle}
                </span>
              </footer>
            </blockquote>

            <a
              href="#"
              className="inline-flex items-center gap-2 mt-6 text-[var(--color-primary)] font-semibold hover:gap-3 transition-all duration-200"
            >
              Learn more about {data.label}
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

          {/* Right: Visual */}
          <div className="flex items-center justify-center">
            <div
              className="relative w-full max-w-sm"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-navy) 0%, #0d4a40 100%)",
                borderRadius: "1.5rem",
                padding: "2rem",
                boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
              }}
            >
              {/* Decorative top bar */}
              <div className="flex items-center gap-2 mb-4" aria-hidden="true">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400 opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-green-400 opacity-80" />
                </div>
                <span className="text-white/40 text-xs ml-2">
                  spf.io — {data.label}
                </span>
              </div>

              {/* Central icon */}
              <div
                className="text-center py-8"
                aria-label={`${data.label} feature visual`}
              >
                <span
                  className="text-8xl block mb-4"
                  role="img"
                  aria-label={data.label}
                >
                  {data.visual}
                </span>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["🇺🇸", "🇪🇸", "🇫🇷", "🇩🇪", "🇯🇵", "🇧🇷", "🇨🇳", "🇮🇳"].map(
                    (flag, i) => (
                      <span
                        key={i}
                        className="text-2xl"
                        role="img"
                        aria-hidden="true"
                      >
                        {flag}
                      </span>
                    )
                  )}
                </div>
                <p className="text-white/60 text-sm mt-4">
                  100+ languages supported
                </p>
              </div>

              {/* Bottom stat */}
              <div className="flex justify-around text-center border-t border-white/10 pt-4">
                <div>
                  <p className="text-white font-bold text-lg">99.9%</p>
                  <p className="text-white/50 text-xs">Uptime</p>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">&lt;500ms</p>
                  <p className="text-white/50 text-xs">Latency</p>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">SOC2</p>
                  <p className="text-white/50 text-xs">Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
