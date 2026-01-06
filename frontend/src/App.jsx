import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home.jsx";
import UserLogin from "./pages/UserLogin.jsx";
import UserSignup from "./pages/UserSignup.jsx";
import Captainlogin from "./pages/Captainlogin.jsx";
import CaptainSignup from "./pages/CaptainSignup.jsx";

const App = () => {
  return (
    <div >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/usersignup" element={<UserSignup />} />
        <Route path="/captainlogin" element={<Captainlogin />} />
        <Route path="/captainsignup" element={<CaptainSignup />} />
      </Routes>
    </div>
  );
};

export default App;
