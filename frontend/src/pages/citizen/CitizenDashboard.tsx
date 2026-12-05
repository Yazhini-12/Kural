
import { useState } from "react";
import KuralLogo from "../../components/common/KuralLogo";

import {
    FileText,
    GraduationCap,
    Users,
    HandHeart,
    ArrowUpRight,
    Menu
} from "lucide-react";

import CitizenSidebar from "./CitizenSidebar";


import "./CitizenDashboard.css";

const forms = [
    {
        id: 1,
        tamil: "முதியோர் ஓய்வூதிய விண்ணப்பம்",
        english: "Old Age Pension Application",
        description: "Application for senior citizen pension assistance.",
        icon: Users,
        color: "peach",
        number: "01"
    },
    {
        id: 2,
        tamil: "மகளிர் உரிமைத் தொகை விண்ணப்பம்",
        english: "Women's Rights Scheme Application",
        description: "Application for eligible women's financial assistance.",
        icon: HandHeart,
        color: "rose",
        number: "02"
    },
    {
        id: 3,
        tamil: "கல்வி உதவித்தொகை விண்ணப்பம்",
        english: "Education Scholarship Application",
        description: "Application for student scholarships and educational support.",
        icon: GraduationCap,
        color: "blue",
        number: "03"
    },
    {
        id: 4,
        tamil: "அரசு பொது உதவி விண்ணப்பம்",
        english: "Government Assistance Application",
        description: "Application for other government assistance programs.",
        icon: FileText,
        color: "green",
        number: "04"
    }
];

function CitizenDashboard() {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="citizen-dashboard">

            <CitizenSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <main className="citizen-main">

                {/* TOP BAR */}

                <header className="dashboard-topbar">

                    <button
                        type="button"
                        className="dashboard-menu-button"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open navigation menu"
                    >
                        <Menu size={23} />
                    </button>

                    <span className="dashboard-topbar-title">
                        KURAL · CITIZEN PORTAL
                    </span>

                   

                </header>

                {/* WELCOME */}

                <section className="welcome-section">

                    <div className="welcome-text">

                        <span className="welcome-label">
                            KURAL · CITIZEN PORTAL
                        </span>

                        <h1>
                            வணக்கம்! Welcome
                        </h1>

                        <p>
                            Your government services, made simpler.
                            Explore application forms and access citizen
                            services through one convenient portal.
                        </p>

                    </div>

                    <KuralLogo />

                </section>

                {/* APPLICATION FORMS */}

                <section className="forms-section">

                    <div className="forms-heading">

                        <div>

                            <span className="forms-label">
                                அரசு விண்ணப்பங்கள்
                            </span>

                            <h2>Application Forms</h2>

                            <p>
                                Select the application form you wish to fill out.
                            </p>

                        </div>

                        <span className="total-forms">
                            <FileText size={17} />
                            {forms.length} Forms
                        </span>

                    </div>

                    {/* FORM GALLERY */}

                    <div className="forms-grid">

                        {forms.map((form) => {

                            const Icon = form.icon;

                            return (
                                <article className="form-card" key={form.id}>

                                    <div className={`form-cover ${form.color}`}>

                                        <div className="cover-header">
                                            <span>KURAL</span>
                                            <span>FORM {form.number}</span>
                                        </div>

                                        <div className="cover-document">

                                            <div className="document-logo">
                                                ழ
                                            </div>

                                            <div className="document-lines">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </div>

                                            <Icon
                                                className="document-icon"
                                                size={38}
                                                strokeWidth={1.4}
                                            />

                                            <div className="document-fields">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </div>

                                        </div>

                                        <span className="cover-number">
                                            {form.number}
                                        </span>

                                    </div>

                                    <div className="form-details">

                                        <span className="form-number">
                                            APPLICATION {form.number}
                                        </span>

                                        <h3>{form.tamil}</h3>

                                        <h4>{form.english}</h4>

                                        <p>{form.description}</p>

                                        <button
                                            className="apply-button"
                                            type="button"
                                            disabled
                                        >
                                            விரைவில் · Coming Soon
                                            <ArrowUpRight size={17} />
                                        </button>

                                    </div>

                                </article>
                            );

                        })}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default CitizenDashboard;
