import React, { useState } from "react";
import { Link } from "react-router-dom";

const formatDigitsWithCommas = (value) => {
  const digitsOnly = value.replace(/[^0-9]/g, "");
  if (!digitsOnly) return "";
  return Number(digitsOnly).toLocaleString("en-US");
};

const parseFormattedNumber = (value) =>
  parseFloat(String(value).replace(/,/g, "")) || 0;

const formatMoney = (value) =>
  parseFormattedNumber(value).toLocaleString("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });

const calculateAnnualPaye = (taxableIncome) => {
  if (taxableIncome <= 800000) return 0;

  let remaining = taxableIncome - 800000;
  let tax = 0;

  const bands = [
    [2200000, 0.15],
    [6800000, 0.18],
    [4000000, 0.21],
    [12000000, 0.23],
  ];

  for (const [bandLimit, rate] of bands) {
    if (remaining <= 0) break;
    const taxableInBand = Math.min(remaining, bandLimit);
    tax += taxableInBand * rate;
    remaining -= taxableInBand;
  }

  if (remaining > 0) tax += remaining * 0.25;
  return tax;
};

const PayeCalculator = () => {
  // gross annual income state
  const [grossInput, setGrossInput] = useState("");
  // deductions input states
  const [nhfInput, setNhfInput] = useState("0");
  const [nhisInput, setNhisInput] = useState("0");
  const [pensionInput, setPensionInput] = useState("0");
  const [loanInterestInput, setLoanInterestInput] = useState("0");
  const [lifeInsuranceInput, setLifeInsuranceInput] = useState("0");
  const [other, setOther] = useState("0");
  // tax result state
  const [annualTax, setAnnualTax] = useState(0);

  // display taxable income
  const [displayTaxableIncome, setDisplayTaxableIncome] = useState("");
  // display monthly income
  const [monthlyIncome, setMonthlyIncome] = useState("");
  // monthly payetax
  // const [monthlyTax, setMonthlyTax] = useState("");

  // rent (20 percent of rent is subracted from the gross annual income)
  const [rent, setRent] = useState("0");

  // error display
  const [error, setError] = useState("");

  // loading state
  const [isCalculating, setIsCalculating] = useState(false);

  // taxable income function
  const handleSubmit = async () => {
    setIsCalculating(true);
    setError("");
    setAnnualTax(0);

    const grossIncome = parseFormattedNumber(grossInput);

    if (!grossInput.trim()) {
      setDisplayTaxableIncome(0);
      setMonthlyIncome(0);
      setError("Please Enter your Annual Gross Income.");
      setIsCalculating(false);
      return;
    }

    if (grossIncome <= 800000) {
      setDisplayTaxableIncome(grossIncome);
      setMonthlyIncome((grossIncome / 12).toFixed(3));
      setError(
        "Your Income is not taxable. Your taxable income need to be above 800,000 to be taxed",
      );
      setIsCalculating(false);
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const deductions =
        parseFormattedNumber(nhfInput) +
        parseFormattedNumber(nhisInput) +
        parseFormattedNumber(loanInterestInput) +
        parseFormattedNumber(pensionInput) +
        parseFormattedNumber(other) +
        parseFormattedNumber(lifeInsuranceInput);

      const rentPercent = parseFormattedNumber(rent) / 5;
      const allDeductions = deductions + rentPercent;
      const taxableIncome = Math.max(grossIncome - allDeductions, 0);

      setDisplayTaxableIncome(taxableIncome.toFixed(3));
      setMonthlyIncome((grossIncome / 12).toFixed(3));
      setAnnualTax(calculateAnnualPaye(taxableIncome));

      if (allDeductions > 0.3 * grossIncome) {
        setError(
          "Note: Your deductions are currently more than 30% of your Gross Income. Please review them.",
        );
      }
    } catch (err) {
      setDisplayTaxableIncome(0);
      setMonthlyIncome(0);
      setAnnualTax(0);
      setError("Failed to calculate your PAYE tax: " + err.message);
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 p-10 text-white shadow-2xl shadow-slate-900/30">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                PAYE tax calculator
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Personal Income Tax Calculator
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Calculate your PAYE liability in seconds using the current
                Nigerian tax rules. Add deductions such as pension, NHF, NHIS,
                rent, insurance, and other contributions to get a clearer
                picture of your taxable income.
              </p>
              <p className="mt-6 rounded-3xl border border-slate-700 bg-slate-950/80 px-5 py-4 text-sm leading-6 text-slate-300 shadow-inner">
                Note: Income below ₦800,000 is not taxable. Total deductions
                should generally remain below 30% of gross income for
                compliance.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                to="/note"
                className="inline-flex rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
              >
                View Sales Notes
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.45fr_0.95fr]">
          <section className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/80">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Input details
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                  Enter your income and deductions
                </h2>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-3xl bg-slate-50 p-6">
                <label
                  className="mb-3 block text-sm font-medium text-slate-700"
                  htmlFor="grossAnnualIncome"
                >
                  Annual gross income (₦)
                </label>
                <input
                  id="grossAnnualIncome"
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter annual gross income"
                  value={grossInput}
                  onChange={(e) =>
                    setGrossInput(formatDigitsWithCommas(e.target.value))
                  }
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="nhf"
                  >
                    NHF contribution
                  </label>
                  <input
                    id="nhf"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={nhfInput}
                    onChange={(e) =>
                      setNhfInput(formatDigitsWithCommas(e.target.value))
                    }
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="nhis"
                  >
                    NHIS contribution
                  </label>
                  <input
                    id="nhis"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={nhisInput}
                    onChange={(e) =>
                      setNhisInput(formatDigitsWithCommas(e.target.value))
                    }
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="pension"
                  >
                    Pension contribution
                  </label>
                  <input
                    id="pension"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={pensionInput}
                    onChange={(e) =>
                      setPensionInput(formatDigitsWithCommas(e.target.value))
                    }
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="interest"
                  >
                    Loan interest
                  </label>
                  <input
                    id="interest"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={loanInterestInput}
                    onChange={(e) =>
                      setLoanInterestInput(
                        formatDigitsWithCommas(e.target.value),
                      )
                    }
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="insurance"
                  >
                    Life insurance
                  </label>
                  <input
                    id="insurance"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={lifeInsuranceInput}
                    onChange={(e) =>
                      setLifeInsuranceInput(
                        formatDigitsWithCommas(e.target.value),
                      )
                    }
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="rent"
                  >
                    Annual rent
                  </label>
                  <input
                    id="rent"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={rent}
                    onChange={(e) =>
                      setRent(formatDigitsWithCommas(e.target.value))
                    }
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="rounded-3xl bg-slate-50 p-5">
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="other"
                >
                  Other deductions
                </label>
                <input
                  id="other"
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={other}
                  onChange={(e) =>
                    setOther(formatDigitsWithCommas(e.target.value))
                  }
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm leading-6 text-slate-600">
                  Total eligible deductions should be supported by valid
                  documentation and ideally kept below 30% of your gross income.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isCalculating}
                className="w-full rounded-3xl cursor-pointer bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-xl shadow-blue-500/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"
              >
                {isCalculating
                  ? "Calculating personal income tax..."
                  : "Calculate personal income tax"}
              </button>

              {error && (
                <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
                  {error}
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/20">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                Results overview
              </p>
              <h2 className="mt-4 text-2xl font-semibold">Your PAYE summary</h2>
              <div className="mt-8 grid gap-4">
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Taxable income
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-400">
                    ₦ {formatMoney(displayTaxableIncome)}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Annual PAYE
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-rose-400">
                    ₦{formatMoney(annualTax)}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Monthly PAYE
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-rose-400">
                    ₦{formatMoney(annualTax / 12)}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Monthly income
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-400">
                    ₦ {formatMoney(monthlyIncome)}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/80">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Quick tips
              </p>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  Keep your deductions accurate to avoid overstating your
                  taxable income.
                </li>
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  The first ₦800,000 of your taxable income is not subject to
                  PAYE.
                </li>
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  If deductions exceed 30% of gross income, review them for
                  compliance.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PayeCalculator;
