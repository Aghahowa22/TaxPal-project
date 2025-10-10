import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const PayeCalculator = () => {
  // gross annual icome
  const [grossInput, setGrossInput] = useState()
  // deductions in put
  const [nhfInput, setNhfInput] = useState('0')
  const [nhisInput, setNhisInput] = useState('0')
  const [pensionInput, setPensionInput] = useState('0')
  const [loanInterestInput, setLoanInterestInput] = useState('0')
  const [lifeInsuranceInput, setLifeInsuranceInput] = useState('0')

  // display taxable income
  const [displayTaxbleIncome, setDisplayTaxableIncome] = useState('')
  // display monthly income
  const [monthlyIncome, setMonthlyIncome] = useState('')

  // rent (20 percent of rent is subracted from the gross annual income)
  const [rent, setRent] = useState('0')

  // error display
  const [error, setError] = useState('')
  // loading display
  const [loading, setLoading] = useState('')

  // taxable income function
  const handleSubmit = () => {
    setError('')

    if(!grossInput){
      setError('Please Enter your Annual Gross Income')

    }
    if(grossInput <= 800000){
      setError(
        "Your Income is not taxable. Your taxable income need to be above 800,000 to be taxed"
      );
    }
    
   

    try{
      setLoading(true)
      if(!nhfInput || !nhisInput || !pensionInput || !lifeInsuranceInput || !loanInterestInput || !rent){
        setDisplayTaxableIncome(grossInput);
        // displaying monthly income
        const monthlySalary = parseFloat(grossInput) / 12;
        setMonthlyIncome(monthlySalary.toFixed(3));

      }else{
        const deductions =
          parseFloat(nhfInput) +
          parseFloat(nhisInput) +
          parseFloat(loanInterestInput) +
          parseFloat(pensionInput) +
          parseFloat(lifeInsuranceInput);
        // 20 percnt of the rent is subtracted from the gross income
        const rentPercent = rent / 5;
        const allDeductions = deductions + rentPercent;
        const taxableIncome = parseFloat(grossInput) - allDeductions;
        if (allDeductions > 0.3 * parseFloat(grossInput)) {
          setError(
            "Note: Your dedcutions are currently more than 30% of your Gross Income please check your deductions or reduce them"
          );
        }
        setDisplayTaxableIncome(taxableIncome.toFixed(3));
        // displaying monthly income
        const monthlySalary = parseFloat(grossInput) / 12;
        setMonthlyIncome(monthlySalary.toFixed(3));
      }

    }catch(err){
      setError('Failed to calculate you paye Tax' + (err.message))
    }finally{
      setLoading(false);
    }



  }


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
                  <p className="font-extrabold "> Gross Annual Income (₦):</p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="Gross Annual income"
                    placeholder="Enter Your Gross Annual Income"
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

                <p className="text-md">
                  Note: your total deductions must not be more than 30 percent
                  of your Gross income and you must show proof with documents
                  that you have been deducted.
                </p>
                <div>
                  <p className="font-extrabold py-2">
                    NHF Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="NHF "
                    placeholder="0"
                    value={nhfInput}
                    onChange={(e) => {
                      setNhfInput(e.target.value);
                    }}
                  />

                  <p className="font-extrabold py-2">
                    NHIS Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="NHIS"
                    placeholder="0"
                    value={nhisInput}
                    onChange={(e) => {
                      setNhisInput(e.target.value);
                    }}
                  />

                  <p className="font-extrabold py-2">
                    Pension Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="Pension"
                    placeholder="0"
                    value={pensionInput}
                    onChange={(e) => {
                      setPensionInput(e.target.value);
                    }}
                  />

                  <p className="font-extrabold py-2">
                    Interest on Loan for Owner Occupied House (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="Interest on Loan"
                    placeholder="0"
                    value={loanInterestInput}
                    onChange={(e) => {
                      setLoanInterestInput(e.target.value);
                    }}
                  />

                  <p className="font-extrabold py-2">
                    Life Insurance Premium (You & Spouse) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="Life insurance"
                    placeholder="0"
                    value={lifeInsuranceInput}
                    onChange={(e) => {
                      setLifeInsuranceInput(e.target.value);
                    }}
                  />

                  <p className="font-extrabold py-2">Annual Rent (₦):</p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                    name="Annual rent"
                    placeholder="0"
                    value={rent}
                    onChange={(e) => {
                      setRent(e.target.value);
                    }}
                  />

                  <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 text-white py-2
                    rounded-md hover:bg-blue-700 transition-colors focus:outline-none
                    focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50
                    disabled:cursor-not-allowed mt-4 cursor-pointer"
                    disabled={loading}
                  >
                    Calculate Taxable Income
                  </button>

                  <div className="py-4">
                    {error && (
                      <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm">
                        {error}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className='flex justify-center items-center gap-6 py-4'>
              <div>
                <h1 className='text-xl font-bold'>Taxable Income </h1>
                <p className='text-center font-black'> {displayTaxbleIncome}</p>
              </div>
              <div>
                <h1 className='text-xl font-bold' >Monthly Income</h1>
                <p className='text-center font-black'>{monthlyIncome}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayeCalculator