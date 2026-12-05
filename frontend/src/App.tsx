
import './App.css';

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { VoiceProvider } from "./context/VoiceContext";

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
        <VoiceProvider>

            <BrowserRouter>

                <Routes>

                    <Route
                        path="/"
                        element={<LandingPage />}
                    />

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

                    <Route
                        path="/citizen-dashboard"
                        element={<CitizenDashboard />}
                    />

                </Routes>

            </BrowserRouter>

        </VoiceProvider>
    );
}

export default App;
