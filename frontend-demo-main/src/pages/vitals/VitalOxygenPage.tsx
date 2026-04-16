import { Link } from "react-router-dom";
import { useApp } from "../../contexts/AppContext";

interface OxygenReading {
  time: string;
  value: number;
}

export function VitalOxygenPage() {
  const { colors } = useApp();

  const readings: OxygenReading[] = [
    { time: "06:00", value: 97 },
    { time: "08:00", value: 98 },
    { time: "10:00", value: 98 },
    { time: "12:00", value: 97 },
    { time: "14:00", value: 96 },
    { time: "16:00", value: 97 },
    { time: "18:00", value: 98 },
    { time: "Now", value: 98 },
  ];

  const min = 94, max = 100;
  const pts = readings.map((r, i) => ({
    x: i * (300 / (readings.length - 1)),
    y: 80 - ((r.value - min) / (max - min)) * 70 + 5,
  }));
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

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
          <h1 style={{ fontSize: 22, fontWeight: 800, color: colors.textPrimary, margin: 0 }}>Blood Oxygen</h1>
          <p style={{ fontSize: 13, color: colors.textMuted, margin: 0, fontWeight: 500 }}>SpO₂ · Today</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 16 }}>

        <div style={{
          background: colors.cardBg, borderRadius: 24, padding: "28px",
          boxShadow: "0 4px 16px rgba(15,31,61,0.08)",
          display: "flex", flexDirection: "column", alignItems: "center",
          position: "relative", overflow: "hidden", transition: "background 0.3s",
        }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,201,177,0.12) 0%, transparent 70%)" }} />

          <div style={{ position: "relative", width: 160, height: 160, marginBottom: 16 }}>
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="68" fill="none" stroke={colors.borderLight} strokeWidth="14" />
              <circle cx="80" cy="80" r="68" fill="none" stroke="#0DC9B1" strokeWidth="14"
                strokeDasharray={`${0.98 * 2 * Math.PI * 68} ${2 * Math.PI * 68}`}
                strokeLinecap="round"
                transform="rotate(-90 80 80)" />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 44, fontWeight: 900, color: colors.textPrimary, letterSpacing: "-0.03em", lineHeight: 1 }}>98</span>
              <span style={{ fontSize: 18, color: "#0DC9B1", fontWeight: 700 }}>%</span>
              <span style={{ fontSize: 12, color: colors.textMuted, fontWeight: 500, marginTop: 4 }}>SpO₂</span>
            </div>
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#DCFCE7", borderRadius: 20, padding: "8px 18px", marginBottom: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E" }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: "#16A34A" }}>Excellent · Normal Range</span>
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            {[{ label: "Min Today", value: "96%" }, { label: "Max Today", value: "99%" }, { label: "Avg 7 Days", value: "97.4%" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <p style={{ fontSize: 16, fontWeight: 800, color: colors.textPrimary, margin: "0 0 2px" }}>{s.value}</p>
                <p style={{ fontSize: 11, color: colors.textMuted, margin: 0, fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: colors.cardBg, borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
          <div style={{ padding: "16px 18px", borderBottom: `1px solid ${colors.borderLight}` }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: colors.textPrimary }}>Reading History</span>
          </div>
          {readings.slice(-5).reverse().map((r, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "13px 18px",
              borderBottom: i < 4 ? `1px solid ${colors.borderLight}` : "none",
            }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.value >= 97 ? "#22C55E" : r.value >= 95 ? "#F59E0B" : "#EF4444" }} />
                <span style={{ fontSize: 14, color: colors.textPrimary, fontWeight: 600 }}>{r.time}</span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: colors.textPrimary }}>{r.value}%</span>
                <div style={{ padding: "4px 10px", borderRadius: 6, background: r.value >= 97 ? "#DCFCE7" : "#FEF3C7" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: r.value >= 97 ? "#16A34A" : "#B45309" }}>
                    {r.value >= 97 ? "Normal" : "Low"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: colors.cardBg, borderRadius: 20, padding: "20px", marginBottom: 14, boxShadow: "0 2px 8px rgba(15,31,61,0.06)", transition: "background 0.3s" }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: colors.textPrimary, display: "block", marginBottom: 14 }}>Today's Readings</span>
        <svg width="100%" height="100" viewBox="0 0 310 100" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="o2Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0DC9B1" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0DC9B1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="8" width="310" height="55" fill="#E6FAF8" rx="4" opacity="0.5" />
          <line x1="0" y1="8" x2="310" y2="8" stroke="#0DC9B1" strokeWidth="1" strokeDasharray="5 3" opacity="0.5" />
          <path d={`${pathD} L 300 100 L 0 100 Z`} fill="url(#o2Grad)" />
          <path d={pathD} stroke="#0DC9B1" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={i === pts.length - 1 ? 5 : 3} fill={i === pts.length - 1 ? "#0DC9B1" : colors.cardBg} stroke="#0DC9B1" strokeWidth="2" />
          ))}
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          {readings.map((r, i) => (
            <span key={i} style={{ fontSize: 10, color: colors.textMuted, fontWeight: 500 }}>{r.time}</span>
          ))}
        </div>
      </div>

      <div style={{ background: colors.navActiveBg, borderRadius: 16, padding: "16px 18px", border: `1px solid ${colors.border}` }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: colors.accentBlue, margin: "0 0 6px" }}>About SpO₂</p>
        <p style={{ fontSize: 13, color: colors.textSecondary, margin: 0, lineHeight: 1.55 }}>
          Normal SpO₂ is 95–100%. Below 90% requires immediate medical attention. Readings can vary with movement or cold hands.
        </p>
      </div>
    </div>
  );
}
