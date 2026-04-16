import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2.5 7.5L10 2L17.5 7.5V17C17.5 17.46 17.12 17.83 16.67 17.83H13V12.5H7V17.83H3.33C2.88 17.83 2.5 17.46 2.5 17V7.5Z"
          strokeWidth="1.6" strokeLinejoin="round" stroke="currentColor" fill="none"/>
      </svg>
    ),
  },
  {
    id: "history",
    label: "Health History",
    path: "/history",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M10 6.5V10.5L13 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "ai",
    label: "AI Analysis",
    path: "/ai-analysis",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2L11.5 7.5H17L12.5 10.5L14.5 16L10 12.5L5.5 16L7.5 10.5L3 7.5H8.5L10 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "alerts",
    label: "Alerts",
    path: "/alerts",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2C7.24 2 5 4.24 5 7V12L3.5 14H16.5L15 12V7C15 4.24 12.76 2 10 2Z" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8.5 15.5C8.5 16.33 9.17 17 10 17C10.83 17 11.5 16.33 11.5 15.5" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    path: "/profile",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3.5 17C3.5 13.96 6.46 11.5 10 11.5C13.54 11.5 16.5 13.96 16.5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const vitalItems = [
  { label: "Blood Pressure", path: "/vitals/bp", color: "#F59E0B" },
  { label: "Heart Rate", path: "/vitals/heart-rate", color: "#EF4444" },
  { label: "Blood Oxygen", path: "/vitals/oxygen", color: "#0DC9B1" },
  { label: "Blood Glucose", path: "/vitals/glucose", color: "#3B82F6" },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeId = navItems.find(
    (item) => location.pathname === item.path || location.pathname.startsWith(item.path + "/")
  )?.id ?? "dashboard";

  const isVitalPage = location.pathname.startsWith("/vitals/");

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F2F6FC", fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }}>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(15,31,61,0.4)", zIndex: 40 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        width: 240,
        background: "white",
        borderRight: "1px solid #E4EBF5",
        display: "flex",
        flexDirection: "column",
        zIndex: 50,
        transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s ease",
        overflowY: "auto",
      }}
        className="lg-sidebar"
      >
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #F2F6FC" }}>
          <Link to="/dashboard" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }} onClick={() => setSidebarOpen(false)}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "linear-gradient(135deg, #0F2A5C, #1A6BCC)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 10H9V6H11V10H15" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="10" cy="10" r="8" stroke="white" strokeWidth="1.4" opacity="0.4"/>
              </svg>
            </div>
            <span style={{ fontSize: 17, fontWeight: 800, color: "#0F1F3D", letterSpacing: "-0.02em" }}>HealthSync</span>
          </Link>
        </div>

        {/* User card */}
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #F2F6FC" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #1A6BCC, #0DC9B1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="7" r="3.5" stroke="white" strokeWidth="1.6"/>
                <path d="M3.5 17C3.5 13.96 6.46 11.5 10 11.5C13.54 11.5 16.5 13.96 16.5 17" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#0F1F3D", margin: 0 }}>Ahmad Al-Rashidi</p>
              <p style={{ fontSize: 11, color: "#8BA3C0", margin: 0, fontWeight: 500 }}>Score: 78/100</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ padding: "12px 10px", flex: 1 }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: "#B0C4DE", margin: "0 0 8px 10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Main</p>
          {navItems.map((item) => {
            const isActive = item.id === activeId;
            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 12px",
                  borderRadius: 10,
                  marginBottom: 2,
                  textDecoration: "none",
                  background: isActive ? "#EBF3FF" : "transparent",
                  color: isActive ? "#1A6BCC" : "#4A6080",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 14,
                  transition: "all 0.15s ease",
                }}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}

          <p style={{ fontSize: 10, fontWeight: 700, color: "#B0C4DE", margin: "16px 0 8px 10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Vitals</p>
          {vitalItems.map((vital) => {
            const isActive = location.pathname === vital.path;
            return (
              <Link
                key={vital.path}
                to={vital.path}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  borderRadius: 10,
                  marginBottom: 2,
                  textDecoration: "none",
                  background: isActive ? "#EBF3FF" : "transparent",
                  color: isActive ? "#1A6BCC" : "#4A6080",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 13,
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: vital.color, flexShrink: 0 }} />
                {vital.label}
              </Link>
            );
          })}
        </nav>

        {/* Sign out */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid #F2F6FC" }}>
          <Link to="/login" style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 12px",
            borderRadius: 10,
            textDecoration: "none",
            color: "#EF4444",
            fontWeight: 600,
            fontSize: 13,
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M10.5 3H13C13.55 3 14 3.45 14 4V14C14 14.55 13.55 15 13 15H10.5M7 12L4 9L7 6M4 9H12" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }} className="main-content">
        {/* Top bar (mobile only) */}
        <header style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: "white",
          borderBottom: "1px solid #E4EBF5",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }} className="mobile-header">
          <button
            onClick={() => setSidebarOpen(true)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: "#0F1F3D", display: "flex", alignItems: "center" }}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 6H19M3 11H19M3 16H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #0F2A5C, #1A6BCC)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <path d="M5 10H9V6H11V10H15" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontSize: 15, fontWeight: 800, color: "#0F1F3D" }}>HealthSync</span>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: "0 0 80px 0" }} className="page-main">
          {children}
        </main>

        {/* Bottom nav (mobile) */}
        <nav style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "white",
          borderTop: "1px solid #E2EAF4",
          display: "flex",
          alignItems: "center",
          padding: "8px 0 max(8px, env(safe-area-inset-bottom))",
          boxShadow: "0 -4px 20px rgba(15,31,61,0.06)",
          zIndex: 20,
        }} className="bottom-nav">
          {navItems.map((item) => {
            const isActive = item.id === activeId || (item.id === "dashboard" && isVitalPage);
            return (
              <Link
                key={item.id}
                to={item.path}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  textDecoration: "none",
                  color: isActive ? "#1A6BCC" : "#8BA3C0",
                  padding: "4px 0",
                }}
              >
                {item.icon}
                <span style={{ fontSize: 10, fontWeight: isActive ? 700 : 500 }}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .lg-sidebar {
            transform: translateX(0) !important;
          }
          .main-content {
            margin-left: 240px;
          }
          .mobile-header {
            display: none !important;
          }
          .bottom-nav {
            display: none !important;
          }
          .page-main {
            padding-bottom: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
