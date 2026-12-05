
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    Landmark, UserRound, Phone, Lock,
    Eye, EyeOff, ArrowLeft, BadgeCheck
} from "lucide-react";
import "./Registration.css";
import KuralLogo from "../../components/common/KuralLogo";
import VoiceToggle from "../../components/common/VoiceToggle";

function OfficerRegister() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        officerId: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!/^[6-9]\d{9}$/.test(formData.phone)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (formData.password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/auth/register/send-otp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    role: "officer",
                    fullName: formData.fullName,
                    officerId: formData.officerId,
                    phone: formData.phone,
                    password: formData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to send OTP.");
            }

            navigate("/otp-verification", {
                state: {
                    role: "officer",
                    phone: formData.phone
                }
            });

        } catch (error) {
            alert(error instanceof Error ? error.message : "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="registration-page">

            <header className="registration-header">

                <button
                    className="registration-back"
                    type="button"
                    onClick={() => navigate("/officer-login")}
                >
                    <ArrowLeft size={19} />
                    Back
                </button>

                <KuralLogo />
                <VoiceToggle />
            </header>

            <main className="registration-main">

                <section className="registration-card">

                    <div className="registration-icon officer-registration-icon">
                        <Landmark size={28} />
                    </div>

                    <p className="registration-tamil-heading">
                        அலுவலர் பதிவு
                    </p>

                    <h1 className="registration-title">
                        Officer Registration
                    </h1>

                    <p className="registration-subtitle">
                        Register your government officer account.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="registration-field">
                            <label>
                                முழுப் பெயர் | Full Name
                            </label>

                            <div className="registration-input-wrapper">
                                <UserRound size={19} />

                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="registration-field">
                            <label>
                                அலுவலர் அடையாள எண் | Officer ID
                            </label>

                            <div className="registration-input-wrapper">
                                <BadgeCheck size={19} />

                                <input
                                    type="text"
                                    name="officerId"
                                    placeholder="Enter your official ID"
                                    value={formData.officerId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <small>
                                Enter your government-issued officer ID.
                            </small>
                        </div>

                        <div className="registration-field">
                            <label>
                                கைபேசி எண் | Mobile Number
                            </label>

                            <div className="registration-input-wrapper">
                                <Phone size={19} />

                                <span className="country-code">+91</span>

                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="10-digit mobile number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    maxLength={10}
                                    required
                                />
                            </div>

                            <small>
                                OTP verification is mandatory.
                            </small>
                        </div>

                        <div className="registration-field">
                            <label>
                                கடவுச்சொல் | Password
                            </label>

                            <div className="registration-input-wrapper">
                                <Lock size={19} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        <div className="registration-field">
                            <label>
                                கடவுச்சொல்லை உறுதிப்படுத்தவும் | Confirm Password
                            </label>

                            <div className="registration-input-wrapper">
                                <Lock size={19} />

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Re-enter password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="registration-submit"
                            disabled={loading}
                        >
                            {loading ? "Sending OTP..." : "Register & Verify Mobile"}
                        </button>

                    </form>

                    <p className="registration-login">
                        Already have an account?
                        <Link to="/officer-login"> Sign In</Link>
                    </p>

                </section>

            </main>

        </div>
    );
}

export default OfficerRegister;
