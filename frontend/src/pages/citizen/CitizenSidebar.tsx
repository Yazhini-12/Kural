
import {
    LayoutDashboard,
    UserRound,
    FileCheck,
    Files,
    FolderOpen,
    Bell,
    Settings,
    Volume2,
    LogOut,
    X
} from "lucide-react";
import KuralLogo from "../../components/common/KuralLogo";

import { useState } from "react";
import "./CitizenSidebar.css";

type CitizenSidebarProps = {
    isOpen: boolean;
    onClose: () => void;
};

function CitizenSidebar({ isOpen, onClose }: CitizenSidebarProps) {

    const [activeItem, setActiveItem] = useState("Dashboard");

    const menuItems = [
        {
            title: "முகப்பு",
            subtitle: "Dashboard",
            icon: LayoutDashboard
        },
        {
            title: "சுயவிவரம்",
            subtitle: "My Profile",
            icon: UserRound
        },
        {
            title: "விண்ணப்பங்கள்",
            subtitle: "Applied Applications",
            icon: FileCheck
        },
        {
            title: "படிவங்கள்",
            subtitle: "Form Templates",
            icon: Files
        },
        {
            title: "ஆவணங்கள்",
            subtitle: "My Documents",
            icon: FolderOpen
        },
        {
            title: "அறிவிப்புகள்",
            subtitle: "Notifications",
            icon: Bell
        },
        {
            title: "அமைப்புகள்",
            subtitle: "Settings",
            icon: Settings
        }
    ];

    return (
        <>
            {isOpen && (
                <button
                    className="sidebar-overlay"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                />
            )}

            <aside className={`citizen-sidebar ${isOpen ? "sidebar-open" : ""}`}>

                {/* LOGO */}

                <div className="sidebar-logo">

                    <KuralLogo />

                    <button
                        className="sidebar-close"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        type="button"
                    >
                        <X size={21} />
                    </button>

                </div>

                {/* USER PROFILE */}

                <div className="sidebar-user">

                    <div className="user-avatar">
                        <UserRound size={23} />
                    </div>

                    <div className="user-details">
                        <h3>Citizen Name</h3>
                        <span>குடிமக்கள் · Citizen</span>
                    </div>

                </div>

                {/* NAVIGATION */}

                <nav className="sidebar-navigation">

                    <span className="sidebar-label">
                        MAIN MENU
                    </span>

                    <div className="sidebar-menu">

                        {menuItems.map((item) => {

                            const Icon = item.icon;
                            const isActive = activeItem === item.subtitle;

                            return (
                                <button
                                    key={item.subtitle}
                                    type="button"
                                    className={`sidebar-menu-item ${isActive ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveItem(item.subtitle);
                                        onClose();
                                    }}
                                >

                                    <Icon size={19} strokeWidth={1.8} />

                                    <div className="menu-item-text">

                                        <span className="menu-tamil">
                                            {item.title}
                                        </span>

                                        <span className="menu-english">
                                            {item.subtitle}
                                        </span>

                                    </div>

                                    {item.subtitle === "Notifications" && (
                                        <span className="notification-dot" />
                                    )}

                                </button>
                            );

                        })}

                    </div>

                </nav>

                {/* BOTTOM ACTIONS */}

                <div className="sidebar-bottom">

                    <button
                        className="voice-assistant-button"
                        type="button"
                        onClick={onClose}
                    >
                        <Volume2 size={19} />

                        <div>
                            <span>குரல் உதவி</span>
                            <small>Voice Assistant</small>
                        </div>

                    </button>

                    <button
                        className="sidebar-logout"
                        type="button"
                    >
                        <LogOut size={19} />
                        <span>வெளியேறு · Logout</span>
                    </button>

                    <div className="sidebar-footer">
                        KURAL © 2026
                    </div>

                </div>

            </aside>
        </>
    );
}

export default CitizenSidebar;
