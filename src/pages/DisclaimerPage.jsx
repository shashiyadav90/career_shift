
import React from "react";

const sections = [
  {
    title: "1. General Information",
    content:
      "The information provided on the Career Shifts website is for general informational and educational purposes. We make reasonable efforts to keep the information accurate and updated.",
  },
  {
    title: "2. No Guarantee of Results",
    content:
      "Career Shifts provides career guidance, learning resources, and related services. However, we do not guarantee employment, job placements, salary increases, promotions, or specific career outcomes.",
  },
  {
    title: "3. Career and Professional Advice",
    content:
      "Information shared through our website, sessions, or resources should not be treated as a guarantee of professional success. Users should make decisions based on their individual circumstances.",
  },
  {
    title: "4. Accuracy of Information",
    content:
      "Although we aim to provide reliable information, we do not warrant that all website content is complete, current, or free from errors.",
  },
  {
    title: "5. External Links",
    content:
      "Our website may contain links to third-party websites or services. Career Shifts does not control or take responsibility for the content, policies, or practices of external websites.",
  },
  {
    title: "6. Limitation of Responsibility",
    content:
      "To the extent permitted by applicable law, Career Shifts is not responsible for losses arising from reliance on general information published on this website.",
  },
  {
    title: "7. Testimonials and Examples",
    content:
      "Testimonials, case stories, and examples shared on our website reflect individual experiences. They should not be interpreted as promises that other users will achieve the same results.",
  },
  {
    title: "8. Changes to This Disclaimer",
    content:
      "We may update this Disclaimer from time to time. Updated information will be published on this page.",
  },
  {
    title: "9. Contact Us",
    content:
      "If you have questions about this Disclaimer, please contact the Career Shifts team through our website.",
  },
];

export default function DisclaimerPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      <section className="px-5 pb-14 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Policies
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Disclaimer
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600">
          Important information about the content, services, and resources
          provided by Career Shifts.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 text-lg font-bold">On this page</h2>

          <nav className="space-y-3">
            {sections.map((section, index) => (
              <a
                key={index}
                href={`#section-${index + 1}`}
                className="block text-sm text-gray-600 transition hover:text-[#df245c]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-10">
          <p className="mb-8 text-sm leading-7 text-gray-600">
            Please read this Disclaimer carefully before relying on any
            information or using services available through our website.
          </p>

          {sections.map((section, index) => (
            <section
              key={index}
              id={`section-${index + 1}`}
              className="border-b border-gray-100 py-7 last:border-0"
            >
              <h2 className="text-xl font-bold text-[#071b49]">
                {section.title}
              </h2>

              <p className="mt-3 text-sm leading-8 text-gray-600">
                {section.content}
              </p>
            </section>
          ))}
        </article>
      </section>
    </main>
  );
}
