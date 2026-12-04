import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Landmark, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/useAuth";
import SwiperHook from "../component/SwiperHook";
import Footer from "../component/Footer";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { passwordReset } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      return setError("Enter your email");
    }

    try {
      setSuccess("");
      setLoading(true);
      await passwordReset(email);
      setSuccess("Link sent successfully!");

      setTimeout(() => setSuccess(), 4000);
    } catch (err) {
      setError("Failed to reset password " + err.message);
      setTimeout(() => setError(), 4000);
    } finally {
      setLoading(false);
      setEmail("");
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl mb-12 sm:mb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_420px]">
          <div className="relative hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_-25px_rgba(15,23,42,0.35)] lg:block">
            <SwiperHook />
          </div>

          <section className="mx-auto w-full max-w-md rounded-3xl  border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-25px_rgba(15,23,42,0.28)] sm:p-8">
            <div className="mb-7 flex items-center justify-center text-2xl">
              <Landmark className="h-8 w-10 text-blue-600" />
              <div className="flex items-center">
                <span className="font-bold">Tax</span>
                <span className="font-extrabold text-blue-600">PaL</span>
              </div>
            </div>

            <div className="mb-6">
              <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">
                Reset your password
              </h1>
              <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                Enter the email address connected to your account.
              </p>
            </div>

            <div className="w-full">
              {error && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                >
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  className="h-12 w-full cursor-pointer rounded-xl bg-blue-600 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Sending reset link..." : "Send reset link"}
                </button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  Check your inbox and spam folder for the reset email.
                </p>

                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to sign in
                </Link>
              </form>

              <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
                Don&apos;t have an account?{" "}
                <Link
                  to="/signup"
                  className="font-semibold text-blue-600 hover:text-blue-700"
                >
                  Create one
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>

      <div className="hidden md:block ">
        <Footer />
      </div>
    </main>
  );
};

export default ForgotPassword;
