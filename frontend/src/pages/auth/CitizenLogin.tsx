
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserRound, ArrowLeft } from "lucide-react";
import VoiceToggle from "../../components/common/VoiceToggle";
import KuralLogo from "../../components/common/KuralLogo";
import "./Login.css";

function CitizenLogin() {

    const navigate = useNavigate();

    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const phoneRegex = /^[6-9]\d{9}$/;

        if (!phoneRegex.test(mobile)) {
            alert("Enter a valid 10-digit mobile number");
            return;
        }

        if (!password.trim()) {
            alert("Please enter your password");
            return;
        }

        // Backend authentication will be added later.
        console.log("Citizen login submitted", { mobile });

        navigate("/citizen-dashboard");
    };

    return (
        <div className="login-page">

            {/* Header */}
            
<header className="login-header">

    <button
        className="back-button"
        type="button"
        onClick={() => navigate("/")}
    >
        <ArrowLeft size={17} />
        Back
    </button>

    <KuralLogo />

    <VoiceToggle />

</header>


            {/* Main Content */}
            <main className="login-main">

                <section className="login-card">

                    {/* Login Heading */}
                    <div className="login-title">

                        <div className="login-icon">
                            <UserRound size={27} />
                        </div>

                        <h1>குடிமக்கள் உள்நுழைவு</h1>

                        <h2>Citizen Login</h2>

                        <p>
                            Login to access government services.
                        </p>

                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin}>

                        {/* Mobile Number */}
                        <div className="login-form-group">

                            <label htmlFor="mobile">
                                கைபேசி எண் | Mobile Number
                            </label>

                            <div className="login-input-wrapper">

                                <input
                                    id="mobile"
                                    type="tel"
                                    name="mobile"
                                    placeholder="10-digit mobile number"
                                    value={mobile}
                                    onChange={(e) =>
                                        setMobile(
                                            e.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 10)
                                        )
                                    }
                                    maxLength={10}
                                    inputMode="numeric"
                                    autoComplete="tel-national"
                                    required
                                />

                            </div>

                        </div>

                        {/* Password */}
                        <div className="login-form-group">

                            <label htmlFor="password">
                                கடவுச்சொல் | Password
                            </label>

                            <div className="login-input-wrapper password-wrapper">

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>

                            </div>

                        </div>

                        {/* Forgot Password */}
                        <div className="forgot-password">

                            <Link to="/forgot-password">
                                கடவுச்சொல்லை மறந்துவிட்டீர்களா?
                                <span> | Forgot Password?</span>
                            </Link>

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="login-submit"
                        >
                            உள்நுழைய | Login
                        </button>

                        {/* Register Link */}
                        <div className="register-link">

                            <p>புதிய பயனரா? | New User?</p>

                            <Link to="/citizen-register">
                                Create Account
                            </Link>

                        </div>

                    </form>

                </section>

            </main>

            {/* Footer */}
            <footer className="login-footer">

                <p>குறள் | Kural</p>

                <span>
                    தமிழ்நாடு அரசு சேவைத் தளம்
                    | Tamil Nadu Government Services Portal
                </span>

            </footer>

        </div>
    );
}

export default CitizenLogin;
