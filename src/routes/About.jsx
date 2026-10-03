import React from "react";
import aboutPhoto1 from "../assets/theNigeriaTaxReforms.avif";
import Footer from "../component/Footer";

const incomeTaxBands = [
  { band: "Up to ₦800,000", rate: "0%" },
  { band: "₦800,001 - ₦2,200,000", rate: "15%" },
  { band: "₦2,200,001 - ₦9,000,000", rate: "18%" },
  { band: "₦9,000,001 - ₦13,000,000", rate: "21%" },
  { band: "₦13,000,001 - ₦25,000,000", rate: "23%" },
  { band: "Above ₦50,000,000", rate: "25%" },
];

const reformPillars = [
  {
    title: "Tax simplification",
    description:
      "The reforms consolidate legacy laws and modernize administration to reduce complexity for businesses and individuals.",
  },
  {
    title: "Stronger compliance",
    description:
      "A clearer tax framework improves filing accuracy, digital reporting, and revenue collection efficiency.",
  },
  {
    title: "Better reliefs",
    description:
      "Low-income earners receive relief while broader tax design aligns with the real economic burden across income levels.",
  },
  {
    title: "Growth focus",
    description:
      "The changes support small businesses and encourage a more competitive operating environment for long-term growth.",
  },
];

const personalIncomeChanges = [
  "A full tax exemption has been introduced for minimum wage earners with annual income of ₦800,000 or less.",
  "The Consolidated Relief Allowance (CRA) has been abolished and replaced with a new rent-relief framework.",
  "Rent relief is calculated as the lower of ₦500,000 or 20% of annual rent paid.",
  "The exemption threshold for compensation for loss of employment rises from ₦10,000,000 to ₦50,000,000.",
  "Capital Gains Tax for individuals will now follow the applicable progressive income tax rate.",
];

const corporateTaxChanges = [
  "The minimum tax has been abolished.",
  "A 15% global minimum tax rate for multinational firms aligns with OECD Pillar II rules.",
  "The Capital Gains Tax for companies rises from 10% to 30%.",
  "A new 4% Development Levy replaces several legacy levies, including the Tertiary Education Tax and Police Trust Fund levy.",
  "Small businesses with turnover of ₦100 million or less, and fixed assets not exceeding ₦250 million, remain exempt from CIT, CGT, and the new levy.",
];

const implementationTimeline = [
  { area: "Personal Income Tax (PAYE)", date: "January 1, 2026" },
  { area: "Corporate Tax", date: "April 1, 2026" },
  { area: "New Revenue Service", date: "July 1, 2026" },
  { area: "Digital Tax System", date: "October 1, 2026" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.06)]">
          <div className="grid items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-12">
            <div>
              <div className="mb-4 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                Tax reform overview
              </div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-6xl">
                The Nigerian Tax Reform Acts
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Essential changes to know, what they mean in practice, and how
                they affect businesses and individuals across the country.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700">
                  Effective 2025–2026
                </span>
                <span className="rounded-full bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-700">
                  Modernized structure
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-100 via-white to-sky-100 blur-2xl" />
              <img
                src={aboutPhoto1}
                alt="Nigeria tax reform overview"
                className="h-full w-full rounded-[1.75rem] object-cover shadow-[0_30px_60px_rgba(14,116,144,0.15)]"
              />
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Overview
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A landmark shift in Nigeria’s tax landscape
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {reformPillars.map((pill) => (
              <div
                key={pill.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 h-10 w-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  {pill.title.charAt(0)}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {pill.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {pill.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-base leading-8 text-slate-700">
              On June 26, 2025, the President of Nigeria signed four new tax
              reform bills into law, representing one of the most significant
              changes to the country’s tax structure since 1999. The reforms are
              designed to streamline tax administration, increase compliance,
              and align Nigeria’s system with more modern global standards.
              These laws also replace and consolidate more than a dozen federal
              tax laws, including the Personal Income Tax Act (PITA), into a
              single coordinated structure.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Nigeria Tax Act 2025",
                "Nigeria Tax Administration Act 2025",
                "Nigeria Revenue Service Act 2025",
                "Joint Revenue Board Act 2025",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Personal income tax
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Changes effective January 1, 2026
            </h2>
          </div>

          <p className="text-base leading-8 text-slate-700">
            A new progressive tax structure for individual income taxes will
            take effect from January 1, 2026. The updated regime is intended to
            provide significant relief for low-income earners while maintaining
            a more structured approach for higher-income earners. The result is
            a more balanced and predictable system for households and employers
            alike.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {personalIncomeChanges.map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200"
              >
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                  ✓
                </div>
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Income bands
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              New annual personal income tax rates
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full overflow-hidden rounded-2xl border border-slate-200">
              <thead className="bg-slate-900 text-left text-white">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold">#</th>
                  <th className="px-5 py-4 text-sm font-semibold">
                    Annual income bracket (₦)
                  </th>
                  <th className="px-5 py-4 text-sm font-semibold">Tax rate</th>
                </tr>
              </thead>
              <tbody>
                {incomeTaxBands.map(({ band, rate }, index) => (
                  <tr
                    key={band}
                    className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-900">
                      {index + 1}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-700">{band}</td>
                    <td className="px-5 py-4 text-sm font-medium text-slate-900">
                      {rate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Corporate tax
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Changes affecting businesses from April 1, 2026
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {corporateTaxChanges.map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200"
              >
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600">
                  •
                </div>
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Timeline
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Implementation roadmap
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full overflow-hidden rounded-2xl border border-slate-200">
              <thead className="bg-slate-100 text-left text-slate-800">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold">#</th>
                  <th className="px-5 py-4 text-sm font-semibold">
                    Reform area
                  </th>
                  <th className="px-5 py-4 text-sm font-semibold">
                    Effective date
                  </th>
                </tr>
              </thead>
              <tbody>
                {implementationTimeline.map(({ area, date }, index) => (
                  <tr
                    key={area}
                    className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-900">
                      {index + 1}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-700">{area}</td>
                    <td className="px-5 py-4 text-sm font-medium text-slate-900">
                      {date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white shadow-[0_30px_80px_rgba(37,99,235,0.25)] sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
                Final note
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Stay informed as these reforms move into force.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-blue-50 sm:text-base">
              We recommend that all relevant parties become familiar with the
              new rates and tax structure as the effective dates approach. If
              you need additional guidance, consult your tax or advisory team.
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default About;
