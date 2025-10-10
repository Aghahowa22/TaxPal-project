import React from 'react'
import { Link } from 'react-router-dom';
import { CircleCheckBig } from 'lucide-react';

const Pricing = () => {
  return (
    <div>
      <div className=" py-5">
        <div>
          <div className="w-full bg-[#151e3d] ">
            <div className="flex flex-col items-center">
              <h2 className="text-4xl text-center py-10 lg:text-4xl text-pretty text-amber-50 sm:text-4xl ">
                Simple pricing, for everyone.
              </h2>
              <p className="lg:py-5 text-amber-50 text-center">
                It doesn’t matter what size your business is, our software will
                work well for you.
              </p>
            </div>
            <div className="lg:flex justify-center md:grid  gap-10 py-10 text-amber-50">
              <div className="lg:max-w-[350px]  px-5">
                <h2 className="py-2 text-4xl">9$</h2>
                <h4 className="text-2xl py-2">Starter</h4>
                <p className="py-3">
                  Good for anyone who is self-employed and just getting started.
                </p>
                <div className="">
                  <Link
                    to="/signup"
                    className="w-full flex justify-center  border rounded-full p-2 hover:opacity-70 "
                  >
                    Get started
                  </Link>
                </div>

                <div className="grid gap-5 py-4">
                  <div className="flex items-center space-x-2">
                    <CircleCheckBig />
                    <p>Send 10 quotes and invoices</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CircleCheckBig />
                    <p>Connect up to two banks accounts</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CircleCheckBig />
                    <p>Track up to 15 expense per month</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CircleCheckBig />
                    <p>Manual payroll support</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CircleCheckBig />
                    <p>Export up to 3 reports</p>
                  </div>
                </div>
              </div>

              <div>
                <div className=" bg-blue-600 rounded-lg p-10 text-amber-50 ">
                  <h2 className="py-2 text-4xl">15$</h2>
                  <h4 className="text-2xl py-2">Small business</h4>
                  <p className="py-3">
                    Perfect for small/medium sized business.
                  </p>
                  <div className="">
                    <Link
                      to="/signup"
                      className="w-full flex justify-center  text-black rounded-full p-2 bg-amber-50 hover:opacity-80"
                    >
                      Get started
                    </Link>
                  </div>

                  <div className="grid gap-5 py-4 ">
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Send 25 quotes and invoices</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Connect up to 5 banks accounts</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Track up to 50 expense per month</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Automated payroll support</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Export up to 12 reports</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Bulk reconcile transactions</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Track in multiple currencies</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="px-5">
                  <h2 className="py-2 text-4xl">39$</h2>
                  <h4 className="text-2xl py-2">Enterprise</h4>
                  <p className="py-3">
                    For even the biggest enterprise companies.
                  </p>
                  <div>
                    <Link
                      to="/signup"
                      className="w-full flex justify-center border rounded-full p-2 hover:opacity-70 "
                    >
                      Get started
                    </Link>
                  </div>

                  <div className="grid gap-5 py-4">
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Send unlimited quotes and invoices</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Connect up to 15 banks accounts</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Track up to 200 expense per month</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Automated payroll support</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheckBig />
                      <p>Export up to 25 reports, including TPS</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing