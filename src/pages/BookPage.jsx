
import React, { useState } from "react";

const chapters = [
  {
    part: "Part 1, The Drift",
    topics: [
      "What if stuck isn’t the opposite of success?",
      "The Résumé you outgrew",
      "The Reputation-Identity split",
    ],
  },
  {
    part: "Part 2, The Stir",
    topics: [
      "Whispers, not wake-up calls",
      "The career that changed me",
      "What would happen if you chose energy over opportunity?",
    ],
  },
  {
    part: "Part 3, The Shift",
    topics: [
      "What old script do you need to unlearn?",
      "When was the last time you truly paused?",
      "Are you doing fancy work or real work?",
    ],
  },
  {
    part: "Part 4, The Alignment",
    topics: [
      "What would it mean to design forward?",
      "The architecture of alignment",
      "Where is your attention going, and is it worth it?",
    ],
  },
  {
    part: "Part 5, The Move",
    topics: [
      "Try before you leap",
      "What if your career wasn’t a ladder?",
      "What “readiness” script are you waiting for?",
    ],
  },
];

export default function BookPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    chapterConsent: false,
    updatesConsent: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your backend/email service to deliver Chapter 1.
    console.log("Chapter request:", form);
  };

  return (
    <main className="overflow-hidden bg-[#f7f8fa] text-[#071b49]">

      {/* Book Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-2 lg:py-24">

        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            The Book
          </span>

          <h1 className="mt-5 max-w-xl text-5xl font-extrabold leading-tight sm:text-6xl">
            The Other Half of Success
          </h1>

          <p className="mt-5 text-lg font-semibold text-[#df245c]">
            By Gopal A. Iyer
          </p>

          <p className="mt-6 text-base italic leading-8 text-gray-600">
            A journey from external wins to inner alignment.
          </p>

          <p className="mt-5 text-sm leading-8 text-gray-600">
            The book moves through five parts: The Drift, The Stir, The
            Shift, The Alignment and The Move. It gives readers the Shift
            Lens: Shed the Script, Hold the Pause, Investigate the Work,
            Frame the Possibility, Take the First Step.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://amzn.in/d/01vCfqbW"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
            >
              Buy on Amazon India
            </a>

            <a
              href="#chapter-request"
              className="rounded-full border border-[#071b49] px-8 py-4 text-sm font-bold text-[#071b49] transition hover:bg-[#071b49] hover:text-white"
            >
              Read Chapter 1 Free
            </a>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Book Details
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Paperback ISBN: 979-8-90231-845-3
              <br />
              Hardcover ISBN: 979-8-90362-361-7
              <br />
              Published by Notion Press
            </p>
          </div>
        </div>

        {/* Book Cover Visual */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-5 rounded-full bg-[#df245c]/10 blur-3xl" />

            <div className="relative mx-auto flex aspect-[3/4] w-[80%] flex-col justify-between rounded-r-xl border-l-[10px] border-[#bf1749] bg-[#071b49] p-8 text-white shadow-2xl sm:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Gopal A. Iyer
                </p>

                <div className="mt-12">
                  <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
                    The Other Half of Success
                  </h2>

                  <div className="mt-5 h-1 w-16 bg-[#df245c]" />

                  <p className="mt-5 text-sm italic leading-7 text-white/70">
                    A journey from external wins to inner alignment.
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                  The Shift Lens
                </p>
                <p className="mt-3 text-sm leading-7 text-white/80">
                  Shed the Script.
                  <br />
                  Hold the Pause.
                  <br />
                  Investigate the Work.
                  <br />
                  Frame the Possibility.
                  <br />
                  Take the First Step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Parts */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
              Inside the Book
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              A journey through five parts.
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Each part invites readers to question familiar ideas about
              success, work, identity and what comes next.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter, index) => (
              <article
                key={chapter.part}
                className="rounded-2xl border border-gray-200 bg-[#f7f8fa] p-7"
              >
                <span className="text-sm font-bold text-[#df245c]">
                  0{index + 1}
                </span>

                <h3 className="mt-3 text-xl font-bold">
                  {chapter.part}
                </h3>

                <ul className="mt-5 space-y-3">
                  {chapter.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex gap-3 text-sm leading-7 text-gray-600"
                    >
                      <span className="mt-1 text-[#df245c]">•</span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="flex flex-col justify-center rounded-2xl bg-[#071b49] p-8 text-white">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#f36b91]">
                Bonus Chapter
              </span>

              <h3 className="mt-5 text-3xl font-extrabold">
                Dream. Dare. Do.
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/70">
                An additional chapter to inspire the next step in your
                journey.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Chapter Request */}
      <section
        id="chapter-request"
        className="px-5 py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
              A Free Preview
            </span>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight">
              Read Chapter 1, free.
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Get the opening chapter of The Other Half of Success
              delivered to your email.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#df245c]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#df245c]"
                />
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                <input
                  type="checkbox"
                  name="chapterConsent"
                  checked={form.chapterConsent}
                  onChange={handleChange}
                  required
                  className="mt-1 accent-[#df245c]"
                />
                <span>
                  I agree to receive Chapter 1 by email, as described in
                  the{" "}
                  <a
                    href="/privacy"
                    className="font-semibold text-[#df245c] underline"
                  >
                    privacy notice
                  </a>.
                </span>
              </label>

              <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                <input
                  type="checkbox"
                  name="updatesConsent"
                  checked={form.updatesConsent}
                  onChange={handleChange}
                  className="mt-1 accent-[#df245c]"
                />
                <span>
                  Also send me occasional notes from Career Shifts.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
              >
                Send me Chapter 1
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Next / Podcast */}
      <section className="bg-[#071b49] px-5 py-16 text-center text-white">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#f36b91]">
          Next
        </span>

        <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
          New book arriving soon.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
          Listen to the conversations behind the ideas on the Career
          Shifts Podcast.
        </p>

        <a
          href="/podcast"
          className="mt-8 inline-flex rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
        >
          Explore the Podcast →
        </a>
      </section>
    </main>
  );
}