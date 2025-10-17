import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import { Landmark,Mail } from "lucide-react";
import { useAuth } from '../context/AuthContext';
import SwiperHook from '../component/SwiperHook';
import Footer from '../component/Footer';


const ForgotPassword = () => {

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading]= useState(false);

    const {passwordReset, currentUser} = useAuth();

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");

      if (!email ) {
        return setError("Enter your email");

      }

      try {
        setSuccess("")
        setLoading(true);
        await passwordReset(email);
        setSuccess("Link sent successfully!");

        setTimeout(() => setSuccess(), 4000);
        
      }catch (err) {
        setError("Failed to reset password " + err.message);
        setTimeout(() => setError(), 4000)
        
      } finally {
        setLoading(false);
        setEmail("");
      }
      
    }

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
              <h4 className="text-center text-lg ">
                Enter your account email to reset password
              </h4>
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

              {/* displayed success message */}
              {success && (
                <div className="bg-green-50 text-green-700 p-2 rounded-md mb-4 text-sm">
                  {success}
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
                    <Mail className="h-5 w-4 text-gray-500 absolute left-2" />
                    <input
                      id="email"
                      type="email"
                      className="w-full px-7 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600 placeholder:absolute "
                      placeholder="you@example"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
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
                  {loading ? "Please wait..." : "Reset Password"}
                </button>
                <p className="flex justify-center text-sm py-2 text-slate-500">
                  Check your email for reset link or spam folder
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default ForgotPassword