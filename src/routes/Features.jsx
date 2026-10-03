import React, { useState } from "react";
import payroll from "../assets/payroll.webp";
import expenses from "../assets/expenses.webp";
import vatreturns from "../assets/vat-returns.webp";
import reporting from "../assets/reporting.webp";
import Footer from "../component/Footer";
import MidHero from "../component/MidHero";

const featureItems = [
  {
    id: "payroll",
    title: "Payroll",
    shortTitle: "Payroll workflows",
    summary:
      "Automate salary processing, payroll tracking, and month-end controls with confidence and clarity.",
    detail:
      "Keep employee pay runs structured, visible, and easy to audit while reducing manual work for your finance team.",
    image: payroll,
    accent: "from-blue-500 to-cyan-500",
  },
  {
    id: "expenses",
    title: "Claim expenses",
    shortTitle: "Expense management",
    summary:
      "Capture receipts, track claims, and organize approvals in one easy-to-manage workflow.",
    detail:
      "Turn scattered receipts into a single, searchable system that keeps approvals accurate and stress-free.",
    image: expenses,
    accent: "from-violet-500 to-indigo-500",
  },
  {
    id: "vat",
    title: "VAT handling",
    shortTitle: "Tax compliance",
    summary:
      "Stay ahead of VAT requirements with structured records, smarter controls, and more accurate reporting.",
    detail:
      "Reduce tax admin friction with a cleaner process built for compliance, visibility, and timely submissions.",
    image: vatreturns,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "reporting",
    title: "Reporting",
    shortTitle: "Insightful reporting",
    summary:
      "Generate polished financial snapshots that are easy to understand and ready for decision-making.",
    detail:
      "Export data into clear reports and dashboards so your team can act quickly with real operational insight.",
    image: reporting,
    accent: "from-amber-500 to-orange-500",
  },
];

const featuresHighlights = [
  "Real-time visibility across critical team workflows",
  "Built for finance, operations, and growing businesses",
  "Simple onboarding with a clearer, more modern product experience",
];

const Features = () => {
  const [activeFeature, setActiveFeature] = useState("payroll");

  const selectedFeature =
    featureItems.find((item) => item.id === activeFeature) ?? featureItems[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-900 to-cyan-600 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.25),transparent_30%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
                Product features
              </div>

              <h1 className="max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Everything you need to run your books with confidence.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                A modern operating layer for payroll, expenses, tax reporting,
                and daily financial visibility—designed to keep your team moving
                without the chaos.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {featuresHighlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-slate-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_25px_80px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-5">
              <div className="rounded-[1.5rem] bg-slate-900/70 p-5 ring-1 ring-white/10">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-300">
                    Finance overview
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                    Live
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    ["Payroll", "₦1.2M processed"],
                    ["Expenses", "46 claims approved"],
                    ["VAT", "98.7% accuracy"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <span className="text-sm text-slate-300">{label}</span>
                      <span className="text-sm font-semibold text-white">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Platform capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built around the work that matters most
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-3">
            {featureItems.map((feature) => {
              const isActive = feature.id === activeFeature;

              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveFeature(feature.id)}
                  className={`w-full rounded-[1.5rem] border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? "border-blue-200 bg-blue-50 shadow-[0_15px_30px_rgba(59,130,246,0.08)]"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feature.accent} text-lg font-bold text-white`}
                    >
                      {feature.title.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {feature.shortTitle}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {feature.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
            <div className="aspect-[16/11] overflow-hidden border-b border-slate-200 bg-slate-100">
              <img
                src={selectedFeature.image}
                alt={selectedFeature.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                  Selected feature
                </p>
                <h3 className="mt-3 text-2xl font-bold text-slate-900">
                  {selectedFeature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {selectedFeature.detail}
                </p>
              </div>

              <div className="rounded-[1.4rem] bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Why it works
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
                    Cleaner, faster workflows for accounts teams
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500" />
                    Better visibility for leadership and operations
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                    Stronger process control without added complexity
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div>
        <MidHero />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Features;
