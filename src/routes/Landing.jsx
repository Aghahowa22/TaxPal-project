import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ShieldCheck,
  Star,
  BookCheck,
} from "lucide-react";
import heroPhoto4 from "../assets/asian-optimized.webp";
import heroPhoto5 from "../assets/black-optimized.webp";
import heroPhoto6 from "../assets/woman-optimized.webp";
import Footer from "../component/Footer";

const features = [
  {
    icon: BarChart3,
    title: "Smart tax insights",
    description:
      "Track PAYE, deductions, and monthly business performance in one streamlined workspace.",
  },
  {
    icon: ShieldCheck,
    title: "Built for compliance",
    description:
      "Keep filings, notes, and estimates organized with a cleaner and more reliable process.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Built for growth",
    description:
      "Give founders and small teams a clearer source of truth for planning and reporting.",
  },
];

const stats = [
  { value: "2.4x", label: "Faster month-end review" },
  { value: "98%", label: "Customer satisfaction" },
  { value: "24/7", label: "Access to your records" },
];

const testimonials = [
  {
    quote:
      "The interface feels premium and the work is finally easier to track. My team spends less time chasing numbers and more time growing the business.",
    name: "Rob Austin",
    role: "Founder, Northline Studio",
    image: heroPhoto6,
  },
  {
    quote:
      "This is the first tool that made tax planning feel clear rather than chaotic. The dashboard is concise, clean, and genuinely useful.",
    name: "Jane Smith",
    role: "Finance Lead, Apex Group",
    image: heroPhoto5,
  },
  {
    quote:
      "We replaced several manual processes with one workflow. It feels polished, responsive, and easy for every team member to adopt.",
    name: "Chang Wei",
    role: "COO, Brightlane",
    image: heroPhoto4,
  },
];

const trustCompanies = ["Northstar", "Apex", "Kite", "Nexa", "Summit", "Veil"];

const Landing = () => {
  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.12),transparent_35%)]" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">
                <BookCheck className="h-4 w-4" />
                Built for modern businesses
              </div>

              <h1 className="max-w-xl text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-6xl">
                Tax and Accounting <span className="text-blue-600">made simple</span>
                <br />
                for ambitious teams.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                TaxPaL makes book-keeping, tax planning, and finance tracking
                feel effortless—so you can stay compliant without the chaos.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
                >
                  Get 6 months free
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Continue your workflow
                  <ArrowRight className="h-4 w-4 text-blue-600" />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
                {stats.map(({ value, label }) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-slate-900">
                      {value}
                    </div>
                    <div>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:p-6">
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Overview
                      </p>
                      <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        Monthly cashflow
                      </h2>
                    </div>
                    <div className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      +18.4%
                    </div>
                  </div>

                  <div className="mb-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                      <p className="text-xs text-slate-500">Revenue</p>
                      <p className="mt-2 text-xl font-bold text-slate-900">
                        $48.2k
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                      <p className="text-xs text-slate-500">Expenses</p>
                      <p className="mt-2 text-xl font-bold text-slate-900">
                        $17.6k
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                      <p className="text-xs text-slate-500">Net</p>
                      <p className="mt-2 text-xl font-bold text-blue-600">
                        $30.6k
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          Performance
                        </p>
                        <p className="text-lg font-semibold text-slate-900">
                          This quarter
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm font-semibold text-slate-700">
                          4.9
                        </span>
                      </div>
                    </div>

                    <div className="flex h-32 items-end gap-2">
                      {[42, 58, 46, 72, 64, 88, 96].map((height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-2xl bg-gradient-to-t from-blue-500 to-blue-300"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-900 p-4 text-white">
                    <div>
                      <p className="text-sm text-slate-300">Next filing</p>
                      <p className="mt-1 text-base font-semibold">
                        P.A.Y.E summary ready
                      </p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-blue-100">
                      <Check className="h-4 w-4" />
                      On track
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="md:rounded-full border border-slate-200 bg-white/70 px-14 py-4 shadow-sm backdrop-blur-sm">
          <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
            Trusted by fast-moving teams
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-center text-lg font-bold text-slate-400 sm:grid-cols-3 lg:grid-cols-6">
            {trustCompanies.map((company) => (
              <div
                key={company}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-4"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Why teams choose TaxPaL
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A cleaner system for your finance workflow.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(15,23,42,0.08)]"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                Simple process
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                From scattered notes to confident decisions.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-slate-300">
                Organize every calculation, estimate, and key insight in one
                place, then use the data to move faster with less stress.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Capture",
                  text: "Log invoices, notes, and deductions from anywhere.",
                },
                {
                  step: "02",
                  title: "Review",
                  text: "See clear summaries and keep decisions transparent.",
                },
                {
                  step: "03",
                  title: "Act",
                  text: "Move from planning to filing with more confidence.",
                },
              ].map(({ step, title, text }) => (
                <div
                  key={step}
                  className="rounded-[1.5rem] border border-slate-700 bg-slate-800/80 p-5"
                >
                  <p className="text-sm font-semibold text-blue-300">{step}</p>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Customer stories
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            People trust TaxPaL to keep things moving.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map(({ quote, name, role, image }) => (
            <article
              key={name}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)]"
            >
              <div className="mb-5 flex items-center gap-1 text-yellow-500">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-base leading-7 text-slate-600">“{quote}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                <img
                  src={image}
                  alt={name}
                  loading="lazy"
                  decoding="async"
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-slate-900">{name}</p>
                  <p className="text-sm text-slate-500">{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="rounded-[2rem] border border-blue-100 bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-white shadow-[0_30px_80px_rgba(37,99,235,0.25)] sm:p-10 lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
                Ready to simplify
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Start tracking your finances with less friction.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 transition hover:bg-slate-100"
              >
                Start free
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                See login
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
