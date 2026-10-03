import React from "react";
import { Link } from "react-router-dom";
import { CircleCheckBig } from "lucide-react";
import Footer from "../component/Footer";
import MidHero from "../component/MidHero";

const pricingPlans = [
  {
    name: "Starter",
    price: "$9",
    description: "Good for solo founders and early-stage professionals.",
    accent: "border-slate-200 bg-white text-slate-800",
    buttonClass:
      "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
    features: [
      "Send 10 quotes and invoices",
      "Connect up to two bank accounts",
      "Track up to 15 expenses per month",
      "Manual payroll support",
      "Export up to 3 reports",
    ],
  },
  {
    name: "Small business",
    price: "$15",
    description:
      "Perfect for small and growing teams with more operational complexity.",
    accent:
      "border-blue-600 bg-blue-600 text-white shadow-[0_25px_60px_rgba(37,99,235,0.3)]",
    buttonClass: "bg-white text-slate-900 hover:bg-slate-100",
    featured: true,
    features: [
      "Send 25 quotes and invoices",
      "Connect up to 5 bank accounts",
      "Track up to 50 expenses per month",
      "Automated payroll support",
      "Export up to 12 reports",
      "Bulk reconcile transactions",
      "Track in multiple currencies",
    ],
  },
  {
    name: "Enterprise",
    price: "$39",
    description:
      "For larger organisations that need deeper control and reporting.",
    accent: "border-slate-200 bg-white text-slate-800",
    buttonClass:
      "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
    features: [
      "Send unlimited quotes and invoices",
      "Connect up to 15 bank accounts",
      "Track up to 200 expenses per month",
      "Automated payroll support",
      "Export up to 25 reports including TPS",
    ],
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),transparent_30%),linear-gradient(135deg,#0f172a, #1e293b 55%, #0f172a)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-800">
              Pricing
            </div>
            <h1 className="md:text-4xl text-2xl text-slate-800 font-black tracking-tight sm:text-5xl lg:text-6xl">
              Simple pricing for every stage of growth.
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Whether you are flying solo or running a growing business, our
              platform is designed to keep your finances organised, compliant,
              and easy to manage.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[2rem] border p-6 sm:p-7 ${plan.accent} ${
                  plan.featured
                    ? "scale-[1.02] ring-2 ring-blue-400/40"
                    : "shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
                }`}
              >
                {plan.featured && (
                  <div className="mb-4 inline-flex rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                    Most popular
                  </div>
                )}

                <div className="flex items-end gap-2">
                  <h2 className="text-5xl font-black tracking-tight">
                    {plan.price}
                  </h2>
                  <span
                    className={`pb-2 text-sm font-medium ${plan.featured ? "text-blue-100" : "text-slate-500"}`}
                  >
                    USD / month
                  </span>
                </div>

                <h3
                  className={`mt-6 text-2xl font-bold ${plan.featured ? "text-white" : "text-slate-900"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-3 text-sm leading-6 ${plan.featured ? "text-blue-100" : "text-slate-600"}`}
                >
                  {plan.description}
                </p>

                <Link
                  to="/signup"
                  className={`mt-6 flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold transition ${plan.buttonClass}`}
                >
                  Get started
                </Link>

                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full ${
                          plan.featured
                            ? "bg-white/15 text-white"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        <CircleCheckBig className="h-4 w-4" />
                      </span>
                      <span
                        className={`text-sm leading-6 ${plan.featured ? "text-blue-50" : "text-slate-700"}`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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

export default Pricing;
