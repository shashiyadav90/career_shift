
import React from "react";

const sections = [
  {
    id: 1,
    title: "1. Coaching sessions",
    content: (
      <ul className="list-disc space-y-3 pl-5">
        <li>
          Reschedule or cancel a session up to <strong>48 hours</strong>{" "}
          before it starts at no cost.
        </li>
        <li>
          Within 48 hours, or if you do not attend, the session counts as
          delivered. If we cancel, we will reschedule at no cost.
        </li>
      </ul>
    ),
  },
  {
    id: 2,
    title: "2. Coaching packages",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 font-bold">When you ask</th>
              <th className="px-4 py-3 font-bold">Refund</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Within 7 days of payment and before the first session",
                "100%",
              ],
              [
                "After the first session, within the package validity",
                "Unused sessions, pro rata, less any discount given for buying the package",
              ],
              ["After the package validity ends", "No refund"],
            ].map(([when, refund]) => (
              <tr key={when} className="border-b border-gray-100">
                <td className="px-4 py-4 align-top font-semibold">{when}</td>
                <td className="px-4 py-4 leading-7 text-gray-600">
                  {refund}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 3,
    title: "3. Workshops and programmes",
    content: (
      <>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 font-bold">When you cancel</th>
                <th className="px-4 py-3 font-bold">Refund</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["14 days or more before the start", "100%"],
                ["7 to 13 days before", "50%, or a free transfer to a later date"],
                [
                  "Less than 7 days before, or no-show",
                  "No refund. You may send a colleague in your place.",
                ],
              ].map(([when, refund]) => (
                <tr key={when} className="border-b border-gray-100">
                  <td className="px-4 py-4 align-top font-semibold">{when}</td>
                  <td className="px-4 py-4 leading-7 text-gray-600">
                    {refund}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5">
          If we cancel or reschedule a workshop, you may take a new date or a
          full refund.
        </p>
      </>
    ),
  },
  {
    id: 4,
    title: "4. D3 and other packages",
    content: (
      <p>
        Packages with their own dates, seat limits or venue costs state their
        terms on the package page or proposal. Where none are stated, section
        3 applies.
      </p>
    ),
  },
  {
    id: 5,
    title: "5. How refunds are paid",
    content: (
      <p>
        Approved refunds go back to the original payment method through
        Razorpay within <strong>7 to 10 business days</strong> of approval.
        Your bank may take a few more days to show them. Refunds for
        bank-transfer payments go to the account that paid.
      </p>
    ),
  },
  {
    id: 6,
    title: "6. How to ask",
    content: (
      <p>
        Email{" "}
        <a
          href="mailto:connect@careershifts.in"
          className="font-semibold text-[#df245c] hover:underline"
        >
          connect@careershifts.in
        </a>{" "}
        with your name, the service and the payment reference. We reply
        within 2 business days.
      </p>
    ),
  },
  {
    id: 7,
    title: "7. Duplicate or failed payments",
    content: (
      <p>
        If you are charged twice or a payment fails but money leaves your
        account, write to us with the reference; we refund duplicates in
        full.
      </p>
    ),
  },
];

export default function RefundCancellationPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="px-5 pb-14 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Legal
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Refund and cancellation policy
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: 17 November 2026
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-gray-600">
          This policy covers coaching, workshops and programmes bought online
          or by invoice from Career Shifts. Corporate engagements under a
          signed contract follow that contract.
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
