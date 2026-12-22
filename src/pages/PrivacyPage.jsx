
import React from "react";

const sections = [
  {
    id: 1,
    title: "1. Who is responsible",
    content: (
      <p>
        Career Shifts is the data fiduciary for the data you give us.
        Contact:{" "}
        <a
          href="mailto:connect@careershifts.in"
          className="font-semibold text-[#df245c] hover:underline"
        >
          connect@careershifts.in
        </a>
        , Bengaluru, India.
      </p>
    ),
  },
  {
    id: 2,
    title: "2. What we collect",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 font-bold">When</th>
              <th className="px-4 py-3 font-bold">What</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Start a conversation", "Name, email, phone, organisation, whether you enquire as an organisation or an individual, and your message"],
              ["Launchpad application", "Contact details, CV, education and work history, and anything you add"],
              ["Collaborate", "Contact details, professional background, areas of practice, links you share"],
              ["Chapter 1 download", "Name and email"],
              ["Booking a call", "Name, email and the time you choose, held by our calendar provider"],
              ["Payments", "Handled by Razorpay. We receive payment status, amount and your billing details for invoicing. We never see or store your card or bank details."],
            ].map(([when, what]) => (
              <tr key={when} className="border-b border-gray-100">
                <td className="px-4 py-4 align-top font-semibold">{when}</td>
                <td className="px-4 py-4 leading-7 text-gray-600">{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 3,
    title: "3. Why we use it",
    content: (
      <>
        <ul className="list-disc space-y-3 pl-5 text-gray-600">
          <li>To reply to your enquiry and arrange a conversation.</li>
          <li>To assess Launchpad applications and collaborator interest.</li>
          <li>
            To email Chapter 1 and, only if you tick the optional box,
            occasional notes from Career Shifts.
          </li>
          <li>
            To deliver and invoice paid services, and to meet tax and legal
            duties.
          </li>
        </ul>
        <p className="mt-5">
          We do not sell personal data and we do not use it for automated
          decisions.
        </p>
      </>
    ),
  },
  {
    id: 4,
    title: "4. Who can see it",
    content: (
      <p>
        Our team through the connect@careershifts.in mailbox, and service
        providers who work on our behalf: website hosting (Vercel), email and
        file storage, calendar scheduling (Google), and Razorpay for payments.
        They may only use data to provide their service. We may disclose data
        where the law requires.
      </p>
    ),
  },
  {
    id: 5,
    title: "5. How long we keep it",
    content: (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 font-bold">Data</th>
              <th className="px-4 py-3 font-bold">Kept for</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["CVs and application files", "60 days, then permanently deleted"],
              ["Client enquiries that do not lead to work", "12 months"],
              ["Collaborator enquiries", "12 months"],
              ["Chapter 1 requests and newsletter sign-ups", "Until you unsubscribe or ask us to delete"],
              ["Invoices and payment records", "As required by Indian tax and company law (currently up to 8 years)"],
            ].map(([data, duration]) => (
              <tr key={data} className="border-b border-gray-100">
                <td className="px-4 py-4 align-top font-semibold">{data}</td>
                <td className="px-4 py-4 leading-7 text-gray-600">{duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 6,
    title: "6. Your rights",
    content: (
      <p>
        You may ask us to show what data we hold about you, correct it, delete
        it, or stop using it, and you may withdraw consent at any time. Email{" "}
        <a
          href="mailto:connect@careershifts.in"
          className="font-semibold text-[#df245c] hover:underline"
        >
          connect@careershifts.in
        </a>
        ; we aim to reply within 2 business days and act within 30 days. You
        may also nominate someone to exercise these rights for you, and you
        may complain to the Data Protection Board of India if you are not
        satisfied.
      </p>
    ),
  },
  {
    id: 7,
    title: "7. Security",
    content: (
      <p>
        We use access-controlled mailboxes and private storage, and send CVs
        as expiring links, not email attachments. No system is perfectly
        secure; if a breach affects you we will tell you as the law requires.
      </p>
    ),
  },
  {
    id: 8,
    title: "8. Children",
    content: (
      <p>
        Our services are for adults. We do not knowingly collect data from
        anyone under 18.
      </p>
    ),
  },
  {
    id: 9,
    title: "9. Grievance contact",
    content: (
      <p>
        Gopal Iyer, Founder, Career Shifts Consulting. Email{" "}
        <a
          href="mailto:connect@careershifts.in?subject=Privacy%20grievance"
          className="font-semibold text-[#df245c] hover:underline"
        >
          connect@careershifts.in
        </a>{" "}
        with "Privacy grievance" in the subject.
      </p>
    ),
  },
  {
    id: 10,
    title: "10. Changes",
    content: (
      <p>If we change this notice we will update the date above.</p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="px-5 pb-14 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Legal
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Privacy notice
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: 17 November 2026
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-gray-600">
          This notice explains how Ravyanantha Career Shifts Consulting India
          (OPC) Private Limited (“Career Shifts”, “we”, “us”) collects and uses
          personal data through careershifts.in, in line with India's Digital
          Personal Data Protection Act, 2023 (DPDP Act). By submitting a form
          you consent to the use described here.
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
