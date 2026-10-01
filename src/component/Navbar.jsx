import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Landmark, Menu, X, User, LogOut } from "lucide-react";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("failed to logout", error);
    }
  };

  const [click, setCLick] = useState(false);

  const handleClick = () => {
    setCLick(!click);
  };

  const content = (
    <>
      <div
        onClick={handleClick}
        className="z-50 md:hidden block absolute top-16 w-full h-screen right-0 left-0 bg-blue-800 transition "
      >
        <ul className="text-center text-xl p-20 ">
          <Link to="/about">
            {" "}
            <li className="my-0 py-4 text-amber-50 border-b border-blue-800 hover:bg-blue-900">
              About
            </li>
          </Link>
          <Link to="/features">
            <li className="my-0 py-4 text-amber-50 border-b border-blue-800 hover:bg-blue-900">
              Features
            </li>
          </Link>
          <Link to="/pricing">
            <li className="my-0 py-4  text-amber-50 border-b border-blue-800 hover:bg-blue-900">
              Pricing
            </li>
          </Link>

          <Link to="/login">
            <li className="my-0 py-4  text-amber-50 border-b border-blue-800 hover:bg-blue-900">
              Sign in
            </li>
          </Link>
          <Link to="/signup">
            <li className="my-4 py-4 bg-amber-50 text-blue-600 rounded-full hover:opacity-85">
              Get started today
            </li>
          </Link>
        </ul>
      </div>
    </>
  );
  return (
    <nav>
      <div>
        <div className="h-10vh bg-sky-100 flex justify-between px-5 lg:px-20 py-4 ">
          <div className="flex items-center ">
            <Link to="/" className="flex text-2xl ">
              <Landmark className="h-8 w-10  text-blue-600 " />
              <div className="flex items-center">
                <span className="font-bold">Tax</span>
                <span className="text-blue-600 font-extrabold">PaL</span>
              </div>
            </Link>
          </div>

          {currentUser ? (
            <>
              <div className="flex space-x-4">
                <div className="flex items-center text-sm text-gray-600">
                  <User className="h-4 w-4 mr-1" />
                  <span className="hidden md:inline">{currentUser.email}</span>
                </div>
                <button
                  className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
                  onClick={handleLogout}
                >
                  <LogOut />
                  <span>Log out</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="lg:flex  md:flex  items-center justify-end  font-normal hidden">
                <div className="">
                  <ul className="flex items-center gap-8 lg:mr-10 md:mr-10 mr-16 ">
                    <Link to="/about">
                      <li>About</li>
                    </Link>
                    <Link to="/features">
                      <li>Features</li>
                    </Link>
                    <Link to="/pricing">
                      <li>Pricing</li>
                    </Link>

                    <Link to="/login">
                      <li>Sign in</li>
                    </Link>
                    <Link
                      to="/signup"
                      className=" bg-blue-600 p-3 text-amber-50 rounded-full hover:opacity-85"
                    >
                      <li>Get started today</li>
                    </Link>
                  </ul>
                </div>
              </div>

              <div className="md:hidden">{click && content}</div>

              <button
                className="block md:hidden  transition cursor-pointer"
                onClick={handleClick}
              >
                {click ? <X /> : <Menu />}
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
