
import React from "react";

import phani from "../images/phani.avif";
import achyut from "../images/achyut.avif";
import prashant from "../images/prashant.avif";
import deepa from "../images/deepa.avif";

const advisors = [
  {
    name: "Phani Pattamatta",
    initials: "PP",
    role: "COO, HYSEA · Fractional Executive",
    image: phani,
    description:
      "Advises Career Shifts on business-to-business relationships and growth.",
  },
  {
    name: "Achyut K Menon",
    initials: "AK",
    role: "MD, Options Executive Search",
    image: achyut,
    description:
      "Advises on executive talent, and on work with NRI and individual clients.",
  },
  {
    name: "Dr Prashant Iyer",
    initials: "PI",
    role: "CEO, Alpha Minds Consulting",
    image: prashant,
    description:
      "Advises on individual programmes, D3 and work with small and mid-sized businesses.",
    collaborator: true,
  },
  {
    name: "Deepa Mahesh",
    initials: "DM",
    role: "Chief Collaborator",
    image: deepa,
    description:
      "Brings a systemic coaching perspective to the board and to client work.",
    collaborator: true,
  },
];

export default function AdvisoryBoardPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="px-5 pb-16 pt-20 text-center sm:pt-24">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
          Advisory Board
        </span>

        <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Independent thinking. Collective perspective.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
          Experienced leaders who bring strategic guidance and critical
          perspective across technology, talent, leadership and
          organisational change.
        </p>
      </section>

      {/* Advisors */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {advisors.map((advisor) => (
            <article
              key={advisor.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-64 overflow-hidden bg-[#e9edf3]">
                <img
                  src={advisor.image}
                  alt={advisor.name}
                  className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold">
                  {advisor.name}
                </h2>

                <p className="mt-2 text-sm font-semibold leading-6 text-[#df245c]">
                  {advisor.role}
                </p>

                {advisor.collaborator && (
                  <span className="mt-3 inline-block rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-[#df245c]">
                    Also a collaborator
                  </span>
                )}

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {advisor.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Team Link */}
        <div className="mt-14 text-center">
          <a
            href="/team"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#df245c] transition hover:text-[#bf1749]"
          >
            Meet the core team and collaborators
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
