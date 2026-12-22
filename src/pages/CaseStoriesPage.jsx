
import React from "react";

const stories = [
  {
    number: "01",
    title: "A consumer-brands company",
    challenge:
      "A group of senior leaders in a large, multi-business consumer company needed to work as one leadership team, not a set of strong individual portfolios.",
    work:
      "Executive coaching at CXO level, built on our See, Sense, Shape, Shift, Sustain method. Delivered together with a programme partner.",
    reach: "CXO-level leaders",
  },
  {
    number: "02",
    title: "An auto and mobility group",
    challenge:
      "A large manufacturing group wanted leadership capability built steadily across the organisation, not through one-off events.",
    work:
      "Leadership journeys run in cohorts over several months, each cohort building on the last.",
    reach: "Multiple leadership cohorts, planned across the year",
  },
  {
    number: "03",
    title: "A specialty chemicals company",
    challenge:
      "A chemicals business preparing for a change in ownership and a larger role within its parent group knew its capability and mindset had to catch up with that ambition.",
    work:
      "A three-stage visioning series: see where the business stands against a group benchmark, identify the gaps, and plan to close them. Each leader finishes by presenting a plan they own.",
    reach:
      "About 15 leaders from operations, R&D, finance, HR, commercial and other functions, across sites",
  },
  {
    number: "04",
    title: "A global automotive manufacturer",
    challenge:
      "Managers lead under constant pressure, and the habits that pressure triggers can quietly cost them credibility with their teams.",
    work:
      'One workshop in a wider leadership programme, "Leading Credibly Under Pressure". Managers learned to spot five common pressure responses in themselves and practised a steadier alternative. Co-facilitated with a partner.',
    reach: "25 managers",
  },
];

export default function CaseStoriesPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">

      {/* Hero */}
      <section className="px-5 pb-16 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Case Stories
        </span>

        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">
          What changes when leadership moves as one system.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
          Four engagements, described by sector and challenge. Names are
          withheld.
        </p>
      </section>

      {/* Stories */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="space-y-7">
          {stories.map((story) => (
            <article
              key={story.number}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              <div className="grid md:grid-cols-[180px_1fr]">
                <div className="flex items-center justify-center bg-[#071b49] p-8 md:items-start md:justify-start">
                  <span className="text-5xl font-extrabold text-white/20">
                    {story.number}
                  </span>
                </div>

                <div className="p-7 sm:p-10">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#df245c]">
                    Story {Number(story.number)}
                  </span>

                  <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    {story.title}
                  </h2>

                  <div className="mt-8 grid gap-7 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <h3 className="text-sm font-bold">The challenge.</h3>
                      <p className="mt-3 text-sm leading-8 text-gray-600">
                        {story.challenge}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">What we did.</h3>
                      <p className="mt-3 text-sm leading-8 text-gray-600">
                        {story.work}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">Who it reached.</h3>
                      <p className="mt-3 text-sm leading-8 text-gray-600">
                        {story.reach}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#071b49] px-5 py-16 text-center text-white">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Start a conversation
        </h2>

        <a
          href="/schedule"
          className="mt-8 inline-flex rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
        >
          Start a conversation →
        </a>
      </section>
    </main>
  );
}
