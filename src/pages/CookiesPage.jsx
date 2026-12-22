
import React from "react";

const sections = [
  {
    title: "1. Introduction",
    content:
      "This Cookie Policy explains how Career Shifts uses cookies and similar technologies when you visit our website.",
  },
  {
    title: "2. What Are Cookies?",
    content:
      "Cookies are small text files stored on your device when you visit a website. They help websites remember information about your visit and improve your browsing experience.",
  },
  {
    title: "3. How We Use Cookies",
    content:
      "We may use cookies to help our website function, remember preferences, understand website usage, and improve our services.",
  },
  {
    title: "4. Types of Cookies",
    content:
      "Cookies may include essential cookies required for website functionality, preference cookies that remember your choices, analytics cookies that help us understand website traffic, and marketing cookies where applicable.",
  },
  {
    title: "5. Third-Party Cookies",
    content:
      "Some services integrated into our website may place their own cookies. These third parties manage their cookies according to their respective privacy policies.",
  },
  {
    title: "6. Managing Cookies",
    content:
      "You can manage or delete cookies through your browser settings. Disabling certain cookies may affect some website features or functionality.",
  },
  {
    title: "7. Cookie Consent",
    content:
      "Where required by applicable law, we will request your consent before using non-essential cookies. You may withdraw or change your consent where the relevant controls are available.",
  },
  {
    title: "8. Data and Privacy",
    content:
      "Information collected through cookies may be handled in accordance with our Privacy Policy and applicable data protection requirements.",
  },
  {
    title: "9. Changes to This Policy",
    content:
      "We may update this Cookie Policy from time to time. Any changes will be published on this page.",
  },
  {
    title: "10. Contact Us",
    content:
      "If you have questions about our use of cookies, please contact the Career Shifts team through our website.",
  },
];

export default function CookiesPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      <section className="px-5 pb-14 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Policies
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Cookie Policy
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600">
          Find out how cookies help us improve your experience on the Career
          Shifts website.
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
            This policy describes the use of cookies on our website and
            explains how you can manage your cookie preferences.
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
