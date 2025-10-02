import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CaseUpper, Landmark } from "lucide-react";
import signup_photo from "../assets/close-meeting.jpg";
import { useAuth } from "../context/AuthContext";

const Signup = () => {

  const [firstName, setFirsttName] = useState('');
  const [lastName, setLastName] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] =useState('');

  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState();
  const [error, setError] = useState();

  // imported states from AuthContext
  const {signup} = useAuth();
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if(!firstName || !lastName || !email || !password || !confirmPassword){
      return setError("please fill all fields!")
    }

    if(password !== confirmPassword){
      return setError("password do not match!")
    }
    if(password.length < 8){
      return setError("password must be at least 8 characters")
    }

    try{
      setLoading(true);
      await signup(email,password);
      navigate('/dashboard')
    }catch(err){
      setError("Failed to create an account " + (err.message))
    }finally{
      setLoading(false);
    }

    
  }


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

            <div>
              <h4 className="text-center text-lg font-bold">
                Get started for free
              </h4>
              <p className="text-center py-3">
                Already registered?
                <Link to="/login" className="text-blue-600 px-2">
                  Sign in
                </Link>
                to your account.
              </p>
            </div>

            <div className="w-full flex justify-items-center items-center py-4">
              <form onSubmit={handleSubmit}>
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

                    <label
                      htmlFor="password"
                      className="block text-sm font-medium mb-1"
                    >
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                      placeholder="********"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />

                    <label
                      htmlFor="confirmpassword"
                      className="block text-sm font-medium mb-1"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="confirmpassword"
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                      placeholder="********"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>

                  <button
                    className="w-full bg-blue-600 text-white py-2
                      rounded-md hover:bg-blue-700 transition-colors focus:outline-none
                      focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50
                      disabled:cursor-not-allowed mt-4 cursor-pointer"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "creating Account..." : "Sign Up"}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <img
            src={signup_photo}
            className="xl:flex  w-2xl rounded-lg hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
