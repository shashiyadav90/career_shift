
import React from "react";

const sections = [
  {
    id: 1,
    title: "1. The site",
    content:
      "The site describes our services and shares our thinking. It is general information, not legal, financial, medical or psychological advice. We try to keep it accurate and current but do not guarantee it is complete.",
  },
  {
    id: 2,
    title: "2. Engagements",
    content:
      "Sending an enquiry or booking a call does not create a client relationship. Engagements start when scope, fees and timelines are agreed in writing, by proposal, email or contract. For corporate engagements the signed contract prevails over these terms.",
  },
  {
    id: 3,
    title: "3. Coaching and workshops",
    content:
      "Coaching is a confidential, outcome-oriented partnership. Results depend on your effort and circumstances and we do not promise a particular career or business result. Coaching is not therapy. If you need clinical support we will say so and suggest you seek it.",
  },
  {
    id: 4,
    title: "4. Fees and payment",
    content:
      "Fees are quoted in Indian rupees and exclude GST unless stated. We accept payment through Razorpay links or pages and by bank transfer for corporate clients. Services begin on payment or on the date in the proposal. See the Refund and cancellation policy.",
  },
  {
    id: 5,
    title: "5. Intellectual property",
    content:
      "Frameworks, methods, workshop materials, text, images and the book content belong to Career Shifts or the named authors. Our materials are licensed for your own use within the engagement. You may not copy, resell or train AI systems on them. You may share links and short credited quotations.",
  },
  {
    id: 6,
    title: "6. Your submissions",
    content:
      "What you send us must be true and yours to share. You keep ownership of your CV and information; you allow us to use it to respond to you as described in the Privacy notice.",
  },
  {
    id: 7,
    title: "7. Acceptable use",
    content:
      "Do not misuse the site, attempt to disrupt or breach it, scrape it, or submit unlawful or misleading content.",
  },
  {
    id: 8,
    title: "8. Third-party links",
    content:
      "Links to Amazon, YouTube, LinkedIn and others are provided for convenience. Their owners’ terms and policies apply.",
  },
  {
    id: 9,
    title: "9. Liability",
    content:
      "To the extent the law allows, we are not liable for indirect or consequential loss, or for loss from decisions you make using our content. Our total liability for any paid service is limited to the fees you paid for that service. Nothing here limits liability that cannot be limited by law.",
  },
  {
    id: 10,
    title: "10. Governing law",
    content:
      "Indian law governs these terms. The courts at Bengaluru have exclusive jurisdiction.",
  },
  {
    id: 11,
    title: "11. Changes and contact",
    content: (
      <>
        We may update these terms and will change the date above. Questions:{" "}
        <a
          href="mailto:connect@careershifts.in"
          className="font-semibold text-[#df245c] hover:underline"
        >
          connect@careershifts.in
        </a>
        .
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="px-5 pb-14 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Legal
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Terms of use
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: 17 November 2026
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-gray-600">
          These terms apply to careershifts.in, operated by Ravyanantha Career
          Shifts Consulting India (OPC) Private Limited (“Career Shifts”, “we”,
          “us”). By using the site you accept them.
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
