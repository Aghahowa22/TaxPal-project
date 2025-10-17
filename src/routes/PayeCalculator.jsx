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
  const [ninethTax, setNinethTax] = useState("");
  const [tenthTax, setTenthTax] = useState("");

  // display taxable income
  const [displayTaxableIncome, setDisplayTaxableIncome] = useState("");
  // display monthly income
  const [monthlyIncome, setMonthlyIncome] = useState("");
  // monthly payetax
  const [monthlyTax, setMonthlyTax] = useState("");

  // rent (20 percent of rent is subracted from the gross annual income)
  const [rent, setRent] = useState("0");

  // error display
  const [error, setError] = useState("");

  // taxable income function
  const handleSubmit = () => {
    setError("");

    if (!grossInput.trim()) {
      setError("Please Enter your Annual Gross Income");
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
    <div>
      <div className=" ">
        <Link
          className="bg-blue-600 px-6 py-2 text-amber-50 rounded-lg hover:opacity-85"
          to="/note"
        >
          Sales Notes
        </Link>
      </div>
      <div>
        <div className="py-10">
          <div>
            <h1 className="text-4xl font-medium text-center">
              Personal Income Tax Calculator
            </h1>
            <p className="text-center py-2">
              This personal income tax calculator simulates the tax rates you'd
              be subject to under our proposed Nigeria Tax bill, as well as the
              current tax rates as stipulated by law, allowing you to compare
              and understand the potential impact on your income.
            </p>
            <h3 className="font-bold py-2 text-center">
              Note: Your actual tax payable may be less subject to tax
              deductible contributions such as pension and National Housing
              Fund.
            </h3>
          </div>

          <div>
            <h1 className="text-xl font-bold text-center">
              PAYE Tax Calculator Under The New Tax Law
            </h1>
            <p className="text-xl font-bold text-center py-2"></p>

            <div className="flex justify-center items-center">
              <div className=" border-blue-600 border-2 p-5 rounded-lg">
                <p className="font-extrabold text-2xl text-center py-2">
                  Basic information
                </p>
                <div className="w-full h-1  bg-blue-600 my-2"></div>
                <div>
                  <label htmlFor="grossAnnualIncome"></label>
                  <p className="font-extrabold "> Gross Annual Income (₦):</p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="grossAnnualIncome"
                    placeholder="Enter Your Annual Gross Income"
                    value={grossInput}
                    onChange={(e) => {
                      setGrossInput(e.target.value);
                    }}
                  />
                </div>

                <p className="font-extrabold py-2">
                  Additional Deductions (Optional)
                </p>
                <div className="w-full h-1  bg-blue-600 my-2"></div>

                <p className="text-md py-1">
                  Note: Your total deductions must not be more than 30 percent
                  of your Gross income and you must show proof with documents
                  that you have been deducted.
                </p>

                <p className="text-md">
                  Note: You are not taxbale if your Gross is less than and equals 800,000 annually
                  and your first 800,000 after deductions is not taxable.
                </p>

                <p className="text-md text-red-700">
                  Note: Negative values or numbers are false or artificial and should not be considered.
                </p>
                <div>
                  <label htmlFor="nhf"></label>
                  <p className="font-extrabold py-2">
                    NHF Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="nhf"
                    placeholder="0"
                    value={nhfInput}
                    onChange={(e) => {
                      setNhfInput(e.target.value);
                    }}
                  />

                  <label htmlFor="nhis"></label>
                  <p className="font-extrabold py-2">
                    NHIS Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="nhis"
                    placeholder="0"
                    value={nhisInput}
                    onChange={(e) => {
                      setNhisInput(e.target.value);
                    }}
                  />

                  <label htmlFor="pension"></label>
                  <p className="font-extrabold py-2">
                    Pension Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="pension"
                    placeholder="0"
                    value={pensionInput}
                    onChange={(e) => {
                      setPensionInput(e.target.value);
                    }}
                  />
                  
                  <label htmlFor="interest"></label>
                  <p className="font-extrabold py-2">
                    Interest on Loan for Owner Occupied House (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="interest"
                    placeholder="0"
                    value={loanInterestInput}
                    onChange={(e) => {
                      setLoanInterestInput(e.target.value);
                    }}
                  />

                  
                  <label htmlFor="insurance"></label>
                  <p className="font-extrabold py-2">
                    Life Insurance Premium (You & Spouse) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="insurance"
                    placeholder="0"
                    value={lifeInsuranceInput}
                    onChange={(e) => {
                      setLifeInsuranceInput(e.target.value);
                    }}
                  />
                  

                  <label htmlFor="rent"></label>
                  <p className="font-extrabold py-2">Annual Rent (₦):</p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="rent"
                    placeholder="0"
                    value={rent}
                    onChange={(e) => {
                      setRent(e.target.value);
                    }}
                  />
                  

                  <label htmlFor="other"></label>
                  <p className="font-extrabold py-2">Any other (₦):</p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    id="other"
                    placeholder="0"
                    value={other}
                    onChange={(e) => {
                      setOther(e.target.value);
                    }}
                  />

                  <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 text-white py-2
                    rounded-md hover:bg-blue-700 transition-colors focus:outline-none
                    focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50
                    disabled:cursor-not-allowed mt-4 cursor-pointer"
                  >
                    Calculate Personal Income Tax
                  </button>

                  <div className="py-4">
                    {error && (
                      <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm text-center">
                        {error}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className=" mt-10 grid justify-center items-center gap-4 lg:grid-cols-4 lg:space-x-2 md:grid-cols-2 md:gap-3 grid-rows-1 py-4">
              <div>
                <h1 className="text-xl font-bold text-center">
                  TAXABLE INCOME
                </h1>
                <p className="font-black text-center text-green-700">
                  ₦ {(displayTaxableIncome / 1).toFixed(3)}
                </p>
              </div>
              <div>
                <h1 className="text-xl font-bold text-center">
                  PAYE TAX ANNUALLY
                </h1>
                <p className="text-[12px] text-center">
                  (You owe the Government Annualy):
                </p>
                <p className="text-center font-bold text-red-700">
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
                <p></p>
              </div>
              <div>
                <h1 className="text-xl font-bold text-center">
                  PAYE TAX MONTHLY
                </h1>
                <p className="text-[12px] text-center">
                  (You owe the Government Monthly):
                </p>
                <p className="text-center font-bold text-red-700">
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
              <div>
                <h1 className="text-xl font-bold text-center">
                  YOUR MONTHLY INCOME
                </h1>
                <p className="text-center font-black text-green-700">
                  ₦ {(monthlyIncome / 1).toFixed(3)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayeCalculator;
