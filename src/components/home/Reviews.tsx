"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Ayesha Khan",
    role: "Frontend engineer",
    city: "Lahore",
    quote:
      "Yaar, I dropped the button and slider into a client dashboard and the springs just fit. No wrappers, no CSS fights.",
    tone: "from-[#ffe1d2] via-[#ffc9b0] to-[#ffad85]",
  },
  {
    name: "Hamza Raza",
    role: "Product designer",
    city: "Karachi",
    quote:
      "The demos are playful, but the focus states and reduced-motion support are serious. That combination is rare.",
    tone: "from-[#dbeafe] via-[#c7ddfb] to-[#b6cdf6]",
  },
  {
    name: "Bilal Ahmed",
    role: "Full-stack developer",
    city: "Islamabad",
    quote:
      "We were rewriting the same modal animations for every client. Two script tags later, that work was done.",
    tone: "from-[#fef0c7] via-[#fde3a0] to-[#f7d27c]",
  },
  {
    name: "Mahnoor Siddiqui",
    role: "UI engineer",
    city: "Faisalabad",
    quote:
      "I expected another bundle trap. Each component is small, readable, and easy to pull out later.",
    tone: "from-[#d8f3e3] via-[#c0ead2] to-[#a8dfc0]",
  },
  {
    name: "Zainab Tariq",
    role: "Design lead",
    city: "Rawalpindi",
    quote:
      "Clients ask for “smooth, but not too smooth.” I show them the slider once and the conversation is over.",
    tone: "from-[#ece5ff] via-[#ddd2fb] to-[#cec1f5]",
  },
  {
    name: "Daniyal Sheikh",
    role: "Frontend developer",
    city: "Multan",
    quote:
      "My junior picked it up in an afternoon. The live docs and API notes did most of the teaching.",
    tone: "from-[#fbe4ef] via-[#f7d2e4] to-[#f2c0d8]",
  },
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function Reviews() {
  const [active, setActive] = useState(0);
  const review = REVIEWS[active];

  const move = (direction: 1 | -1) => {
    setActive((current) => (current + direction + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section
      aria-labelledby="reviews-title"
      className="border-t border-[#111418]/10 bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#c2410c]">
            Reviews
          </p>
          <h2
            id="reviews-title"
            className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#111418] sm:text-4xl"
          >
            What people are saying.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#3f4552] sm:text-base">
            A few words from developers and designers using Anime UI in their
            day-to-day work.
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="grid items-center gap-5 lg:grid-cols-[44px_minmax(0,1fr)_44px]">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous review"
              className="hidden h-11 w-11 place-items-center rounded-full border border-[#111418]/15 bg-white text-[#111418]/60 transition-colors hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[#111418] focus-visible:border-[var(--acc)] lg:grid"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Customer reviews"
              className="relative overflow-hidden rounded-[28px] border border-[#111418]/10 bg-[#f8f9fc] shadow-[0_24px_70px_-45px_rgba(17,20,24,0.28)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[var(--acc)]/[0.08] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-[#111418]/[0.04] blur-3xl"
              />

              <div
                aria-live="polite"
                aria-atomic="true"
                className="relative"
              >
                <figure
                  key={active}
                  className="review-enter flex flex-col items-center px-6 py-10 text-center sm:px-14 sm:py-12"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--acc)]/25 bg-white text-[var(--acc)] shadow-[0_8px_20px_-12px_rgba(255,85,18,0.6)]">
                    <Quote
                      className="h-4 w-4"
                      fill="currentColor"
                      strokeWidth={0}
                      aria-hidden="true"
                    />
                  </span>

                  <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 text-[var(--acc)]"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <div className="mt-4 flex min-h-[180px] items-center sm:min-h-[150px] lg:min-h-[130px]">
                    <blockquote className="max-w-3xl text-balance text-[22px] font-medium leading-[1.35] tracking-[-0.025em] text-[#111418] sm:text-[27px] lg:text-[31px]">
                      {review.quote}
                    </blockquote>
                  </div>

                  <figcaption className="mt-7 flex flex-col items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br ${review.tone} text-sm font-semibold text-[#321d17] ring-1 ring-[#111418]/10 ring-offset-4 ring-offset-[#f8f9fc]`}
                    >
                      {initials(review.name)}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="text-sm font-semibold text-[#111418]">
                        {review.name}
                      </span>
                      <span className="text-xs text-[#111418]/55">
                        {review.role} · {review.city}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next review"
              className="hidden h-11 w-11 place-items-center rounded-full border border-[#111418]/15 bg-white text-[#111418]/60 transition-colors hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[#111418] focus-visible:border-[var(--acc)] lg:grid"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous review"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#111418]/15 bg-white text-[#111418]/60 transition-colors hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[#111418] focus-visible:border-[var(--acc)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              aria-hidden="true"
              className="min-w-14 text-center font-mono text-[11px] tracking-[0.12em] text-[#111418]/55"
            >
              {String(active + 1).padStart(2, "0")} / {String(REVIEWS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next review"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#111418]/15 bg-white text-[#111418]/60 transition-colors hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[#111418] focus-visible:border-[var(--acc)]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center">
            {REVIEWS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show review ${index + 1} of ${REVIEWS.length} from ${item.name}`}
                aria-current={active === index ? "true" : undefined}
                className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-[#111418]/[0.05] focus-visible:bg-[#111418]/[0.06]"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    active === index
                      ? "w-6 bg-[var(--acc)]"
                      : "w-2 bg-[#111418]/20"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
