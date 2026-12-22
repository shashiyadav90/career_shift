
import React from "react";

import gopal from "../images/gopal.avif";
import sreelekha from "../images/sreeleka.jpg";
import deepa from "../images/deepa.avif";
import prashant from "../images/prashant.avif";
import rushabh from "../images/rushab.avif";
import lochan from "../images/lochan.jpg";

const collaborators = [
  {
    name: "Deepa Mahesh",
    role: "Chief Collaborator",
    image: deepa,
    advisory: true,
  },
  {
    name: "Dr Prashant Iyer",
    role: "CEO, Alpha Minds Consulting",
    image: prashant,
    advisory: true,
  },
  {
    name: "Rushabh Mota",
    role: "HR Transformation · Policy & Process Architect",
    image: rushabh,
  },
  {
    name: "Lochan Narayanan",
    role: "Career Transitions Coach · Leadership Consultant",
    image: lochan,
  },
];

export default function TeamPage() {
  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">
      {/* Hero */}
      <section className="px-5 pb-16 pt-20 sm:pt-28">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Our team
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            A small core. A trusted network.
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-gray-600">
            Career Shifts is led by Gopal Iyer and a small core team. For each
            engagement we bring in collaborators chosen for the specific
            challenge, never a standing bench.
          </p>
        </div>
      </section>

      {/* Core team */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <h2 className="mb-10 text-2xl font-bold sm:text-3xl">
          Core team
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Gopal */}
          <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="grid sm:grid-cols-[220px_1fr]">
              <div className="min-h-[280px] bg-gray-100">
                <img
                  src={gopal}
                  alt="Gopal A. Iyer"
                  className="h-full min-h-[280px] w-full object-cover object-top"
                />
              </div>

              <div className="p-7 sm:p-8">
                <span className="text-sm font-bold tracking-widest text-[#df245c]">
                  GA
                </span>

                <h3 className="mt-3 text-2xl font-bold">
                  Gopal A. Iyer
                </h3>

                <p className="mt-2 text-sm font-semibold text-gray-500">
                  Founder & Principal Advisor
                </p>

                <p className="mt-5 text-sm leading-8 text-gray-600">
                  Gopal brings more than 22 years across Goldman Sachs,
                  Deloitte, EY and Target, and held leadership roles at IIM
                  Ahmedabad (founding Vice President, building the JSW School
                  of Public Policy), Noble House Consulting and Gladwell
                  Academy India. An IIM Kozhikode alumnus, he is an ICF PCC
                  and ACTC-credentialed coach and holds Prosci, Hogan, GPHR,
                  ODCP and EMCC EIA credentials. He is a SeriousWork-certified
                  System Level LEGO® Serious Play® facilitator, a TEDx
                  speaker, the author of The Other Half of Success and host
                  of the Career Shifts Podcast.
                </p>

                <a
                  href="https://www.linkedin.com/in/goiyerthecoach/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex text-sm font-bold text-[#df245c] transition hover:underline"
                >
                  Connect on LinkedIn →
                </a>
              </div>
            </div>
          </article>

          {/* Sreelekha */}
          <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="grid sm:grid-cols-[220px_1fr]">
              <div className="min-h-[280px] bg-gray-100">
                <img
                  src={sreelekha}
                  alt="Sreelekha Namboodiri"
                  className="h-full min-h-[280px] w-full object-cover object-top"
                />
              </div>

              <div className="p-7 sm:p-8">
                <span className="text-sm font-bold tracking-widest text-[#df245c]">
                  SN
                </span>

                <h3 className="mt-3 text-2xl font-bold">
                  Sreelekha Namboodiri
                </h3>

                <p className="mt-2 text-sm font-semibold text-gray-500">
                  Director of Operations, Career Shifts Consulting
                </p>

                <p className="mt-5 text-sm leading-8 text-gray-600">
                  Runs operations at Career Shifts, from the first enquiry
                  through scheduling and delivery, so every client
                  conversation gets a personal and timely reply.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Collaborators */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
              Our network
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Collaborators
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {collaborators.map((person) => (
              <article
                key={person.name}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-[#f7f8fa] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-64 overflow-hidden bg-gray-100">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold">{person.name}</h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {person.role}
                  </p>

                  {person.advisory && (
                    <span className="mt-4 inline-block rounded-full bg-[#fce8ee] px-3 py-1 text-xs font-semibold text-[#df245c]">
                      Also Advisory Board
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-gray-200 pt-8">
            <a
              href="/collaborate"
              className="text-sm font-bold text-[#df245c] transition hover:underline"
            >
              Work with us as a collaborator →
            </a>

            <a
              href="/advisory-board"
              className="text-sm font-bold text-[#df245c] transition hover:underline"
            >
              Meet the Advisory Board →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
