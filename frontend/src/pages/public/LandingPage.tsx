
import { useNavigate } from "react-router-dom";
import { UserRound, Landmark } from "lucide-react";
import VoiceToggle from "../../components/common/VoiceToggle";
import KuralLogo from "../../components/common/KuralLogo";
import "./LandingPage.css";

function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="landing-page-body">

            <header className="landing-header">

                <KuralLogo />

                <VoiceToggle />

            </header>

            <main className="landing-main">

                <button
                    className="portal-box citizen-box"
                    onClick={() => navigate("/citizen-login")}
                    type="button"
                >
                    <div className="portal-icon">
                        <UserRound size={35} />
                    </div>

                    <h2 className="portal-title">
                        <span className="tamil-title">குடிமக்கள்</span>
                        <span className="title-divider">|</span>
                        <span className="english-title">Citizen</span>
                    </h2>

                    <p className="portal-description">
                        <span className="tamil-description">
                            அரசு சேவைகளை எளிதாக அணுகுங்கள்
                        </span>
                        <span className="english-description">
                            Access Government Services Easily
                        </span>
                    </p>

                    <span className="portal-link">
                        தொடருங்கள் | Explore Services →
                    </span>
                </button>

                <button
                    className="portal-box officer-box"
                    onClick={() => navigate("/officer-login")}
                    type="button"
                >
                    <div className="portal-icon">
                        <Landmark size={35} />
                    </div>

                    <h2 className="portal-title">
                        <span className="tamil-title">அலுவலர்</span>
                        <span className="title-divider">|</span>
                        <span className="english-title">Officer</span>
                    </h2>

                    <p className="portal-description">
                        <span className="tamil-description">
                            குடிமக்களின் விண்ணப்பங்களை நிர்வகிக்கவும்
                        </span>
                        <span className="english-description">
                            Manage Citizen Applications Easily
                        </span>
                    </p>

                    <span className="portal-link">
                        தொடருங்கள் | Access Dashboard →
                    </span>
                </button>

            </main>
        </div>
    );
}

export default LandingPage;