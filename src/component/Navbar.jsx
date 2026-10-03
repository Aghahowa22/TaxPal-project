import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Landmark, Menu, X, User, LogOut, AlertTriangle } from "lucide-react";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [click, setClick] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setShowLogoutModal(false);
      navigate("/login");
    } catch (error) {
      console.error("failed to logout", error);
    }
  };

  const handleClick = () => {
    setClick((prev) => !prev);
  };

  const navLinks = [
    { label: "About", to: "/about" },
    { label: "Features", to: "/features" },
    { label: "Pricing", to: "/pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-slate-900">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 ring-1 ring-blue-200">
            <Landmark className="h-5 w-5 text-blue-600" />
          </div>
          <div className="text-xl font-bold tracking-tight">
            <span>Tax</span>
            <span className="text-blue-600">PaL</span>
          </div>
        </Link>

        {!currentUser ? (
          <>
            <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
              {navLinks.map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="transition hover:text-slate-900"
                >
                  {label}
                </Link>
              ))}
              <Link to="/login" className="transition hover:text-slate-900">
                Sign in
              </Link>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/signup"
                className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              >
                Start free
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Get started
              </Link>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 md:hidden cursor-pointer"
              onClick={handleClick}
            >
              {click ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {click && (
              <div className="absolute inset-x-4 top-[72px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:hidden">
                <div className="flex flex-col gap-2">
                  {navLinks.map(({ label, to }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={handleClick}
                      className="rounded-xl px-3 py-2 text-base font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      {label}
                    </Link>
                  ))}
                  <Link
                    to="/login"
                    onClick={handleClick}
                    className="rounded-xl px-3 py-2 text-base font-medium text-slate-700 transition hover:bg-slate-100 cursor-pointer"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/signup"
                    onClick={handleClick}
                    className="mt-2 rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white cursor-pointer"
                  >
                    Get started today
                  </Link>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 md:flex">
              <User className="h-4 w-4" />
              <span className="max-w-[180px] truncate">
                {currentUser.email}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowLogoutModal(true)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        )}
      </nav>

      {showLogoutModal && (
        <div className="fixed top-18 right-0  z-[60] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <AlertTriangle className="h-6 w-6" />
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900">
                  Log out of your account?
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You’ll need to sign in again to access your account and saved
                  information.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500 cursor-pointer"
              >
                Confirm logout
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
