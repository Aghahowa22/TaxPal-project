import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import { Landmark } from "lucide-react";
import login_photo from "../assets/team-consulting.jpg";
import { useAuth } from '../context/AuthContext';

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState();
  const [loading, setLoading] = useState();

  // imported states from Authcontext

  const {login} = useAuth();
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('')

    if(!email || !password){
      return setError("fill all fields");
    }


    try{
      setLoading(true);
       await login(email,password)
      navigate('/dashboard')
    }catch(err){
      setError("failed to log in " + (err.message))
    }finally{
      setLoading(false)
    }

    

  }


  return (
    <div>
      <div className=" container mx-auto px-4 py-20">
        <div className=" flex justify-center items-center gap-20">
          <img src={login_photo} className="xl:flex  w-2xl rounded-lg hidden" />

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
                Welcome back user!
              </h4>
              <p className="text-center py-5">
                Dont't have an Account?
                <Link to="/signup" className="text-blue-600 px-2">
                  Sign up
                </Link>
                for a free trial.
              </p>
            </div>
            <div className="w-full">

              {error && (
                <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1"
                  >
                    Email
                  </label>
                  <input
                    id='email'
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                    placeholder="you@example"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <div className="py-5">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium mb-1"
                    >
                      Password
                    </label>
                    <input
                      id='password'
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2  focus:ring-blue-600"
                      placeholder="********"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login