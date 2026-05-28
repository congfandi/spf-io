"use client";

import { useState, useEffect } from "react";

interface RecurrenceOption {
  id: string;
  label: string;
  description: string;
  multiplier: number;
}

interface PricingData {
  currency: string;
  currency_symbol: string;
  base_rate_per_hour_per_language: number;
  recurrence_options: RecurrenceOption[];
  input_limits: {
    min_hours: number;
    max_hours: number;
    min_languages: number;
    max_languages: number;
  };
  disclaimer: string;
  cta_label: string;
  cta_url: string;
}

function formatCurrency(amount: number, symbol: string): string {
  return `${symbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function PricingCalculator() {
  const [pricing, setPricing] = useState<PricingData | null>(null);
  const [hours, setHours] = useState(2);
  const [languages, setLanguages] = useState(3);
  const [recurrenceId, setRecurrenceId] = useState("one-time");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/data/pricing.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load pricing data");
        return res.json() as Promise<PricingData>;
      })
      .then((data) => {
        setPricing(data);
        setRecurrenceId(data.recurrence_options[0].id);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load pricing. Please try again later.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section
        id="pricing-calculator"
        className="py-24 bg-[var(--color-navy)]"
        aria-label="Loading pricing calculator"
      >
        <div className="section-container text-center text-white">
          <div className="animate-pulse text-xl">Loading pricing...</div>
        </div>
      </section>
    );
  }

  if (error || !pricing) {
    return (
      <section
        id="pricing-calculator"
        className="py-24 bg-[var(--color-navy)]"
        aria-label="Pricing calculator error"
      >
        <div className="section-container text-center text-red-300">
          {error}
        </div>
      </section>
    );
  }

  const selectedRecurrence = pricing.recurrence_options.find(
    (r) => r.id === recurrenceId
  )!;

  const totalPrice =
    pricing.base_rate_per_hour_per_language *
    hours *
    languages *
    selectedRecurrence.multiplier;

  const recurrenceLabel =
    recurrenceId === "one-time"
      ? ""
      : recurrenceId === "monthly"
      ? " / month"
      : " / year";

  return (
    <section
      id="pricing-calculator"
      className="py-24 relative overflow-hidden"
      aria-labelledby="calculator-heading"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #134e4a 50%, #0f2027 100%)",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-900/60 border border-teal-500/30 text-teal-300 text-sm font-semibold mb-5">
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
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            Pricing Calculator
          </div>
          <h2
            id="calculator-heading"
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Estimate your event cost
          </h2>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            Adjust the inputs below to get an instant estimate. No commitments
            required.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Input Panel */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h3 className="text-white font-semibold text-lg mb-6">
              Configure your event
            </h3>

            {/* Hours Input */}
            <div className="mb-6">
              <label
                htmlFor="event-hours"
                className="block text-sm font-semibold text-slate-300 mb-2"
              >
                Event Duration (hours)
              </label>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Decrease hours"
                  id="hours-decrease"
                  onClick={() =>
                    setHours((h) =>
                      Math.max(pricing.input_limits.min_hours, h - 1)
                    )
                  }
                  disabled={hours <= pricing.input_limits.min_hours}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xl flex items-center justify-center transition-colors"
                >
                  −
                </button>
                <input
                  id="event-hours"
                  type="number"
                  min={pricing.input_limits.min_hours}
                  max={pricing.input_limits.max_hours}
                  value={hours}
                  onChange={(e) => {
                    const v = parseInt(e.target.value);
                    if (!isNaN(v))
                      setHours(
                        Math.min(
                          pricing.input_limits.max_hours,
                          Math.max(pricing.input_limits.min_hours, v)
                        )
                      );
                  }}
                  aria-describedby="hours-limits"
                  className="w-20 text-center text-2xl font-bold text-white bg-white/10 border border-white/20 rounded-xl py-2 px-3 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
                <button
                  aria-label="Increase hours"
                  id="hours-increase"
                  onClick={() =>
                    setHours((h) =>
                      Math.min(pricing.input_limits.max_hours, h + 1)
                    )
                  }
                  disabled={hours >= pricing.input_limits.max_hours}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xl flex items-center justify-center transition-colors"
                >
                  +
                </button>
                <span id="hours-limits" className="text-slate-500 text-sm sr-only">
                  Between {pricing.input_limits.min_hours} and{" "}
                  {pricing.input_limits.max_hours} hours
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-1.5">
                Max: {pricing.input_limits.max_hours} hours
              </p>
            </div>

            {/* Languages Input */}
            <div className="mb-6">
              <label
                htmlFor="num-languages"
                className="block text-sm font-semibold text-slate-300 mb-2"
              >
                Number of Languages
              </label>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Decrease languages"
                  id="languages-decrease"
                  onClick={() =>
                    setLanguages((l) =>
                      Math.max(pricing.input_limits.min_languages, l - 1)
                    )
                  }
                  disabled={languages <= pricing.input_limits.min_languages}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xl flex items-center justify-center transition-colors"
                >
                  −
                </button>
                <input
                  id="num-languages"
                  type="number"
                  min={pricing.input_limits.min_languages}
                  max={pricing.input_limits.max_languages}
                  value={languages}
                  onChange={(e) => {
                    const v = parseInt(e.target.value);
                    if (!isNaN(v))
                      setLanguages(
                        Math.min(
                          pricing.input_limits.max_languages,
                          Math.max(pricing.input_limits.min_languages, v)
                        )
                      );
                  }}
                  aria-describedby="languages-limits"
                  className="w-20 text-center text-2xl font-bold text-white bg-white/10 border border-white/20 rounded-xl py-2 px-3 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
                <button
                  aria-label="Increase languages"
                  id="languages-increase"
                  onClick={() =>
                    setLanguages((l) =>
                      Math.min(pricing.input_limits.max_languages, l + 1)
                    )
                  }
                  disabled={languages >= pricing.input_limits.max_languages}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xl flex items-center justify-center transition-colors"
                >
                  +
                </button>
                <span id="languages-limits" className="sr-only">
                  Between {pricing.input_limits.min_languages} and{" "}
                  {pricing.input_limits.max_languages} languages
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-1.5">
                Up to {pricing.input_limits.max_languages} languages supported
              </p>
            </div>

            {/* Recurrence */}
            <div>
              <fieldset>
                <legend className="block text-sm font-semibold text-slate-300 mb-3">
                  Recurrence
                </legend>
                <div className="space-y-2">
                  {pricing.recurrence_options.map((option) => (
                    <label
                      key={option.id}
                      htmlFor={`recurrence-${option.id}`}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                        recurrenceId === option.id
                          ? "border-teal-400 bg-teal-900/30"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <input
                        type="radio"
                        id={`recurrence-${option.id}`}
                        name="recurrence"
                        value={option.id}
                        checked={recurrenceId === option.id}
                        onChange={() => setRecurrenceId(option.id)}
                        className="mt-0.5 accent-teal-400"
                      />
                      <div>
                        <p className="text-white font-medium text-sm">
                          {option.label}
                          {option.multiplier > 1 && (
                            <span className="ml-2 px-1.5 py-0.5 rounded text-xs bg-teal-800 text-teal-300">
                              ×{option.multiplier} sessions
                            </span>
                          )}
                        </p>
                        <p className="text-slate-500 text-xs mt-0.5">
                          {option.description}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl flex flex-col">
            <h3 className="text-[var(--color-text)] font-semibold text-lg mb-6">
              Estimated Cost
            </h3>

            {/* Breakdown */}
            <div className="space-y-3 mb-6 flex-1">
              <div className="flex justify-between items-center py-2.5 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text-muted)] text-sm">
                  Base Rate
                </span>
                <span className="font-semibold text-[var(--color-text)]">
                  {formatCurrency(
                    pricing.base_rate_per_hour_per_language,
                    pricing.currency_symbol
                  )}{" "}
                  / hour / language
                </span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text-muted)] text-sm">
                  Duration
                </span>
                <span className="font-semibold text-[var(--color-text)]">
                  {hours} {hours === 1 ? "hour" : "hours"}
                </span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text-muted)] text-sm">
                  Languages
                </span>
                <span className="font-semibold text-[var(--color-text)]">
                  {languages}
                </span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-[var(--color-border)]">
                <span className="text-[var(--color-text-muted)] text-sm">
                  Recurrence
                </span>
                <span className="font-semibold text-[var(--color-text)]">
                  {selectedRecurrence.label}
                  {selectedRecurrence.multiplier > 1 && (
                    <span className="text-[var(--color-text-muted)] font-normal">
                      {" "}(×{selectedRecurrence.multiplier} sessions)
                    </span>
                  )}
                </span>
              </div>
            </div>

            {/* Total */}
            <div
              className="rounded-xl p-5 mb-6 text-center"
              style={{
                background:
                  "linear-gradient(135deg, #134e4a 0%, #0f172a 100%)",
              }}
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="text-teal-300 text-sm font-semibold uppercase tracking-wider mb-1">
                Total Estimate
              </p>
              <p className="text-white font-black text-4xl md:text-5xl leading-none">
                {formatCurrency(totalPrice, pricing.currency_symbol)}
              </p>
              {recurrenceLabel && (
                <p className="text-teal-400 text-base mt-1">{recurrenceLabel}</p>
              )}
            </div>

            {/* CTA Button */}
            <a
              href={pricing.cta_url}
              target="_blank"
              rel="noopener noreferrer"
              id="pricing-request-quote-cta"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 mb-4"
            >
              {pricing.cta_label}
              <svg
                width="18"
                height="18"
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

            {/* Disclaimer */}
            <p className="text-[var(--color-text-muted)] text-xs text-center leading-relaxed">
              <em>{pricing.disclaimer}</em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
