import { Link } from "react-router-dom";
import React from "react";
import { useApp } from "../contexts/AppContext";
import type { Language } from "../types";

interface RowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

function Row({ icon, label, value, onClick, children }: RowProps) {
  const { colors } = useApp();
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 0",
        cursor: onClick ? "pointer" : undefined,
      }}
    >
      <div style={{ width: 40, height: 40, borderRadius: 10, background: colors.inputBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 15, fontWeight: 600, color: colors.textPrimary, margin: 0 }}>{label}</p>
        {value && <p style={{ fontSize: 13, color: colors.textMuted, margin: "2px 0 0", fontWeight: 500 }}>{value}</p>}
        {children}
      </div>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M6 4L10 8L6 12" stroke={colors.border} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

const langLabels: Record<Language, { profileTitle: string; editProfile: string; personalDetails: string; appSettings: string; notifications: string; language: string; privacy: string; signOut: string; dob: string; doctor: string; diagnosedConditions: string; }> = {
  EN: {
    profileTitle: "My Profile",
    editProfile: "Edit Profile",
    personalDetails: "Personal Details",
    appSettings: "App Settings",
    notifications: "Notifications",
    language: "Language",
    privacy: "Privacy & Data",
    signOut: "Sign Out",
    dob: "Date of Birth",
    doctor: "Primary Doctor",
    diagnosedConditions: "Diagnosed Conditions",
  },
  AR: {
    profileTitle: "ملفي الشخصي",
    editProfile: "تعديل الملف",
    personalDetails: "البيانات الشخصية",
    appSettings: "إعدادات التطبيق",
    notifications: "الإشعارات",
    language: "اللغة",
    privacy: "الخصوصية والبيانات",
    signOut: "تسجيل الخروج",
    dob: "تاريخ الميلاد",
    doctor: "الطبيب الأول",
    diagnosedConditions: "الأمراض المشخصة",
  },
};

export function ProfilePage() {
  const { colors, language, setLanguage } = useApp();
  const t = langLabels[language];

  return (
    <div style={{ padding: "24px", maxWidth: 900, margin: "0 auto" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: colors.textPrimary, margin: 0, letterSpacing: "-0.03em" }}>{t.profileTitle}</h1>
        <button style={{
          padding: "10px 20px",
          borderRadius: 12,
          border: `1.5px solid ${colors.border}`,
          background: colors.cardBg,
          fontSize: 14,
          fontWeight: 700,
          color: colors.accentBlue,
          cursor: "pointer",
          boxShadow: "0 1px 4px rgba(15,31,61,0.04)",
          fontFamily: "inherit",
          transition: "background 0.2s",
        }}>
          {t.editProfile}
        </button>
      </div>

      <div style={{
        background: "#0F2A5C",
        borderRadius: 24,
        padding: "24px",
        marginBottom: 20,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(13,201,177,0.15)" }} />
        <div style={{ position: "absolute", bottom: -30, left: 80, width: 120, height: 120, borderRadius: "50%", background: "rgba(26,107,204,0.3)" }} />

        <div style={{ display: "flex", gap: 20, alignItems: "flex-start", position: "relative", zIndex: 1, flexWrap: "wrap" }}>
          <div style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: "linear-gradient(135deg, #1A6BCC, #0DC9B1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            border: "2.5px solid rgba(255,255,255,0.2)",
          }}>
            <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="11" r="5.5" stroke="white" strokeWidth="2" />
              <path d="M5.5 27C5.5 21.75 10.25 17.5 16 17.5C21.75 17.5 26.5 21.75 26.5 27" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <div style={{ flex: 1 }}>
            <h2 style={{ color: "white", fontSize: 22, fontWeight: 800, margin: "0 0 2px", letterSpacing: "-0.02em" }}>Ahmad Al-Rashidi</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 14px", fontWeight: 500 }}>ID #HS-20580415 · Blood Type: O+</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { label: "Age", value: "66" },
                { label: "Height", value: "175 cm" },
                { label: "Weight", value: "82 kg" },
              ].map((s, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "7px 14px" }}>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 11, margin: "0 0 2px", fontWeight: 500 }}>{s.label}</p>
                  <p style={{ color: "white", fontSize: 15, margin: 0, fontWeight: 700 }}>{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Health Score", value: "78", color: "#22C55E", suffix: "/100" },
          { label: "Days Active", value: "142", color: "#1A6BCC", suffix: "" },
          { label: "Alerts This Month", value: "11", color: "#F59E0B", suffix: "" },
        ].map((s, i) => (
          <div key={i} style={{ background: colors.cardBg, borderRadius: 14, padding: "16px", textAlign: "center", boxShadow: "0 1px 4px rgba(15,31,61,0.05)", transition: "background 0.3s" }}>
            <p style={{ fontSize: 28, fontWeight: 900, color: s.color, margin: "0 0 4px", letterSpacing: "-0.03em" }}>
              {s.value}<span style={{ fontSize: 14, fontWeight: 600 }}>{s.suffix}</span>
            </p>
            <p style={{ fontSize: 12, color: colors.textMuted, margin: 0, fontWeight: 600 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ background: colors.cardBg, borderRadius: 18, padding: "18px", marginBottom: 16, boxShadow: "0 1px 4px rgba(15,31,61,0.05)", transition: "background 0.3s" }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, margin: "0 0 12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t.diagnosedConditions}</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            { label: "Hypertension Stage 1", color: "#F59E0B", bg: "#FEF3C7" },
            { label: "Diabetes Type 2", color: "#3B82F6", bg: "#DBEAFE" },
          ].map((c, i) => (
            <div key={i} style={{ padding: "7px 16px", borderRadius: 20, background: c.bg, fontSize: 13, fontWeight: 700, color: c.color }}>
              {c.label}
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: colors.cardBg, borderRadius: 18, padding: "4px 18px", marginBottom: 14, boxShadow: "0 1px 4px rgba(15,31,61,0.05)", transition: "background 0.3s" }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, margin: "14px 0 0", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t.personalDetails}</p>
        <div style={{ borderBottom: `1px solid ${colors.divider}` }}>
          <Row
            icon={<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="12" rx="2" stroke="#1A6BCC" strokeWidth="1.4" /><path d="M5.5 2V5M12.5 2V5M2 7.5H16" stroke="#1A6BCC" strokeWidth="1.4" strokeLinecap="round" /></svg>}
            label={t.dob}
            value="April 15, 1958"
          />
        </div>
        <Row
          icon={<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="6" r="3" stroke="#1A6BCC" strokeWidth="1.4" /><path d="M3 15C3 12.24 5.69 10 9 10C12.31 10 15 12.24 15 15" stroke="#1A6BCC" strokeWidth="1.4" strokeLinecap="round" /></svg>}
          label={t.doctor}
          value="Dr. Layla Hassan"
        />
      </div>

      <div style={{ background: colors.cardBg, borderRadius: 18, padding: "4px 18px", marginBottom: 14, boxShadow: "0 1px 4px rgba(15,31,61,0.05)", transition: "background 0.3s" }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, margin: "14px 0 0", letterSpacing: "0.08em", textTransform: "uppercase" }}>{t.appSettings}</p>

        <div style={{ borderBottom: `1px solid ${colors.divider}` }}>
          <Row
            icon={<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2C6.79 2 5 3.79 5 6V11L3.5 13H14.5L13 11V6C13 3.79 11.21 2 9 2Z" stroke="#1A6BCC" strokeWidth="1.4" /><path d="M7.5 14C7.5 14.83 8.17 15.5 9 15.5C9.83 15.5 10.5 14.83 10.5 14" stroke="#1A6BCC" strokeWidth="1.4" /></svg>}
            label={t.notifications}
            value="Enabled"
          />
        </div>

        <div style={{ borderBottom: `1px solid ${colors.divider}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: colors.inputBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="#1A6BCC" strokeWidth="1.4" />
                <path d="M9 2C9 2 6.5 5.5 6.5 9C6.5 12.5 9 16 9 16" stroke="#1A6BCC" strokeWidth="1.4" />
                <path d="M9 2C9 2 11.5 5.5 11.5 9C11.5 12.5 9 16 9 16" stroke="#1A6BCC" strokeWidth="1.4" />
                <path d="M2 9H16" stroke="#1A6BCC" strokeWidth="1.4" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: colors.textPrimary, margin: "0 0 6px" }}>{t.language}</p>
              <div style={{ display: "flex", gap: 6 }}>
                {(["EN", "AR"] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    style={{
                      padding: "5px 14px",
                      borderRadius: 8,
                      border: `1.5px solid ${language === lang ? colors.accentBlue : colors.border}`,
                      background: language === lang ? colors.navActiveBg : colors.cardBg,
                      color: language === lang ? colors.accentBlue : colors.textSecondary,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Row
          icon={<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3.5" y="8" width="11" height="8" rx="1.5" stroke="#1A6BCC" strokeWidth="1.4" /><path d="M5.5 8V5.5C5.5 3.57 7.07 2 9 2C10.93 2 12.5 3.57 12.5 5.5V8" stroke="#1A6BCC" strokeWidth="1.4" strokeLinecap="round" /><circle cx="9" cy="12.5" r="1.2" fill="#1A6BCC" /></svg>}
          label={t.privacy}
        />
      </div>

      <Link to="/login" style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        width: "100%",
        height: 50,
        borderRadius: 14,
        border: "1.5px solid #FEE2E2",
        background: "#FFF5F5",
        color: "#EF4444",
        fontSize: 15,
        fontWeight: 700,
        cursor: "pointer",
        textDecoration: "none",
        marginTop: 8,
      }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M10.5 3H13C13.55 3 14 3.45 14 4V14C14 14.55 13.55 15 13 15H10.5M7 12L4 9L7 6M4 9H12" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t.signOut}
      </Link>
    </div>
  );
}
