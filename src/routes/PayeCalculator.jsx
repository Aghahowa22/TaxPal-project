import React from 'react'
import { Link } from 'react-router-dom';
import { MoveRight } from 'lucide-react';

const PayeCalculator = () => {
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
                    placeholder="Enter Your Gross Annual Income"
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
                  />

                  <p className="font-extrabold py-2">
                    NHIS Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                  />

                  <p className="font-extrabold py-2">
                    Pension Contribution (Annual) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                  />

                  <p className="font-extrabold py-2">
                    Interest on Loan for Owner Occupied House (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                  />

                  <p className="font-extrabold py-2">
                    Life Insurance Premium (You & Spouse) (₦):
                  </p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                  />

                  <p className="font-extrabold py-2">Annual Rent (₦):</p>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                    type="number"
                  />

                  <button
                    className="w-full bg-blue-600 text-white py-2
                      rounded-md hover:bg-blue-700 transition-colors focus:outline-none
                      focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50
                      disabled:cursor-not-allowed mt-4 cursor-pointer"
                  >
                    Calculate PAYE Tax
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayeCalculator