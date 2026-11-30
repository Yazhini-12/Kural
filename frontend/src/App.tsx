
import './App.css';

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import LandingPage from './pages/public/LandingPage';

// Authentication Pages
import CitizenLogin from "./pages/auth/CitizenLogin";
import OfficerLogin from "./pages/auth/OfficerLogin";
import CitizenRegister from "./pages/auth/CitizenRegister";
import OfficerRegister from "./pages/auth/OfficerRegister";
import OTPVerification from "./pages/auth/OTPVerification";

// Citizen Dashboard
import CitizenDashboard from "./pages/citizen/CitizenDashboard";


function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Landing Page */}

                <Route
                    path="/"
                    element={<LandingPage />}
                />


                {/* Authentication Pages */}

                <Route
                    path="/citizen-login"
                    element={<CitizenLogin />}
                />

                <Route
                    path="/officer-login"
                    element={<OfficerLogin />}
                />

                <Route
                    path="/citizen-register"
                    element={<CitizenRegister />}
                />

                <Route
                    path="/officer-register"
                    element={<OfficerRegister />}
                />

                <Route
                    path="/otp-verification"
                    element={<OTPVerification />}
                />


                {/* Citizen Dashboard */}

                <Route
                    path="/citizen-dashboard"
                    element={<CitizenDashboard />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;
