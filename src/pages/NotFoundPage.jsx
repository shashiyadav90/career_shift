
import React from "react";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-[#f7f8fa] px-5 py-20">
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#df245c]">
          Career Shifts
        </p>

        <h1 className="mt-5 text-8xl font-extrabold tracking-tight text-[#071b49] sm:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-3xl font-bold text-[#071b49] sm:text-4xl">
          This page has moved on.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-gray-600">
          The page you're looking for may have moved, been removed, or no
          longer exists.
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Try the homepage, our case stories, or write to us.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="/"
            className="rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
          >
            Back to Homepage
          </a>

          <a
            href="/case-stories"
            className="rounded-full border border-[#071b49] px-8 py-4 text-sm font-bold text-[#071b49] transition hover:bg-[#071b49] hover:text-white"
          >
            Explore Case Stories
          </a>

          <a
            href="/contact"
            className="rounded-full border border-gray-300 px-8 py-4 text-sm font-bold text-[#071b49] transition hover:border-[#df245c] hover:text-[#df245c]"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
