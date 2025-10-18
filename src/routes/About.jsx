import React, { useState } from "react";
import aboutPhoto1 from '../assets/theNigeriaTaxReforms.avif'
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
          <div className="py-4 ">
            <table className="">
              <caption>The New Tax Table from January 2026</caption>
              <thead className="">
                <tr className="">
                  <th className="">Annunal Income Bracket (₦)</th>
                  <th>Tax rate (%)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>800,000</td>
                  <td>@0%</td>
                </tr>
                <tr>
                  <td>2,200,000</td>
                  <td>@15%</td>
                </tr>
                <tr>
                  <td>9,000,000</td>
                  <td>@18%</td>
                </tr>
                <tr>
                  <td>13,000,000</td>
                  <td>@21%</td>
                </tr>
                <tr>
                  <td>25,000,000</td>
                  <td>@23%</td>
                </tr>
                <tr>
                  <td>Above 50,000,000</td>
                  <td>@25%</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="3">Data from Fall 2025 semester.</td>
                </tr>
              </tfoot>
            </table>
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
          <div className="table2 py-4">
            <table>
              <caption>Reform Areas from Janunary 2026</caption>
              <thead>
                <tr>
                  <th>Reform Areas</th>
                  <th>Effective Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Personal Income (PAYE)</td>
                  <td>January 1, 2026</td>
                </tr>
                <tr>
                  <td>Co Operate Tax Changes</td>
                  <td>April 1, 2026</td>
                </tr>
                <tr>
                  <td>New Revenue Servie</td>
                  <td>July 1, 2026</td>
                </tr>
                <tr>
                  <td>Digital Tax System</td>
                  <td>October 1, 2026</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <p>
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
