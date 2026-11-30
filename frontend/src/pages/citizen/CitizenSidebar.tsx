
import React from "react";
import {
  LayoutDashboard,
  UserRound,
  FileCheck,
  Files,
  FolderOpen,
  Bell,
  Settings,
  Volume2,
  LogOut
} from "lucide-react";

import "./CitizenSidebar.css";

function CitizenSidebar() {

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
    <aside className="citizen-sidebar">

      {/* LOGO */}
      <div className="sidebar-logo">

        <div className="logo-symbol">
          கு
        </div>

        <div className="logo-name">
          <h2>குறள்</h2>
          <span>KURAL</span>
        </div>

      </div>


      {/* CITIZEN PROFILE */}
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

          {menuItems.map((item, index) => {

            const Icon = item.icon;

            return (
              <button
                key={index}
                className={`sidebar-menu-item ${
                  index === 0 ? "active" : ""
                }`}
                type="button"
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

                {index === 5 && (
                  <span className="notification-dot"></span>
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
        >
          <Volume2 size={19} strokeWidth={1.8} />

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
  );
}

export default CitizenSidebar;
