import React from "react"
import Navbar from "./component/Navbar"
import Dashboard from "./routes/Dashboard";
import Landing from "./routes/Landing";
import Login from "./routes/Login";
import Signup from "./routes/Signup";
import { Route, Routes, Navigate , replace} from "react-router-dom"
import About from "./routes/About";
import Features from "./routes/Features";
import Pricing from "./routes/Pricing";
import { Landmark } from "lucide-react";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./component/ProtectedRoute";
import ForgotPassword from "./routes/ForgotPassword";


function App() {

  // imported state from Authcontext

  const {currentUser, loading} = useAuth();
  // loaidng before the app starts
  if(loading){
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex justify-center items-center text-5xl ">
          <Landmark className="h-10 w-12 text-blue-600 " />
          <div className="flex items-center">
            <span className="font-bold">Tax</span>
            <span className="text-blue-600 font-extrabold">PaL</span>
          </div>
        </div>
      </div>
    );
  }
 //  all navigation bar route
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <Landing />
          }
        />

        <Route
          path="/about"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <About />
          }
        />

        <Route
          path="/features"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <Features />
          }
        />

        <Route
          path="/pricing"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <Pricing />
          }
        />

        <Route
          path="/login"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />

        <Route
          path="/signup"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <Signup />
          }
        />

        <Route
          path="/forgotpassword"
          element={
            currentUser ? <Navigate to="/dashboard" replace /> : <ForgotPassword/>
          }
        />
       {/* protected route on the dashboard route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <Dashboard />
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App

// currentUser ? <Navigate to="/dashboard" replace /> :
