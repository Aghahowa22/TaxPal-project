import React from 'react'
import { Link } from 'react-router-dom';
import { Landmark } from 'lucide-react';
import cardPhoto1 from '../assets/close-meeting.jpg'
import cardPhoto2 from '../assets/team-meeting.jpg'


const MidHero = () => {
  return (
    <div>
      <section className=" py-32 ">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center gap-4 md:gap-6">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
              Accounting/Tax
            </div>
            <h1 className="max-w-2xl text-center text-3xl font-light md:text-5xl">
              Loved by businesses worldwide.
            </h1>
            <p className='text-center'>
              Our software is so simple that people can’t help but fall in love
              with it. Simplicity is easy when you just skip tons of
              mission-critical features.
            </p>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-6 md:flex-row lg:mt-20 lg:gap-10">
            <div className="rounded-lg border border-gray-300 bg-card text-card-foreground shadow-sm group p-6">
              <Link
                to="/signup"
                className="items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-white hover:bg-zinc-100 hover:text-zinc-800 h-10 px-4 py-2 ml-auto hidden w-fit cursor-pointer transition-all duration-200 group-hover:opacity-100 md:flex lg:tranzinc-y-2 lg:opacity-0 lg:group-hover:tranzinc-y-0"
              >
                Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-chevron-right ml-1 h-4"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </Link>
              <div className="mt-6 flex gap-4">
                <p className="text-lg font-light lg:text-2xl">
                  Stay on top of things with always up-tp-date reporting
                  features.
                </p>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-white hover:bg-zinc-100 hover:text-zinc-800 h-10 w-10 shrink-0 cursor-pointer md:hidden"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-chevron-right h-4"
                  >
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </Link>
              </div>
              <div className="mt-10 flex items-center justify-between">
                <div className="flex items-center ">
                  <Link to="/" className="flex text-2xl ">
                    <Landmark className="h-8 w-10  text-blue-600 " />
                    <div className="flex items-center">
                      <span className="font-bold">Tax</span>
                      <span className="text-blue-600 font-extrabold">PaL</span>
                    </div>
                  </Link>
                </div>
                <img src={cardPhoto1} alt="" className="h-20 rounded-lg" />
              </div>
            </div>
            <div className="rounded-lg border border-gray-300 bg-card text-card-foreground shadow-sm group p-6">
              <Link
                to="/signup"
                className="items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-white hover:bg-zinc-100 hover:text-zinc-800 h-10 px-4 py-2 ml-auto hidden w-fit cursor-pointer transition-all duration-200 group-hover:opacity-100 md:flex lg:tranzinc-y-2 lg:opacity-0 lg:group-hover:tranzinc-y-0"
              >
                Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-chevron-right ml-1 h-4"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </Link>
              <div className="mt-6 flex gap-4">
                <p className="text-lg font-light lg:text-2xl">
                  Never lose track of what's in stock with accurate inventory
                  tracking
                </p>
                <a
                  href="#"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-white hover:bg-zinc-100 hover:text-zinc-800 h-10 w-10 shrink-0 cursor-pointer md:hidden"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-chevron-right h-4"
                  >
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </a>
              </div>
              <div className="mt-10 flex items-center justify-between">
                <div className="flex items-center ">
                  <Link to="/" className="flex text-2xl ">
                    <Landmark className="h-8 w-10  text-blue-600 " />
                    <div className="flex items-center">
                      <span className="font-bold">Tax</span>
                      <span className="text-blue-600 font-extrabold">PaL</span>
                    </div>
                  </Link>
                </div>
                <img src={cardPhoto2} alt="" className="h-20 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MidHero