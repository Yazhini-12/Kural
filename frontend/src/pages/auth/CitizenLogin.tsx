
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserRound, ArrowLeft } from "lucide-react";
import "./Login.css";

function CitizenLogin() {

    const navigate = useNavigate();

    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);


const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Backend authentication will be added later.
    console.log("Citizen login submitted");

    // Navigate to Citizen Dashboard
    navigate("/citizen-dashboard");
};


    return (
        <div className="login-page">

            <header className="login-header">

                <button
                    className="back-button"
                    onClick={() => navigate("/")}
                    type="button"
                >
                    <ArrowLeft size={19} />
                    <span>Back</span>
                </button>

                <div className="login-logo">
                    <h2>குறள் <span>|</span> Kural</h2>
                </div>

            </header>


            <main className="login-main">

                <section className="login-card">

                    <div className="login-title">

                        <div className="login-icon">
                            <UserRound size={30} />
                        </div>

                        <h1>குடிமக்கள் உள்நுழைவு</h1>
                        <h2>Citizen Login</h2>

                        <p>உங்கள் கணக்கில் உள்நுழையவும்</p>
                        <span>Login to access government services</span>

                    </div>


                    <form onSubmit={handleLogin}>

                        <div className="login-input-group">

                            <label>
                                கைபேசி எண்
                                <span> | Mobile Number</span>
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter your mobile number"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                pattern="[0-9]{10}"
                                maxLength={10}
                                autoComplete="tel"
                                required
                            />

                        </div>


                        <div className="login-input-group">

                            <label>
                                கடவுச்சொல்
                                <span> | Password</span>
                            </label>

                            <div className="password-wrapper">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>

                            </div>

                        </div>


                        <div className="forgot-password">
                            <Link to="/forgot-password">
                                கடவுச்சொல்லை மறந்துவிட்டீர்களா?
                                <span> | Forgot Password?</span>
                            </Link>
                        </div>


                        <button
                            type="submit"
                            className="login-submit"
                        >
                            உள்நுழைய | Login
                        </button>


                        <div className="register-link">

                            <p>புதிய பயனரா? | New User?</p>

                            <Link to="/citizen-register">
                                கணக்கை உருவாக்கவும் | Create Account
                            </Link>

                        </div>

                    </form>

                </section>

            </main>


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
