
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Landmark, ArrowLeft } from "lucide-react";
import VoiceToggle from "../../components/common/VoiceToggle";
import KuralLogo from "../../components/common/KuralLogo";
import "./Login.css";

function OfficerLogin() {

    const navigate = useNavigate();

    const [officerId, setOfficerId] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Officer authentication will be connected later.
        console.log("Officer login submitted");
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

                <KuralLogo />
                <VoiceToggle />

            </header>


            <main className="login-main">

                <section className="login-card">

                    <div className="login-title">

                        <div className="login-icon">
                            <Landmark size={30} />
                        </div>

                        <h1>அலுவலர் உள்நுழைவு</h1>
                        <h2>Officer Login</h2>

                        <p>அலுவலர் கணக்கில் உள்நுழையவும்</p>
                        <span>Login to manage citizen applications</span>

                    </div>


                    <form onSubmit={handleLogin}>

                        <div className="login-input-group">

                            <label>
                                அலுவலர் அடையாள எண்
                                <span> | Officer ID</span>
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your Officer ID"
                                value={officerId}
                                onChange={(e) => setOfficerId(e.target.value)}
                                autoComplete="username"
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
                                        : <Eye size={19}/>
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

                            <p>புதிய அலுவலரா? | New Officer?</p>

                            <Link to="/officer-register">
                                பதிவு செய்யவும் | Register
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

export default OfficerLogin;
