
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Volume2, VolumeX, UserRound, Landmark } from "lucide-react";

import "./LandingPage.css";

function LandingPage() {

    const navigate = useNavigate();

    const [isMuted, setIsMuted] = useState(false);

    return (

        <div className="landing-page-body">

            {/* HEADER */}

            <header className="header">

                {/* KURAL LOGO */}

                <div className="logo-outer">

                    <h2 className="kural">
                        குறள் <span>|</span> Kural
                    </h2>

                </div>


                {/* SPEAKER BUTTON */}

                <button
                    className="audio-button"
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
                    aria-pressed={isMuted}
                >

                    {isMuted ? <VolumeX /> : <Volume2 />}

                </button>

            </header>


            {/* MAIN CONTENT */}

            <main className="main-content">


                {/* CITIZEN PORTAL */}

                <button
                    className="portal-box citizen-box"
                    type="button"
                    onClick={() => navigate("/citizen-login")}
                >

                    <div className="portal-icon">

                        <UserRound />

                    </div>


                    <h2 className="portal-title">

                        <span className="tamil-title">
                            குடிமக்கள்
                        </span>

                        <span className="title-divider">
                            |
                        </span>

                        <span className="english-title">
                            Citizen
                        </span>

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



                {/* OFFICER PORTAL */}

                <button
                    className="portal-box officer-box"
                    type="button"
                    onClick={() => navigate("/officer-login")}
                >

                    <div className="portal-icon">

                        <Landmark />

                    </div>


                    <h2 className="portal-title">

                        <span className="tamil-title">
                            அலுவலர்
                        </span>

                        <span className="title-divider">
                            |
                        </span>

                        <span className="english-title">
                            Officer
                        </span>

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
