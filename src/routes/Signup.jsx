import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CaseUpper, Landmark, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/useAuth";
import SwiperHook from "../component/SwiperHook";
import Footer from "../component/Footer";

const Signup = () => {
  // name input states
  const [firstName, setFirsttName] = useState("");
  const [lastName, setLastName] = useState("");
  // email and password input state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // confrim password input state
  const [confirmPassword, setConfirmPassword] = useState("");
  // displayed errors states
  const [loading, setLoading] = useState();
  const [error, setError] = useState();
  // visible password states and functions
  const [showPassword, setShowPassword] = useState(false);
  const handleVisiblePassword = () => {
    setShowPassword(!showPassword);
  };
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const handleVisiblePasswordConfirm = () => {
    setShowPasswordConfirm(!showPasswordConfirm);
  };
  // imported states from AuthContext
  const { signup } = useAuth();
  const navigate = useNavigate();

  // form submit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return setError("Please fill all fields!");
    }

    if (password !== confirmPassword) {
      return setError("Passwords do not match!");
    }
    if (password.length < 8) {
      return setError("Password must be at least 8 characters");
    }

    try {
      setLoading(true);
      await signup(email, password);
      navigate("/payecalculator");
    } catch (err) {
      setError("Failed to create an account " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[420px_minmax(0,1.25fr)]">
          {/* signup form */}
          <section className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-25px_rgba(15,23,42,0.28)] sm:p-8">
            <div className="mb-6 flex items-center justify-center text-2xl">
              <Landmark className="h-8 w-10 text-blue-600" />
              <div className="flex items-center">
                <span className="font-bold">Tax</span>
                <span className="font-extrabold text-blue-600">PaL</span>
              </div>
            </div>

            <div className="mb-6">
              <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">
                Create your account
              </h1>
              <p className="mt-2 text-center text-sm text-slate-500">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 hover:text-blue-700"
                >
                  Sign in
                </Link>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstname"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    First name
                  </label>
                  <input
                    id="firstname"
                    type="text"
                    autoComplete="given-name"
                    className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    placeholder="John"
                    required
                    value={firstName}
                    onChange={(e) => setFirsttName(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastname"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Last name
                  </label>
                  <input
                    id="lastname"
                    type="text"
                    autoComplete="family-name"
                    className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    placeholder="Doe"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    placeholder="Create a password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={handleVisiblePassword}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirmpassword"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="confirmpassword"
                    type={showPasswordConfirm ? "text" : "password"}
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    placeholder="Confirm your password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={handleVisiblePasswordConfirm}
                    aria-label={
                      showPasswordConfirm
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPasswordConfirm ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center text-xs leading-5 text-slate-500">
                Password must contain uppercase, lowercase, numeric, and
                non-alphanumeric characters.
              </p>

              <button
                className="h-12 w-full cursor-pointer rounded-xl bg-blue-600 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create account"}
              </button>
            </form>
          </section>

          {/* page image */}
          <div className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_-25px_rgba(15,23,42,0.35)] lg:block">
            <SwiperHook />
          </div>
        </div>
      </div>
      <div className="mt-10 hidden md:block">
        <Footer />
      </div>
    </main>
  );
};

export default Signup;
