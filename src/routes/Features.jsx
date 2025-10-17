import React from 'react'
import { useState } from 'react'
import payroll from '../assets/payroll.webp'
import expenses from '../assets/expenses.webp'
import vatreturns from '../assets/vat-returns.webp'
import reporting from '../assets/reporting.webp'
import Footer from '../component/Footer'
import MidHero from '../component/MidHero'

const Features = () => {

   const [imageClicked, setImageClicked] = useState({
     first: false,
     second: false,
     third: false,
     ground: true,
   });
   const onClickHandler = (order) => {
     const resetImages = {
       first: false,
       second: false,
       third: false,
       ground: false,
     };
     setImageClicked({
       ...resetImages,
       [order]: true,
     });
   };


  return (
    <div>
      <div className=" py-15 px-5 bg-linear-to-r from-blue-600 to-cyan-500 ">
        <div className="flex flex-col items-center">
          <h2 className="text-4xl text-amber-50 text-center lg:text-4xl text-pretty  sm:text-4xl ">
            Everything you need to run your books.
          </h2>
          <p className="lg:py-5 py-4 text-amber-50 text-center">
            Well everything you need if you arent that picky about minor details
            like tax compliance. .
          </p>
        </div>

        <div className="lg:flex gap-5 py-10 text-amber-50">
          <div className="space-y-2 py-3">
            <div
              onClick={() => onClickHandler("ground")}
              className="cursor-pointer hover:bg-[#f9f6f634] p-3 rounded-lg "
            >
              <h2 className="py-2 text-xl">Payroll</h2>
              <p>
                Keep track of everyone's salaries and weather or not they have
                been paid. Direct deposite not supported.
              </p>
            </div>

            <div
              onClick={() => onClickHandler("first")}
              className="cursor-pointer hover:bg-[#f9f6f634] p-3 rounded-lg"
            >
              <h2 className="py-2 text-xl">Claim expenses</h2>
              <p>
                All of your receipt organized into one place, as long as you
                dont mind typing in the data by hand.
              </p>
            </div>

            <div
              onClick={() => onClickHandler("second")}
              className="cursor-pointer hover:bg-[#f9f6f634] p-3 rounded-lg"
            >
              <h2 className="py-2 text-xl">Vat handling</h2>
              <p>
                We only sell our software to companies who dont deal with vat at
                all, so technically we do all the vat stuff they need.
              </p>
            </div>

            <div
              onClick={() => onClickHandler("third")}
              className="cursor-pointer hover:bg-[#f9f6f634] p-3 rounded-lg"
            >
              <h2 className="py-2 text-xl">Reporting</h2>
              <p>
                Easily export your data into Excel spreadsheet where you can do
                whatever you want with it.
              </p>
            </div>
          </div>

          <div className="max-w-[800px]">
            {imageClicked.ground && <img src={payroll} alt="ground" />}
            {imageClicked.first && <img src={expenses} alt="first" />}
            {imageClicked.second && <img src={vatreturns} alt="second" />}
            {imageClicked.third && <img src={reporting} alt="third" />}
          </div>
        </div>
      </div>
      <div>
        <MidHero />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Features