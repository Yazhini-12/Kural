
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft, Smartphone } from "lucide-react";
import "./Registration.css";
import VoiceToggle from "../../components/common/VoiceToggle";

function OTPVerification() {
    const navigate = useNavigate();
    const location = useLocation();

    const { role, phone } = location.state || {};

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    if (!role || !phone) {
        return (
            <div className="registration-page">
                <main className="registration-main">
                    <section className="registration-card">
                        <h2>Invalid verification session</h2>
                        <button
                            className="registration-submit"
                            onClick={() => navigate("/")}
                        >
                            Go Home
                        </button>
                    </section>
                </main>
            </div>
        );
    }

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!/^\d{6}$/.test(otp)) {
            alert("Please enter a valid 6-digit OTP.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "/api/auth/register/verify-otp",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        role,
                        phone,
                        otp
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "OTP verification failed.");
            }

            alert("Account registered successfully!");

            navigate(
                role === "citizen"
                    ? "/citizen-login"
                    : "/officer-login"
            );

        } catch (error) {
            alert(error instanceof Error ? error.message : "Verification failed.");
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            setResending(true);

            const response = await fetch(
                "/api/auth/register/resend-otp",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ role, phone })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to resend OTP.");
            }

            alert("A new OTP has been sent.");

        } catch (error) {
            alert(error instanceof Error ? error.message : "Unable to resend OTP.");
        } finally {
            setResending(false);
        }
    };

    return (
        <div className="registration-page">

            <header className="registration-header">

                <button
                    className="registration-back"
                    onClick={() => navigate(-1)}
                    type="button"
                >
                    <ArrowLeft size={19} />
                    Back
                </button>

                <h2 className="registration-logo">
                    குறள் <span>|</span> Kural
                </h2>
                <VoiceToggle />

            </header>

            <main className="registration-main">

                <section className="registration-card">

                    <div className="registration-icon">
                        <ShieldCheck size={29} />
                    </div>

                    <p className="registration-tamil-heading">
                        கைபேசி சரிபார்ப்பு
                    </p>

                    <h1 className="registration-title">
                        Verify Your Mobile
                    </h1>

                    <p className="registration-subtitle">
                        Enter the six-digit OTP sent to your registered mobile number.
                    </p>

                    <div className="registration-input-wrapper">
                        <Smartphone size={19} />

                        <span className="country-code">+91</span>

                        <input
                            type="tel"
                            value={phone}
                            readOnly
                        />
                    </div>

                    <form onSubmit={handleVerify}>

                        <div className="registration-field" style={{ marginTop: 24 }}>
                            <label>
                                OTP Verification | OTP குறியீடு
                            </label>

                            <div className="registration-input-wrapper">
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                                    }
                                    maxLength={6}
                                    required
                                    style={{
                                        textAlign: "center",
                                        letterSpacing: "9px",
                                        fontSize: "21px"
                                    }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="registration-submit"
                            disabled={loading}
                        >
                            {loading ? "Verifying..." : "Verify & Create Account"}
                        </button>

                    </form>

                    <p className="registration-login">
                        Didn't receive OTP?
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={resending}
                            style={{
                                border: "none",
                                background: "none",
                                color: "#3d6048",
                                fontWeight: 600,
                                cursor: "pointer",
                                marginLeft: 5
                            }}
                        >
                            {resending ? "Sending..." : "Resend OTP"}
                        </button>
                    </p>

                </section>

            </main>

        </div>
    );
}

export default OTPVerification;
