
import React, { useState } from "react";

const faqs = [
  {
    question: "How long does a career transition engagement take?",
    answer:
      "A full coaching engagement runs 6 to 9 months across three phases, with a call every 3 to 4 weeks. Shorter 3 to 5 session engagements are available for a specific challenge.",
  },
  {
    question: "What happens on the first call?",
    answer:
      "The first conversation is 30 minutes for individuals. It is a genuine conversation about your situation, with no proposal on the table.",
  },
  {
    question: "Can we work across time zones?",
    answer:
      "Yes. Sessions are held online, and you choose a time on the booking page in your own time zone.",
  },
  {
    question: "Is the first conversation confidential?",
    answer:
      "Yes. The first conversation is always confidential.",
  },
];

export default function CareerTransitionsPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-[#f7f8fa] text-[#071b49]">

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Career Transitions
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">
            Career transitions,{" "}
            <span className="italic text-[#df245c]">handled with rigour.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-600">
            Online career transition coaching for senior professionals and
            leaders who have achieved a great deal and want to be sure their
            next chapter is the right one. Work with Gopal A. Iyer wherever
            you are in the world.
          </p>

          <a
            href="/schedule"
            className="mt-9 inline-flex rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
          >
            Start a conversation →
          </a>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-full bg-[#df245c]/10 blur-3xl" />

          <div className="relative rounded-3xl bg-[#071b49] p-9 text-white sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#f36b91]">
              Dream. Dare. Do.
            </p>

            <h2 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl">
              Your next chapter deserves a better question.
            </h2>

            <div className="mt-10 h-1 w-16 bg-[#df245c]" />

            <p className="mt-6 text-sm leading-8 text-white/70">
              Move beyond assumptions. Understand what is happening,
              design what comes next, and make your next move with clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
              Is this for you?
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Who it is for
            </h2>

            <div className="mt-8 space-y-5">
              {[
                "The high performer who has become invisible in their organisation.",
                "The professional at a genuine crossroads.",
                "The first-time CXO navigating a new level of leadership.",
                "The leader returning from a break, rebuilding confidence and momentum.",
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pink-50 text-sm font-bold text-[#df245c]">
                    {index + 1}
                  </span>

                  <p className="text-sm leading-7 text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-[#f7f8fa] p-8 sm:p-10">
            <h3 className="text-2xl font-bold">
              The real question is not always the obvious one.
            </h3>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Most people who come to Career Shifts have already diagnosed
              the problem. What they need is a more rigorous conversation
              about whether that diagnosis is correct.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Our Approach
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            How it works: Dream. Dare. Do.
          </h2>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              {
                title: "Dream",
                subtitle: "Surface what is actually happening",
                description:
                  "A Hogan Assessment (HPI, HDS, MVPI), a debrief and 360-degree perception interviews.",
                number: "01",
              },
              {
                title: "Dare",
                subtitle: "Design what comes next",
                description:
                  "A Future-State Blueprint, a career roadmap and a positioning strategy.",
                number: "02",
              },
              {
                title: "Do",
                subtitle: "Execute and make it hold",
                description:
                  "Coaching calls every 3 to 4 weeks across 6 to 9 months, plus an advisory session.",
                number: "03",
              },
            ].map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-[#df245c]">
                  {step.number}
                </span>

                <h3 className="mt-4 text-3xl font-extrabold">
                  {step.title}
                </h3>

                <h4 className="mt-3 text-base font-bold">{step.subtitle}</h4>

                <p className="mt-5 text-sm leading-8 text-gray-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Online sessions */}
      <section className="bg-[#071b49] px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#f36b91]">
              Work from anywhere
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Online, in your time zone
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/70">
              Sessions are held by video call, so geography does not limit
              who you can work with. Choose a slot in your own time zone on
              the booking page.
            </p>

            <a
              href="/schedule"
              className="mt-7 inline-flex rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
            >
              Start a conversation →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Questions
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Frequently asked questions
          </h2>

          <div className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
            {faqs.map((faq, index) => (
              <div key={index} className="py-6">
                <button
                  type="button"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-5 text-left"
                >
                  <span className="text-base font-bold">{faq.question}</span>

                  <span className="text-2xl font-light text-[#df245c]">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                {activeFaq === index && (
                  <p className="mt-4 max-w-3xl text-sm leading-8 text-gray-600">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Go deeper */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#f0f1f5] p-8 sm:p-12">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Go Deeper
          </span>

          <h2 className="mt-4 text-3xl font-extrabold">
            Explore more from Career Shifts.
          </h2>

          <p className="mt-5 text-sm leading-8 text-gray-600">
            Hear career reinvention stories on the Career Shifts Podcast,
            or read The Other Half of Success by Gopal A. Iyer.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/podcast"
              className="rounded-full bg-[#071b49] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#102c64]"
            >
              Explore Podcast →
            </a>

            <a
              href="/book"
              className="rounded-full border border-[#071b49] px-7 py-4 text-sm font-bold text-[#071b49] transition hover:bg-[#071b49] hover:text-white"
            >
              Explore the Book →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
