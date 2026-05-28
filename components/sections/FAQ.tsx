"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How does billing work?",
    a: "You can choose between one-time, monthly, or annual billing. For one-time events, you pay before your event. For recurring plans, you're billed at the start of each billing cycle. All pricing is based on event hours and number of languages.",
  },
  {
    q: "What languages do you support?",
    a: "spf.io supports over 100 languages for AI captioning and translation, including Spanish, French, German, Chinese (Simplified & Traditional), Japanese, Arabic, Portuguese, Hindi, Korean, and many more. Contact us for a full list.",
  },
  {
    q: "Can I cancel my subscription at any time?",
    a: "Yes. Monthly plans can be cancelled at any time — you'll retain access until the end of your current billing period. Annual plans can be cancelled but are non-refundable for the current term.",
  },
  {
    q: "Is there a free trial?",
    a: "We offer a demo experience where you can see the platform in action with a live translation session. Contact our team to schedule your demo.",
  },
  {
    q: "Do you offer discounts for non-profits or educational institutions?",
    a: "Yes! We have special pricing for non-profits, faith communities, and educational institutions. Please reach out to our team to discuss your specific needs and eligibility.",
  },
  {
    q: "What happens if I go over my language limit?",
    a: "You can always add more languages to your plan. If you need to add languages mid-event, contact our support team and we'll handle it seamlessly without interruption to your event.",
  },
  {
    q: "How accurate is the AI translation?",
    a: "Our AI achieves high accuracy for most languages and domains. For critical events, we recommend pairing AI with our Professional Captioner service, where human experts supervise and correct in real-time.",
  },
  {
    q: "Do you provide support during my event?",
    a: "Yes. All plans include standard technical support. For premium on-call support where a dedicated technician monitors your event live, ask about our On-Call Support add-on.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section
      className="py-24 bg-[var(--color-surface-2)]"
      aria-labelledby="faq-heading"
    >
      <div className="section-container max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full bg-teal-100 text-[var(--color-primary)] text-sm font-semibold mb-4">
            FAQ
          </div>
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold text-[var(--color-text)] mb-4"
          >
            Frequently asked questions
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg">
            Everything you need to know about billing, subscriptions, and the
            platform.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                role="listitem"
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[var(--color-primary)] shadow-md"
                    : "border-[var(--color-border)] hover:border-gray-300"
                }`}
              >
                <button
                  id={`faq-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                >
                  <span
                    className={`font-semibold text-base leading-snug transition-colors ${
                      isOpen
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-text)] group-hover:text-[var(--color-primary)]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[var(--color-primary)] text-white rotate-45"
                        : "bg-[var(--color-surface-2)] text-[var(--color-text-muted)] group-hover:bg-teal-50 group-hover:text-[var(--color-primary)]"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  style={{
                    maxHeight: isOpen ? "600px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.3s ease",
                  }}
                >
                  <p className="px-6 pb-5 text-[var(--color-text-muted)] text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center p-8 bg-white rounded-2xl border border-[var(--color-border)]">
          <p className="text-[var(--color-text)] font-semibold text-lg mb-2">
            Still have questions?
          </p>
          <p className="text-[var(--color-text-muted)] mb-5">
            Our team is ready to help. Reach out and we&apos;ll get back to you
            within one business day.
          </p>
          <a
            href="https://www.spf.io/request-a-quote/"
            target="_blank"
            rel="noopener noreferrer"
            id="faq-contact-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Contact Us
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
