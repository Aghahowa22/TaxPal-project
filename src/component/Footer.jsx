import React from "react";
import { Link } from "react-router-dom";
import { Landmark, Lock } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "Features", to: "/features" },
    { label: "Pricing", to: "/pricing" },
    { label: "About", to: "/about" },
  ];

  const tools = [
    { label: "Tax Calculator", to: "/payecalculator" },
    { label: "Sales Notes", to: "/note" },
    { label: "Login", to: "/login" },
    { label: "Sign up", to: "/signup" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div className="space-y-6">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 ring-1 ring-blue-500/30">
                  <Landmark className="h-6 w-6 text-blue-500" />
                </div>
                <div className="text-2xl font-bold tracking-tight text-white">
                  <span>Tax</span>
                  <span className="text-blue-500">PaL</span>
                </div>
              </Link>

              <p className="max-w-md text-sm leading-6 text-slate-300">
                Helping businesses and individuals simplify tax planning,
                calculation, and record keeping with a cleaner, smarter
                workflow.
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <Link to="/features" className="transition hover:text-white">
                  Features
                </Link>
                <span className="text-slate-600">•</span>
                <Link to="/pricing" className="transition hover:text-white">
                  Pricing
                </Link>
                <span className="text-slate-600">•</span>
                <Link to="/about" className="transition hover:text-white">
                  About
                </Link>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-slate-400">
                Company
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-slate-400">
                Tools
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                {tools.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-800/80 p-4 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-lg font-semibold text-white">
                  Stay informed coming soon
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Get practical tax updates and product news.
                </p>
              </div>

              <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  aria-label="Email address"
                  placeholder="Email address"
                  className="h-11 w-full rounded-xl border border-slate-600 bg-slate-900 px-3 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  disabled
                  className="inline-flex h-11 items-center justify-center cursor-pointer gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-500"
                >
                  Subscribe
                  <Lock className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700">
          <div className="flex flex-col gap-3 py-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/" className="hover:text-slate-200">
                Terms
              </Link>
              <Link to="/" className="hover:text-slate-200">
                Privacy
              </Link>
              <Link to="/about" className="hover:text-slate-200">
                Contact
              </Link>
            </div>

            <p>© {new Date().getFullYear()} TaxPaL. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
