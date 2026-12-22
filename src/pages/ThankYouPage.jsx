
import React from "react";

export default function ThankYouPage() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#f7f8fa] px-5 py-20 text-center text-[#071b49]">
      <section className="w-full max-w-3xl">
        <span className="inline-flex rounded-full bg-[#fce8ee] px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Received
        </span>

        <h1 className="mt-7 text-5xl font-extrabold sm:text-7xl">
          Thank you.
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-gray-600">
          Every enquiry is reviewed personally, and we aim to respond within
          2 business days.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <a
            href="https://calendar.app.google/kvCCR3fbj9geayiF9"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#071b49]"
          >
            Pick a time →
          </a>

          <a
            href="/"
            className="text-sm font-semibold text-[#071b49] transition hover:text-[#df245c]"
          >
            ← Back to the homepage
          </a>
        </div>
      </section>
    </main>
  );
}
