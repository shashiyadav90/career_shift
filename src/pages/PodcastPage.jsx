
import React, { useState } from "react";

const episodes = [
  {
    season: "Season 1 · Episode 25",
    title: "Dr T. V. Rao on the future of HRD",
    description:
      "A pioneer of HRD in India on people development, culture and leadership.",
    link: "https://open.spotify.com/episode/6LtDmuxpvlFW5OWtfucC6k",
    linkText: "Listen on Spotify →",
  },
  {
    season: "Season 2",
    title: "Leading India to 2047: Dr. Balu on Building Changemakers",
    description:
      "Dr R. Balasubramaniam on the kind of leadership India will need by 2047.",
    link: "https://open.spotify.com/show/2C48U60KBCg1jX5qMmiHMQ",
    linkText: "Find it on Spotify →",
  },
  {
    season: "Season 2",
    title: "Work. Rewritten. Navigating the Culture Clash Across Generations",
    description:
      "Sajit TC, human capital strategist, on how generations work together.",
    link: "https://open.spotify.com/show/2C48U60KBCg1jX5qMmiHMQ",
    linkText: "Find it on Spotify →",
  },
  {
    season: "Season 2 · Episode 50",
    title: "Career Shifts at 50 meets 2ndCareers at 1: Reinvention Has No Age",
    description:
      "A milestone conversation on second careers and designing the future on your own terms.",
    link: "https://open.spotify.com/show/2C48U60KBCg1jX5qMmiHMQ",
    linkText: "Find it on Spotify →",
  },
];

export default function PodcastPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    guest: "",
    reason: "",
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Podcast guest suggestion:", form);
    setSubmitted(true);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#071b49] outline-none transition focus:border-[#df245c]";

  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="relative overflow-hidden px-5 py-24 sm:py-32">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#df245c]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            The podcast
          </span>

          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-tight sm:text-7xl">
            Conversations that{" "}
            <span className="font-serif italic font-normal text-[#df245c]">
              move thinking.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-600">
            60+ episodes with leaders, policymakers and professionals on
            careers, leadership, identity and change, hosted by Gopal A. Iyer.
            Listen wherever you like.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="https://open.spotify.com/show/2C48U60KBCg1jX5qMmiHMQ"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#071b49] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#df245c]"
            >
              Listen on Spotify →
            </a>

            <a
              href="https://podcasts.apple.com/podcast/id1742479009"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-bold transition hover:border-[#df245c] hover:text-[#df245c]"
            >
              Listen on Apple Podcasts →
            </a>

            <a
              href="https://www.youtube.com/@careershifts"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-bold transition hover:border-[#df245c] hover:text-[#df245c]"
            >
              Watch on YouTube →
            </a>
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Explore the podcast
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Two seasons, one question
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-gray-200 bg-[#f7f8fa] p-8 sm:p-10">
              <span className="text-sm font-bold text-[#df245c]">
                SEASON 01
              </span>

              <h3 className="mt-5 text-2xl font-bold">
                Season 1: Stories of Reinvention
              </h3>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                Real stories of bold career pivots and personal transformation:
                people who stepped off the expected path and what they learned
                doing it.
              </p>
            </article>

            <article className="rounded-2xl border border-gray-200 bg-[#f7f8fa] p-8 sm:p-10">
              <span className="text-sm font-bold text-[#df245c]">
                SEASON 02
              </span>

              <h3 className="mt-5 text-2xl font-bold">
                Season 2: Journey to the Future
              </h3>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                The changing nature of work, from attention and AI to the
                skills and leadership that modern organisations need.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Featured episodes */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Selected conversations
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Start with these
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {episodes.map((episode, index) => (
              <article
                key={episode.title}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#df245c]">
                  {episode.season}
                </span>

                <h3 className="mt-5 text-xl font-bold leading-snug">
                  {episode.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">
                  {episode.description}
                </p>

                <a
                  href={episode.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex text-sm font-bold text-[#df245c] hover:underline"
                >
                  {episode.linkText}
                </a>
              </article>
            ))}
          </div>

          <p className="mt-10 text-sm leading-8 text-gray-600">
            The full library, newest first, is on{" "}
            <a
              href="https://open.spotify.com/show/2C48U60KBCg1jX5qMmiHMQ"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#df245c] hover:underline"
            >
              Spotify
            </a>
            ,{" "}
            <a
              href="https://podcasts.apple.com/podcast/id1742479009"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#df245c] hover:underline"
            >
              Apple Podcasts
            </a>{" "}
            and{" "}
            <a
              href="https://www.youtube.com/@careershifts"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#df245c] hover:underline"
            >
              YouTube
            </a>
            .
          </p>
        </div>
      </section>

      {/* Suggest a guest */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
              Get involved
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Suggest a guest
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600">
              Know someone whose career or leadership story should be heard?
              Tell us. Every suggestion is read personally.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-[#f7f8fa] p-6 sm:p-9">
            {submitted ? (
              <div className="py-10 text-center">
                <h3 className="text-2xl font-bold">
                  Thank you for your suggestion!
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Your guest suggestion has been recorded in this session.
                  Please note that the form is not connected to a backend yet.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      guest: "",
                      reason: "",
                      consent: false,
                    });
                  }}
                  className="mt-6 text-sm font-bold text-[#df245c] hover:underline"
                >
                  Submit another suggestion
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-semibold">Your name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold">Your email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold">
                    Who should we invite? *
                  </label>
                  <input
                    name="guest"
                    value={form.guest}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Guest name"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold">
                    Why their story matters *
                  </label>
                  <textarea
                    name="reason"
                    value={form.reason}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={inputClass}
                    placeholder="Tell us why their story should be heard..."
                  />
                </div>

                <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    required
                    className="mt-1 accent-[#df245c]"
                  />
                  <span>
                    I have read the{" "}
                    <a
                      href="/privacy"
                      target="_blank"
                      className="font-semibold text-[#df245c] underline"
                    >
                      Privacy Notice
                    </a>{" "}
                    and agree that Career Shifts may use these details to
                    respond to me.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#df245c] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#071b49]"
                >
                  Send suggestion →
                </button>

                <p className="text-xs leading-6 text-gray-500">
                  This form is a frontend preview. Connect a backend or form
                  service to receive suggestions.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Keep the conversation going */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <article className="rounded-2xl bg-[#071b49] p-8 text-white sm:p-10">
            <span className="text-sm font-bold uppercase tracking-wider text-pink-300">
              Keep the conversation going
            </span>

            <h2 className="mt-5 text-2xl font-bold">
              Read The Other Half of Success
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-300">
              The book by Gopal A. Iyer.
            </p>

            <a
              href="/book"
              className="mt-7 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-[#071b49] transition hover:bg-pink-100"
            >
              Discover the book →
            </a>
          </article>

          <article className="flex flex-col justify-center rounded-2xl border border-gray-200 bg-white p-8 sm:p-10">
            <h2 className="text-2xl font-bold">
              Working through a leadership or career challenge of your own?
            </h2>

            <a
              href="/schedule"
              className="mt-7 inline-flex text-sm font-bold text-[#df245c] hover:underline"
            >
              Start a conversation →
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}