import React, { useState } from "react";
import { Link } from "react-router-dom";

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
  // tax bracket states
  const [firstTax, setFirstTax] = useState("");
  const [secondTax, setSecondTax] = useState("");
  const [thirdTax, setThirdTax] = useState("");
  const [fourthTax, setFourthTax] = useState("");
  const [fifthTax, setFifthTax] = useState("");
  const [sixthTax, setSixthTax] = useState("");
  const [seventhTax, setSeventhTax] = useState("");
  const [eightTax, setEightTax] = useState("");
  // const [ninethTax, setNinethTax] = useState("");
  // const [tenthTax, setTenthTax] = useState("");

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

  // taxable income function
  const handleSubmit = () => {
    setError("");

    if (!grossInput.trim()) {
      setError("Please Enter your Annual Gross Income.");
    }
    if (parseFloat(grossInput) <= 800000) {
      setError(
        "Your Income is not taxable. Your taxable income need to be above 800,000 to be taxed"
      );
    }

    try {
      if (
        !nhfInput ||
        !nhisInput ||
        !pensionInput ||
        !lifeInsuranceInput ||
        !loanInterestInput ||
        !rent ||
        !other
      ) {
        setDisplayTaxableIncome(grossInput);
        // displaying monthly income
        const monthlySalary = parseFloat(grossInput) / 12;
        setMonthlyIncome(monthlySalary.toFixed(3));
      } else {
        const deductions =
          parseFloat(nhfInput) +
          parseFloat(nhisInput) +
          parseFloat(loanInterestInput) +
          parseFloat(pensionInput) +
          parseFloat(other) +
          parseFloat(lifeInsuranceInput);
        // 20 percnt of the rent is subtracted from the gross income
        const rentPercent = rent / 5;
        const allDeductions = deductions + rentPercent;
        const taxableIncome = parseFloat(grossInput) - allDeductions;
        if (allDeductions > 0.3 * parseFloat(grossInput)) {
          setError(
            "Note: Your dedcutions are currently more than 30% of your Gross Income please check your deductions or reduce them for you are violating the tax law"
          );
        }
        setDisplayTaxableIncome(taxableIncome.toFixed(3));
        // display all tax range using conditional statement
        const newTaxableIncome = taxableIncome - 800000;
        // first tax deduction bracket range 220000 and below after subtractiong 800,000 @15 percent

        if (newTaxableIncome <= 2200000) {
          const secondTaxableIncome = 0.15 * newTaxableIncome;
          setFirstTax(secondTaxableIncome);
        }
        // second tax deduction bracket range 9,000,000 and below @18 percent
        if (newTaxableIncome <= 9000000) {
          const thirdTaxableIncome = newTaxableIncome - 2200000;
          const fourthTaxableIncome = 0.18 * thirdTaxableIncome;
          const constantValue1 = 0.15 * 2200000;
          const finalTaxableIncome = constantValue1 + fourthTaxableIncome;
          setSecondTax(finalTaxableIncome);
        }
        // third tax deductin brracket range 13000000 and below @21 percent

        if (newTaxableIncome < 13000000) {
          const range13TaxableIncome = newTaxableIncome - 2200000;
          if (range13TaxableIncome > 9000000) {
            const range13TaxableIncome2 = range13TaxableIncome - 9000000;
            const range13TaxableIncome3 = 0.21 * range13TaxableIncome2;
            const konstant11 = 0.18 * 9000000;
            const konstant22 = 0.15 * 2200000;
            const totalRange13TaxableIncome =
              range13TaxableIncome3 + konstant11 + konstant22;
            setThirdTax(totalRange13TaxableIncome);
          }
          if (range13TaxableIncome < 9000000) {
            const range13TaxableIncome4 = 0.18 * range13TaxableIncome;
            const konstant33 = 0.15 * 2200000;
            const totalRange13TaxableIncome2 =
              range13TaxableIncome4 + konstant33;
            setFourthTax(totalRange13TaxableIncome2);
          }
        }
        // fourth tax deduction bracket range 25000000 and below @23 percent

        if (newTaxableIncome < 25000000) {
          const bossman = newTaxableIncome - 2200000;
          const realbossman = bossman - 9000000;
          if (realbossman > 13000000) {
            const badgirl = realbossman - 13000000;
            const badboy = 0.23 * badgirl;
            const normalValue111 = 0.15 * 2200000;
            const normalValue222 = 0.18 * 9000000;
            const normalValue333 = 0.21 * 13000000;
            const totalbadpeople =
              badboy + normalValue111 + normalValue222 + normalValue333;
            setFifthTax(totalbadpeople);
          }
          if (realbossman <= 13000000) {
            const cinemaHouse = 0.21 * realbossman;
            const konsant1aa = 0.18 * 9000000;
            const konstant2bb = 0.15 * 2200000;
            const totalCinemaHouse = cinemaHouse + konsant1aa + konstant2bb;
            setSixthTax(totalCinemaHouse);
          }
        }
        // fifth tax deduction bracket range 25000000 and above @25 percent
        if (newTaxableIncome >= 25000000) {
          const badbelle = newTaxableIncome - 2200000;
          const myoga = badbelle - 9000000;
          const chief = myoga - 13000000;
          if (chief > 25000000) {
            const churchbus = chief - 25000000;
            const hebrew = 0.25 * churchbus;
            const churchNormalValue1 = 0.15 * 2200000;
            const churchNormalValue2 = 0.18 * 9000000;
            const churchNormalValue3 = 0.21 * 13000000;
            const churchNormalValue4 = 0.23 * 25000000;
            const totalChurchItem =
              hebrew +
              churchNormalValue1 +
              churchNormalValue2 +
              churchNormalValue3 +
              churchNormalValue4;
            setSeventhTax(totalChurchItem);
          }
          if (chief <= 25000000) {
            const badguy = 0.23 * chief;
            const normalValue1 = 0.15 * 2200000;
            const normalValue2 = 0.18 * 9000000;
            const normalValue3 = 0.21 * 13000000;
            const totalNormalValue =
              badguy + normalValue1 + normalValue2 + normalValue3;
            setEightTax(totalNormalValue);
          }
        }

        // displaying monthly income
        const monthlySalary = parseFloat(grossInput) / 12;
        setMonthlyIncome(monthlySalary.toFixed(3));
      }
    } catch (err) {
      setError("Failed to calculate you paye Tax" + err.message);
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
                Calculate your PAYE liability in seconds using the current Nigerian tax rules.
                Add deductions such as pension, NHF, NHIS, rent, insurance, and other contributions to get a clearer picture of your taxable income.
              </p>
              <p className="mt-6 rounded-3xl border border-slate-700 bg-slate-950/80 px-5 py-4 text-sm leading-6 text-slate-300 shadow-inner">
                Note: Income below ₦800,000 is not taxable. Total deductions should generally remain below 30% of gross income for compliance.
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
                <label className="mb-3 block text-sm font-medium text-slate-700" htmlFor="grossAnnualIncome">
                  Annual gross income (₦)
                </label>
                <input
                  id="grossAnnualIncome"
                  type="number"
                  placeholder="Enter annual gross income"
                  value={grossInput}
                  onChange={(e) => setGrossInput(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="nhf">
                    NHF contribution
                  </label>
                  <input
                    id="nhf"
                    type="number"
                    placeholder="0"
                    value={nhfInput}
                    onChange={(e) => setNhfInput(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="nhis">
                    NHIS contribution
                  </label>
                  <input
                    id="nhis"
                    type="number"
                    placeholder="0"
                    value={nhisInput}
                    onChange={(e) => setNhisInput(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="pension">
                    Pension contribution
                  </label>
                  <input
                    id="pension"
                    type="number"
                    placeholder="0"
                    value={pensionInput}
                    onChange={(e) => setPensionInput(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="interest">
                    Loan interest
                  </label>
                  <input
                    id="interest"
                    type="number"
                    placeholder="0"
                    value={loanInterestInput}
                    onChange={(e) => setLoanInterestInput(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="insurance">
                    Life insurance
                  </label>
                  <input
                    id="insurance"
                    type="number"
                    placeholder="0"
                    value={lifeInsuranceInput}
                    onChange={(e) => setLifeInsuranceInput(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="rent">
                    Annual rent
                  </label>
                  <input
                    id="rent"
                    type="number"
                    placeholder="0"
                    value={rent}
                    onChange={(e) => setRent(e.target.value)}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="rounded-3xl bg-slate-50 p-5">
                <label className="block text-sm font-medium text-slate-700" htmlFor="other">
                  Other deductions
                </label>
                <input
                  id="other"
                  type="number"
                  placeholder="0"
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm leading-6 text-slate-600">
                  Total eligible deductions should be supported by valid documentation and ideally kept below 30% of your gross income.
                </p>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full rounded-3xl bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-xl shadow-blue-500/20 transition hover:bg-blue-700"
              >
                Calculate personal income tax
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
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Taxable income</p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-400">₦ {(displayTaxableIncome / 1).toFixed(3)}</p>
                </div>
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Annual PAYE</p>
                  <p className="mt-3 text-3xl font-semibold text-rose-400">
                    ₦
                    {(
                      firstTax / 1 ||
                      secondTax / 1 ||
                      thirdTax / 1 ||
                      fourthTax / 1 ||
                      fifthTax / 1 ||
                      sixthTax / 1 ||
                      seventhTax / 1 ||
                      eightTax / 1
                    ).toFixed(3)}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Monthly PAYE</p>
                  <p className="mt-3 text-3xl font-semibold text-rose-400">
                    ₦
                    {(
                      firstTax / 12 ||
                      secondTax / 12 ||
                      thirdTax / 12 ||
                      fourthTax / 12 ||
                      fifthTax / 12 ||
                      sixthTax / 12 ||
                      seventhTax / 12 ||
                      eightTax / 12
                    ).toFixed(3)}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900 px-5 py-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Monthly income</p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-400">₦ {(monthlyIncome / 1).toFixed(3)}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/80">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Quick tips
              </p>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  Keep your deductions accurate to avoid overstating your taxable income.
                </li>
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  The first ₦800,000 of your taxable income is not subject to PAYE.
                </li>
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  If deductions exceed 30% of gross income, review them for compliance.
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
