import React, { useState } from "react";
import aboutPhoto1 from "../assets/theNigeriaTaxReforms.avif";
import Footer from "../component/Footer";

const About = () => {
  return (
    <div>
      <div className="container mx-auto px-4 py-5">
        <div>
          <div className="lg:flex justify-center items-center gap-10">
            <div>
              <h1 className="text-4xl font-bold text-center  lg:text-7xl text-pretty text-slate-800 sm:text-5xl ">
                The Nigerian Tax Reform Acts
              </h1>
              <p className="text-md text-center md:text-lg font-normal py-4 text-slate-600">
                Top changes you need to know and top things to do
              </p>
            </div>
            <img
              src={aboutPhoto1}
              className="lg:w-180 lg:h-100 rounded-lg"
              alt=""
            />
          </div>

          <div>
            <h1 className="text-4xl text-center py-10 lg:text-4xl text-pretty text-orange-600 sm:text-4xl ">
              Overview for the Tax Reform Acts
            </h1>
            <p>
              On June 26, 2025, the President of Nigeria signed four new tax
              reform bills into law, which are considered the most significant
              overhaul of the country’s tax structure since 1999. The reforms
              are intended to streamline tax administration, boost tax
              compliance, and align with global standards. The new laws also
              replace and consolidate over a dozen existing federal tax laws,
              including the Personal Income Tax Act (PITA), into a single
              statute.
            </p>
            <p>The four landmark legislations are:</p>

            <li>Nigeria Tax Act 2025</li>
            <li>Nigeria Tax Administration Act 2025</li>
            <li>Nigeria Revenue Service Act 2025</li>
            <li>Joint Revenue Board Act 2025</li>

            <h1 className="text-4xl text-center py-10 lg:text-4xl text-pretty text-orange-600 sm:text-4xl ">
              Changes to Personal Income Tax (Effective January 1, 2026)
            </h1>
            <p>
              A new progressive tax structure for individual income taxes will
              be implemented starting January 1, 2026. The new progressive tax
              regime provides significant relief to low-income earners, while
              higher-income earners will be taxed at a higher rate. The new
              rates are lower for middle-income earners compared to the previous
              rates.
            </p>

            <li>
              A full tax exemption has been introduced for minimum wage earners
              with an annual income of less than or equal to N800,000.
            </li>
            <li>
              The Consolidated Relief Allowance (CRA) has been completely
              abolished.
            </li>
            <li>
              A new Rent Relief system has been introduced in its place,
              calculated as the lower of NGN500,000 or 20% of the annual rent
              paid by an individual. This replaces the previous CRA, which for
              many taxpayers may result in a lower relief value.
            </li>
            <li>
              The exemption threshold for compensation for loss of employment
              will increase from{" "}
              <span className="font-extrabold">
                NGN10,000,000 to NGN50,000,000.
              </span>
            </li>
            <li>
              Capital Gains Tax for individuals will now be taxed at the
              applicable progressive income tax rate based on the individual’s
              income brackets.
            </li>
            <p>The new annual income tax rates are as follows:</p>
          </div>
         

          <div className="table1 py-5">
            <div className="flex flex-col">
              <div className="overflow-x-auto sm:mx-0.5 lg:mx-0.5">
                <div className="py-2 inline-block min-w-full sm:px-6 lg:px-8">
                  <div className="overflow-hidden">
                    <table className="min-w-full">
                      <thead className="bg-white border-b">
                        <tr>
                          <th
                            scope="col"
                            className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
                          >
                            #
                          </th>
                          <th
                            scope="col"
                            className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
                          >
                            Annual Income Bracket (₦)
                          </th>
                          <th
                            scope="col"
                            className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
                          >
                            Tax Rate (%)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-gray-100 border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            1
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            800,000
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            @ 0%
                          </td>
                        </tr>
                        <tr className="bg-white border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            2
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            2,200,000
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            @ 15%
                          </td>
                        </tr>
                        <tr className="bg-gray-100 border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            3
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            9,000,000
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            @18%
                          </td>
                        </tr>
                        <tr className="bg-white border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            4
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            13,000,000
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            @ 21%
                          </td>
                        </tr>
                        <tr className="bg-white border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            5
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            25,000,000
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            @ 23%
                          </td>
                        </tr>
                        <tr className="bg-white border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            6
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            Above 50,000,000
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            @ 25%
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-4xl text-center py-10 lg:text-4xl text-pretty text-orange-600 sm:text-4xl ">
              Corporate Tax Changes (Effective April 1, 2026)
            </h1>

            <li>The minimum tax has been abolished.</li>
            <li>
              A global minimum tax rate of 15% for multinational firms has been
              introduced, aligning with the OECD’s Pillar II framework.
            </li>
            <li>
              The Capital Gains Tax for companies has been increased from 10% to
              30%.
            </li>
            <li>
              A new Development Levy of 4% on assessable profits replaces
              multiple other levies, such as the Tertiary Education Tax and the
              Police Trust Fund levy.
            </li>
            <li>
              The exemption threshold for small businesses has been raised.
              Small companies are now defined as those with an annual turnover
              of N100 million or less and total fixed assets not exceeding N250
              million, and are exempt from Companies Income Tax, Capital Gains
              Tax, and the new Development Levy.
            </li>
          </div>
          <h1 className="text-4xl text-center py-10 lg:text-4xl text-pretty text-orange-600 sm:text-4xl ">
            Implementation Timeline
          </h1>
          

          <div className="table2 ">
            <div className="flex flex-col">
              <div className="overflow-x-auto sm:mx-0.5 lg:mx-0.5">
                <div className="py-2 inline-block min-w-full sm:px-6 lg:px-8">
                  <div className="overflow-hidden">
                    <table className="min-w-full">
                      <thead className="bg-white border-b">
                        <tr>
                          <th
                            scope="col"
                            className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
                          >
                            #
                          </th>
                          <th
                            scope="col"
                            className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
                          >
                            Reform Areas
                          </th>
                          <th
                            scope="col"
                            className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
                          >
                            Effective Date
                          </th>
                          
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-gray-100 border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            1
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            Personal Income Tax (PAYE)
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            January 1, 2026
                          </td>
                          
                        </tr>
                        <tr className="bg-white border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            2
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            Co Operate Tax
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            April 1, 2026
                          </td>
                         
                        </tr>
                        <tr className="bg-gray-100 border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            3
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            New Revenue Service
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            July 1, 2026
                          </td>
                         
                        </tr>
                        <tr className="bg-white border-b">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            4
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            Digital Tax System
                          </td>
                          <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                            October 1, 2026
                          </td>
                          
                        </tr>
                     
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="py-10">
            We recommend that all relevant parties become familiar with these
            new rates and the tax structure as the effective dates approach. If
            you require additional support, please contact your Mercans’
            services delivery team.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
