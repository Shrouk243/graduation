import { Link } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import type { VitalCardData } from "../types";

interface VitalCardProps extends VitalCardData {}

function VitalCard({ label, value, unit, trend, trendDir, status, statusColor, statusBg, accentColor, spark, linkTo }: VitalCardProps) {
  const { colors } = useApp();
  const pts = spark.map(p => `${p.x},${p.y}`).join(" ");
  const fillPts = `${spark[0].x},52 ${pts} ${spark[spark.length - 1].x},52`;

  const trendArrow =
    trendDir === "up"
      ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 9V3M3 6L6 3L9 6" stroke={statusColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      : trendDir === "down"
        ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 3V9M3 6L6 9L9 6" stroke={statusColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        : <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 6H9" stroke={statusColor} strokeWidth="1.8" strokeLinecap="round" /></svg>;

  return (
    <Link to={linkTo} style={{ textDecoration: "none" }}>
      <div
        style={{
          background: colors.cardBg,
          borderRadius: 20,
          padding: "16px",
          boxShadow: "0 2px 12px rgba(15,31,61,0.06)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          position: "relative",
          overflow: "hidden",
          cursor: "pointer",
          border: "1px solid transparent",
          transition: "box-shadow 0.15s, border-color 0.15s, background 0.3s",
          height: "100%",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(15,31,61,0.12)";
          (e.currentTarget as HTMLDivElement).style.borderColor = accentColor + "40";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 12px rgba(15,31,61,0.06)";
          (e.currentTarget as HTMLDivElement).style.borderColor = "transparent";
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: accentColor, borderRadius: "20px 20px 0 0" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: colors.textMuted, margin: 0, letterSpacing: "0.03em" }}>{label}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 3, padding: "3px 7px", borderRadius: 6, background: statusBg }}>
            {trendArrow}
            <span style={{ fontSize: 10, fontWeight: 700, color: statusColor }}>{status}</span>
          </div>
        </div>

        <svg width="100%" height="36" viewBox="0 0 120 36" preserveAspectRatio="none" style={{ margin: "-4px 0" }}>
          <defs>
            <linearGradient id={`sg-${label}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.18" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={fillPts} fill={`url(#sg-${label})`} />
          <polyline points={pts} stroke={accentColor} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={spark[spark.length - 1].x} cy={spark[spark.length - 1].y} r="3" fill={accentColor} />
        </svg>

        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
          <span style={{ fontSize: 26, fontWeight: 800, color: colors.textPrimary, letterSpacing: "-0.04em", lineHeight: 1 }}>{value}</span>
          <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500 }}>{unit}</span>
        </div>

        <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>{trend}</span>
      </div>
    </Link>
  );
}

function ThemeToggleIcon() {
  const { theme, toggleTheme, colors } = useApp();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        position: "relative",
        width: 42,
        height: 42,
        borderRadius: 12,
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: colors.textPrimary,
        boxShadow: "0 2px 8px rgba(15,31,61,0.08)",
        transition: "background 0.2s, border-color 0.2s",
      }}
    >
      {isDark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
          <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

export function DashboardPage() {
  const { colors, t } = useApp();

  const vitalCards: VitalCardData[] = [
    {
      label: t("vital_hr"),
      value: "72",
      unit: "bpm",
      trend: "vs. 74 yesterday",
      trendDir: "down",
      status: t("common_normal" as const),
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      accentColor: "#EF4444",
      spark: [{ x: 0, y: 28 }, { x: 20, y: 22 }, { x: 40, y: 30 }, { x: 60, y: 18 }, { x: 80, y: 26 }, { x: 100, y: 16 }, { x: 120, y: 20 }],
      linkTo: "/vitals/heart-rate",
    },
    {
      label: t("vital_oxygen"),
      value: "98",
      unit: "%",
      trend: "stable all day",
      trendDir: "flat",
      status: t("common_excellent" as const),
      statusColor: "#0DC9B1",
      statusBg: "#E6FAF8",
      accentColor: "#0DC9B1",
      spark: [{ x: 0, y: 22 }, { x: 20, y: 20 }, { x: 40, y: 18 }, { x: 60, y: 22 }, { x: 80, y: 16 }, { x: 100, y: 18 }, { x: 120, y: 16 }],
      linkTo: "/vitals/oxygen",
    },
    {
      label: t("vital_bp"),
      value: "128/82",
      unit: "mmHg",
      trend: "slightly elevated",
      trendDir: "up",
      status: "Watch",
      statusColor: "#B45309",
      statusBg: "#FEF3C7",
      accentColor: "#F59E0B",
      spark: [{ x: 0, y: 26 }, { x: 20, y: 28 }, { x: 40, y: 22 }, { x: 60, y: 30 }, { x: 80, y: 18 }, { x: 100, y: 28 }, { x: 120, y: 24 }],
      linkTo: "/vitals/bp",
    },
    {
      label: t("vital_glucose"),
      value: "96",
      unit: "mg/dL",
      trend: "within target",
      trendDir: "flat",
      status: t("common_normal" as const),
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      accentColor: "#3B82F6",
      spark: [{ x: 0, y: 28 }, { x: 20, y: 24 }, { x: 40, y: 26 }, { x: 60, y: 20 }, { x: 80, y: 24 }, { x: 100, y: 22 }, { x: 120, y: 24 }],
      linkTo: "/vitals/glucose",
    },
  ];

  return (
    <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <p style={{ margin: 0, fontSize: 13, color: colors.textMuted, fontWeight: 500 }}>{t("dash_date")}</p>
          <h1 style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 800, color: colors.textPrimary, letterSpacing: "-0.03em" }}>
            {t("dash_greeting")}
          </h1>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <ThemeToggleIcon />
          <Link to="/profile" style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: "linear-gradient(135deg, #1A6BCC, #0DC9B1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textDecoration: "none",
          }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="7" r="3.5" stroke="white" strokeWidth="1.6" />
              <path d="M3.5 17C3.5 13.96 6.46 11.5 10 11.5C13.54 11.5 16.5 13.96 16.5 17" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </Link>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginBottom: 24 }}>
        <div style={{
          background: "#0F2A5C",
          borderRadius: 20,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", right: -20, top: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(13,201,177,0.12)" }} />
          <div style={{ position: "absolute", right: 50, bottom: -30, width: 90, height: 90, borderRadius: "50%", background: "rgba(26,107,204,0.3)" }} />

          <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E" }} />
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{t("dash_overallStatus")}</span>
            </div>
            <p style={{ color: "white", fontSize: 18, fontWeight: 800, margin: "0 0 8px", letterSpacing: "-0.02em" }}>{t("dash_healthLooksGood")}</p>
            <svg width="160" height="24" viewBox="0 0 160 24" fill="none">
              <path d="M0 12 H40 L48 3 L54 21 L60 6 L66 18 L72 12 H110 L118 3 L124 21 L130 6 L136 18 L142 12 H160"
                stroke="#0DC9B1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ textAlign: "right", position: "relative", zIndex: 1, flexShrink: 0 }}>
            <div style={{ fontSize: 40, fontWeight: 900, color: "white", letterSpacing: "-0.04em", lineHeight: 1 }}>78</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{t("dash_healthScore")}</div>
            <div style={{ width: 56, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)", marginTop: 6, overflow: "hidden", marginLeft: "auto" }}>
              <div style={{ width: "78%", height: "100%", background: "#0DC9B1", borderRadius: 2 }} />
            </div>
          </div>
        </div>

        <div style={{
          background: colors.cardBg,
          borderRadius: 20,
          padding: "18px 20px",
          display: "flex",
          gap: 14,
          alignItems: "flex-start",
          border: `1.5px solid ${colors.border}`,
          boxShadow: "0 2px 8px rgba(15,31,61,0.04)",
          transition: "background 0.3s ease",
        }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: colors.navActiveBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
              <path d="M9 1.5L10.5 7H16L11.5 10.5L13.5 16L9 12.5L4.5 16L6.5 10.5L2 7H7.5L9 1.5Z" stroke="#1A6BCC" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary }}>{t("dash_aiInsight")}</span>
              <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>just now</span>
            </div>
            <p style={{ fontSize: 14, color: colors.textSecondary, margin: "0 0 10px", lineHeight: 1.55 }}>
              {t("dash_aiInsightBody")}
            </p>
            <Link to="/ai-analysis" style={{ fontSize: 13, color: colors.accentBlue, fontWeight: 700, textDecoration: "none" }}>
              {t("dash_viewFullAnalysis")}
            </Link>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: colors.textPrimary, margin: 0, letterSpacing: "-0.01em" }}>{t("dash_vitalSigns")}</h2>
        <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500 }}>{t("dash_updatedAgo")}</span>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 14,
        marginBottom: 24,
      }}>
        {vitalCards.map((card) => (
          <VitalCard key={card.label} {...card} />
        ))}
      </div>

      <h2 style={{ fontSize: 17, fontWeight: 700, color: colors.textPrimary, margin: "0 0 14px", letterSpacing: "-0.01em" }}>{t("dash_quickActions")}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {[
          { labelKey: "dash_logReading" as const, color: "#1A6BCC", bg: "#EBF3FF", path: "/vitals/bp" },
          { labelKey: "dash_viewHistory" as const, color: "#0DC9B1", bg: "#E6FAF8", path: "/history" },
          { labelKey: "dash_askAI" as const, color: "#8B5CF6", bg: "#EDE9FE", path: "/ai-analysis" },
          { labelKey: "dash_viewAlerts" as const, color: "#EF4444", bg: "#FEE2E2", path: "/alerts" },
        ].map((a, i) => (
          <Link key={i} to={a.path} style={{
            flex: "1 1 140px",
            padding: "14px 10px",
            borderRadius: 14,
            background: a.bg,
            color: a.color,
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            textDecoration: "none",
            textAlign: "center",
            transition: "transform 0.15s",
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-1px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            {t(a.labelKey)}
          </Link>
        ))}
      </div>
    </div>
  );
}
