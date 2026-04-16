import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";

interface GlucoseReading {
  time: string;
  value: number;
  label: string;
}

interface GlucoseStatus {
  color: string;
  bg: string;
  label: string;
}

function getStatus(v: number): GlucoseStatus {
  if (v < 70) return { color: "#DC2626", bg: "#FEE2E2", label: "Low" };
  if (v <= 99) return { color: "#16A34A", bg: "#DCFCE7", label: "Normal" };
  if (v <= 140) return { color: "#B45309", bg: "#FEF3C7", label: "Elevated" };
  return { color: "#DC2626", bg: "#FEE2E2", label: "High" };
}

export function VitalGlucosePage() {
  const { colors } = useApp();

  const readings: GlucoseReading[] = [
    { time: "06:00", value: 94, label: "Fasting" },
    { time: "07:30", value: 96, label: "Pre-meal" },
    { time: "09:30", value: 142, label: "Post-meal" },
    { time: "12:00", value: 104, label: "Pre-meal" },
    { time: "14:00", value: 156, label: "Post-meal" },
    { time: "17:00", value: 98, label: "Pre-meal" },
    { time: "19:00", value: 132, label: "Post-meal" },
    { time: "Now", value: 96, label: "Bedtime" },
  ];

  const min = 70, max = 180;
  const pts = readings.map((r, i) => ({
    x: i * (310 / (readings.length - 1)),
    y: 80 - ((r.value - min) / (max - min)) * 70 + 5,
    r,
  }));
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const targetTop = 80 - ((140 - min) / (max - min)) * 70 + 5;
  const targetBot = 80 - ((70 - min) / (max - min)) * 70 + 5;

  const log = [...readings].reverse();

  return (
    <div style={{ padding: "24px", maxWidth: 900, margin: "0 auto" }}>

      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <Link to="/dashboard" style={{
          width: 42, height: 42, borderRadius: 12, border: `1.5px solid ${colors.border}`,
          background: colors.cardBg, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 2px 8px rgba(15,31,61,0.06)", textDecoration: "none", transition: "background 0.3s",
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12 6L8 10L12 14" stroke={colors.textPrimary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.textPrimary, margin: 0 }}>Blood Glucose</h1>
          <p style={{ fontSize: 13, color: colors.textMuted, margin: 0, fontWeight: 500 }}>mg/dL · Today</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 }}>

        <div style={{
          background: colors.cardBg, borderRadius: 24, padding: "24px",
          boxShadow: "0 4px 16px rgba(15,31,61,0.08)", position: "relative", overflow: "hidden", transition: "background 0.3s",
        }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />

          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: "#DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M15 5C15 5 7 14 7 19C7 23.42 10.58 27 15 27C19.42 27 23 23.42 23 19C23 14 15 5 15 5Z" fill="#3B82F6" opacity="0.25" stroke="#3B82F6" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M10 20C10.5 22.5 12.5 24 15 24" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 52, fontWeight: 900, color: colors.textPrimary, letterSpacing: "-0.04em", lineHeight: 1 }}>96</span>
                <span style={{ fontSize: 16, color: "#3B82F6", fontWeight: 700 }}>mg/dL</span>
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#DCFCE7", borderRadius: 10, padding: "4px 12px" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#16A34A" }}>Within Target</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {[
              { label: "Fasting", value: "94", color: "#22C55E", bg: "#DCFCE7" },
              { label: "Peak Today", value: "156", color: "#DC2626", bg: "#FEE2E2" },
              { label: "Daily Avg", value: "115", color: "#3B82F6", bg: "#DBEAFE" },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, background: s.bg, borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
                <p style={{ fontSize: 15, fontWeight: 800, color: s.color, margin: "0 0 2px" }}>{s.value}</p>
                <p style={{ fontSize: 10, color: "#4A6080", margin: 0, fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: colors.cardBg, borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: colors.textPrimary, margin: "0 0 14px" }}>Glucose Reference Ranges</p>
          {[
            { label: "Low", range: "< 70", color: "#DC2626", bg: "#FEE2E2", note: "Hypoglycemia" },
            { label: "Fasting Normal", range: "70–99", color: "#22C55E", bg: "#DCFCE7", note: "Target" },
            { label: "Pre-Diabetes", range: "100–125", color: "#F59E0B", bg: "#FEF3C7", note: "Monitor" },
            { label: "Diabetic", range: "≥ 126", color: "#DC2626", bg: "#FEE2E2", note: "Consult Doctor" },
            { label: "Post-meal OK", range: "< 140", color: "#3B82F6", bg: "#DBEAFE", note: "2 hrs after eating" },
          ].map((row, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 10,
              paddingBottom: i < 4 ? 10 : 0, marginBottom: i < 4 ? 10 : 0,
              borderBottom: i < 4 ? `1px solid ${colors.borderLight}` : "none",
            }}>
              <div style={{ minWidth: 60, padding: "3px 6px", borderRadius: 6, background: row.bg, textAlign: "center" }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: row.color }}>{row.label}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: colors.textPrimary, flex: 1 }}>
                {row.range} <span style={{ fontWeight: 400, color: colors.textMuted }}>mg/dL</span>
              </span>
              <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>{row.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: colors.cardBg, borderRadius: 20, padding: "20px", marginBottom: 16, boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: colors.textPrimary, display: "block", marginBottom: 12 }}>Today's Pattern</span>
        <svg width="100%" height="100" viewBox="0 0 318 100" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="glcGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y={targetTop} width="318" height={targetBot - targetTop} fill="#DCFCE7" opacity="0.5" rx="2" />
          <line x1="0" y1={targetTop} x2="318" y2={targetTop} stroke="#22C55E" strokeWidth="1" strokeDasharray="5 3" opacity="0.5" />
          <line x1="0" y1={targetBot} x2="318" y2={targetBot} stroke="#22C55E" strokeWidth="1" strokeDasharray="5 3" opacity="0.5" />
          <path d={`${pathD} L ${pts[pts.length - 1].x} 100 L 0 100 Z`} fill="url(#glcGrad)" />
          <path d={pathD} stroke="#3B82F6" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((p, i) => {
            const s = getStatus(p.r.value);
            const isHigh = p.r.value > 140;
            return (
              <circle key={i} cx={p.x} cy={p.y} r={isHigh ? 5 : 3}
                fill={isHigh ? s.color : colors.cardBg} stroke={isHigh ? s.color : "#3B82F6"} strokeWidth="2" />
            );
          })}
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          {readings.map((r, i) => (
            <span key={i} style={{ fontSize: 10, color: colors.textMuted, fontWeight: 500 }}>{r.time}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10 }}>
          <div style={{ width: 16, height: 3, borderRadius: 2, background: "#22C55E", opacity: 0.5 }} />
          <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500 }}>Target range: 70–140 mg/dL</span>
        </div>
      </div>

      <h2 style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, margin: "0 0 10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>TODAY'S LOG</h2>
      <div style={{ background: colors.cardBg, borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
        {log.map((entry, i) => {
          const s = getStatus(entry.value);
          return (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "13px 18px",
              borderBottom: i < log.length - 1 ? `1px solid ${colors.borderLight}` : "none",
              background: entry.value > 140 ? "rgba(239,68,68,0.05)" : "transparent",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                <div>
                  <span style={{ fontSize: 14, color: colors.textPrimary, fontWeight: 600 }}>{entry.time}</span>
                  <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500, marginLeft: 8 }}>{entry.label}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 17, fontWeight: 800, color: colors.textPrimary }}>
                  {entry.value}
                  <span style={{ fontSize: 11, color: colors.textMuted, fontWeight: 500, marginLeft: 3 }}>mg/dL</span>
                </span>
                <div style={{ padding: "4px 10px", borderRadius: 6, background: s.bg }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.label}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
