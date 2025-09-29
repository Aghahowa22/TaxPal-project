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


function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Landing />
          }
        />
        <Route
          path="/about"
          element={
             <About />
          }
        />
        <Route
          path="/features"
          element={
             <Features />
          }
        />
        <Route
          path="/pricing"
          element={
             <Pricing />
          }
        />
        <Route
          path="/login"
          element={
             <Login />
          }
        />
        <Route
          path="/signup"
          element={
             <Signup />
          }
        />

        <Route
          path="/dashboard"
          element={
              <div>
                <Dashboard />
              </div>
          
          }
        />
      </Routes>
    </>
  );
}

export default App

// currentUser ? <Navigate to="/dashboard" replace /> :
