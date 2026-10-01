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
    <div>
      <div className=" container mx-auto px-4 py-20">
        <div className=" flex justify-center items-center gap-20">
          <div className="flex flex-col items-center border border-gray-300 rounded-xl p-5">
            <div className="flex justify-center items-center text-2xl py-3 ">
              <Landmark className="h-8 w-10 text-blue-600 " />
              <div className="flex items-center">
                <span className="font-bold">Tax</span>
                <span className="text-blue-600 font-extrabold">PaL</span>
              </div>
            </div>
            {/* form header */}
            <div>
              <h4 className="text-center text-lg ">Get started for free</h4>
              <p className="text-center py-3">
                Already registered?
                <Link to="/login" className="text-blue-600 px-2">
                  Sign in
                </Link>
                to your account.
              </p>
            </div>
            {/* form and data including name inputs, password input and email inputs */}
            <div className="w-full flex justify-items-center items-center py-4">
              <form onSubmit={handleSubmit}>
                {/* displayed erros on the form */}
                {error && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm">
                    {error}
                  </div>
                )}
                <div>
                  <div className="flex gap-6">
                    <div>
                      <label
                        htmlFor="firstname"
                        className="block text-sm font-medium mb-1"
                      >
                        First name
                      </label>
                      <input
                        id="firstname"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                        placeholder="john"
                        required
                        value={firstName}
                        onChange={(e) => setFirsttName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastname"
                        className="block text-sm font-medium mb-1"
                      >
                        Last name
                      </label>
                      <input
                        id="lastname"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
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
                      className="block text-sm font-medium mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                      placeholder="you@example"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />

                    <div>
                      <label
                        htmlFor="password"
                        className="block text-sm font-medium mb-1"
                      >
                        Password
                      </label>
                      <div className="flex relative">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                          placeholder="********"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <div
                          onClick={handleVisiblePassword}
                          className="absolute  bottom-[25%] left-[90%] cursor-pointer"
                        >
                          {/* show password icon and function */}
                          {showPassword ? (
                            <Eye className="h-6 w-5 text-gray-500" />
                          ) : (
                            <EyeOff className="h-6 w-5 text-gray-500" />
                          )}
                        </div>
                      </div>
                    </div>

                    <label
                      htmlFor="confirmpassword"
                      className="block text-sm font-medium mb-1"
                    >
                      Confirm Password
                    </label>
                    <div className="flex relative">
                      <input
                        id="confirmpassword"
                        type={showPasswordConfirm ? "text" : "password"}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                        placeholder="********"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      {/* visible confirm password function */}
                      <div
                        onClick={handleVisiblePasswordConfirm}
                        className="absolute  bottom-[25%] left-[90%] cursor-pointer"
                      >
                        {/* show password icon and function */}
                        {showPasswordConfirm ? (
                          <Eye className="h-6 w-5 text-gray-500" />
                        ) : (
                          <EyeOff className="h-6 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>
                  </div>
                  {/* form submit button */}
                  <button
                    className="w-full bg-blue-600 text-white py-2
                      rounded-md hover:bg-blue-700 transition-colors focus:outline-none
                      focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50
                      disabled:cursor-not-allowed mt-4 cursor-pointer"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Creating Account..." : "Sign Up"}
                  </button>
                </div>
                <p className="text-gray-5 text-[10px] flex justify-center py-1">
                  Note: Password must contain uppercase,lowercase,numeric and
                  non alphanumeric
                </p>
              </form>
            </div>
          </div>
          {/* page displayed img */}
          <div className="xl:flex  w-2xl rounded-lg hidden">
            <SwiperHook />
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
};

export default Signup;
