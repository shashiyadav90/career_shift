
import React from "react";

const sections = [
  {
    id: 1,
    title: "1. How services are delivered",
    content: (
      <ul className="list-disc space-y-4 pl-5">
        <li>
          <strong>Coaching:</strong> one-to-one sessions by video call, or in
          person in Bengaluru by arrangement.
        </li>
        <li>
          <strong>Workshops and programmes:</strong> online or at the venue
          named on the programme page or proposal.
        </li>
        <li>
          <strong>Digital items:</strong> Chapter 1 of{" "}
          <em>The Other Half of Success</em> is emailed after you submit the
          form.
        </li>
      </ul>
    ),
  },
  {
    id: 2,
    title: "2. When",
    content: (
      <p>
        After payment or agreement we confirm in writing within 2 business
        days and share a schedule or booking link. Chapter 1 usually arrives
        within a few minutes; check your spam folder if not.
      </p>
    ),
  },
  {
    id: 3,
    title: "3. Physical goods",
    content: (
      <p>
        We do not ship physical goods. The book is sold by{" "}
        <a
          href="https://www.amazon.in/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[#df245c] hover:underline"
        >
          Amazon India
        </a>
        , and its shipping and returns follow Amazon's policies.
      </p>
    ),
  },
  {
    id: 4,
    title: "4. Problems",
    content: (
      <p>
        If something has not arrived or a session did not take place, write
        to{" "}
        <a
          href="mailto:connect@careershifts.in"
          className="font-semibold text-[#df245c] hover:underline"
        >
          connect@careershifts.in
        </a>
        .
      </p>
    ),
  },
];

export default function ServiceDeliveryPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="px-5 pb-14 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Legal
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Service delivery policy
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: 17 November 2026
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-gray-600">
          Career Shifts provides services, not shipped goods. This page
          explains how and when they are delivered.
        </p>
      </section>

      {/* Policy content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 text-lg font-bold">On this page</h2>

          <nav className="space-y-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#section-${section.id}`}
                className="block text-sm text-gray-600 transition hover:text-[#df245c]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-10">
          {sections.map((section) => (
            <section
              key={section.id}
              id={`section-${section.id}`}
              className="scroll-mt-28 border-b border-gray-100 py-7 first:pt-0 last:border-0 last:pb-0"
            >
              <h2 className="text-xl font-bold text-[#071b49]">
                {section.title}
              </h2>

              <div className="mt-4 text-sm leading-8 text-gray-600">
                {section.content}
              </div>
            </section>
          ))}
        </article>
      </section>
    </main>
  );
}
