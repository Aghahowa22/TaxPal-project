import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Landmark, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/useAuth";
import SwiperHook from "../component/SwiperHook";
import Footer from "../component/Footer";

const Login = () => {
  // email and password states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  // error and loading states
  const [error, setError] = useState();
  const [loading, setLoading] = useState();
  // checkbox state and check box function
  const [check, setCheck] = useState(false);
  const handleCheckBoxChange = (e) => {
    setCheck(e.target.checked);
  };
  // visible password function
  const visiblePassword = () => {
    setShowPassword(!showPassword);
  };

  // imported states from Authcontext
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();

  // form login function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      return setError("Please fill all fields");
    }

    try {
      setLoading(true);
      await login(email, password);
      navigate("/payecalculator");
    } catch (err) {
      setError("failed to log in " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className=" container mx-auto px-4 py-20">
        <div className=" flex justify-center items-center gap-20">
          {/* login imag */}
          <div className="xl:flex  w-2xl rounded-lg hidden">
            <SwiperHook />
          </div>
          {/* form logo */}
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
              <h4 className="text-center text-lg ">Welcome back user!</h4>
              <p className="text-center py-5">
                Dont't have an Account?
                <Link to="/signup" className="text-blue-600 px-2">
                  Sign up
                </Link>
                for a free trial.
              </p>
            </div>
            {/* displayed errored message */}
            <div className="w-full">
              {error && (
                <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm">
                  {error}
                </div>
              )}
              {/* login form */}
              <form onSubmit={handleSubmit}>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1"
                  >
                    Email
                  </label>

                  <div className="flex items-center relative">
                    <Mail className="h-5 w-4 text-gray-500 absolute left-2 " />
                    <input
                      id="email"
                      type="email"
                      className="w-full px-7 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute"
                      placeholder="you@example"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="py-5">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium mb-1"
                    >
                      Password
                    </label>
                    <div className="flex items-center relative">
                      <LockKeyhole className="h-5 w-4 absolute left-2 text-gray-500" />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className="w-full px-7 relative items-center py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute placeholder:top-3.5 "
                        placeholder="********"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <div
                        onClick={visiblePassword}
                        className="absolute bottom-[28%] left-[92%] text-gray-500  cursor-pointer"
                      >
                        {showPassword ? (
                          <Eye className=" h-5 w-4 " />
                        ) : (
                          <EyeOff className=" h-5 w-4 " />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                {/* check input */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center  space-x-2 cursor-pointer">
                    <input
                      id="checkbox"
                      type="checkbox"
                      checked={check}
                      onChange={handleCheckBoxChange}
                    />
                    <label htmlFor="checkbox" className="text-sm font-medium">
                      Remember me
                    </label>
                  </div>
                  {/* forgot password */}
                  <div>
                    <Link
                      to="/forgotpassword"
                      className="text-sm font-medium text-blue-700 cursor-pointer hover:opacity-70"
                    >
                      forgot password?
                    </Link>
                  </div>
                </div>
                {/* login button */}
                <button
                  className="w-full bg-blue-600 text-white py-2
                      rounded-md hover:bg-blue-700 transition-colors focus:outline-none
                      focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50
                      disabled:cursor-not-allowed mt-4 cursor-pointer"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Please wait..." : "Log in"}
                </button>
              </form>
              <div className="flex justify-center py-1">or</div>
              {/* google login service */}
              <div className="py-1 cursor-pointer" onClick={googleLogin}>
                <div className="w-full flex justify-center items-center space-x-2 p-2 border border-gray-300 rounded-lg hover:opacity-65">
                  {/* google img svg */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    x="0px"
                    y="0px"
                    width="20"
                    height="20"
                    viewBox="0 0 48 48"
                  >
                    <path
                      fill="#FFC107"
                      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
                    ></path>
                    <path
                      fill="#FF3D00"
                      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                    ></path>
                    <path
                      fill="#4CAF50"
                      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                    ></path>
                    <path
                      fill="#1976D2"
                      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
                    ></path>
                  </svg>
                  <p>Sign in with Google</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
};

export default Login;
