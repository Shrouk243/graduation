import { Link } from "react-router-dom";
import { useState } from "react";

export function SignupPage() {
  const [step, setStep] = useState(1);
  const [dob, setDob] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [blood, setBlood] = useState("");

  const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#FAFBFE",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
      padding: "24px",
    }}>
      <div style={{ width: "100%", maxWidth: 500 }}>

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 36 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "linear-gradient(135deg, #0F2A5C, #1A6BCC)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
              <path d="M5 10H9V6H11V10H15" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="10" cy="10" r="8" stroke="white" strokeWidth="1.4" opacity="0.4"/>
            </svg>
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#0F1F3D", letterSpacing: "-0.02em" }}>HealthSync</span>
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
          {[1, 2].map(s => (
            <div key={s} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: s <= step ? "#1A6BCC" : "#E4EBF5",
              transition: "background 0.3s",
            }} />
          ))}
        </div>
        <p style={{ fontSize: 12, color: "#B0C4DE", fontWeight: 600, margin: "0 0 20px", letterSpacing: "0.05em" }}>
          STEP {step} OF 2
        </p>

        {/* Card */}
        <div style={{
          background: "white",
          borderRadius: 24,
          padding: "36px 40px",
          boxShadow: "0 8px 40px rgba(15,31,61,0.08)",
          border: "1px solid #E4EBF5",
        }}>

          {step === 1 ? (
            <>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F1F3D", margin: "0 0 4px", letterSpacing: "-0.03em" }}>
                Create your account
              </h1>
              <p style={{ fontSize: 15, color: "#8BA3C0", margin: "0 0 28px", fontWeight: 500 }}>
                Start your health journey today.
              </p>

              {/* Name row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                {["First name", "Last name"].map((label, i) => (
                  <div key={i}>
                    <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px" }}>{label}</p>
                    <div style={{
                      background: "#F8FAFD",
                      border: "1.5px solid #E4EBF5",
                      borderRadius: 12,
                      padding: "0 14px",
                      height: 48,
                      display: "flex",
                      alignItems: "center",
                    }}>
                      <input
                        placeholder={i === 0 ? "Ahmad" : "Al-Rashidi"}
                        style={{ border: "none", background: "transparent", fontSize: 15, color: "#0F1F3D", outline: "none", width: "100%", fontFamily: "inherit", fontWeight: 500 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Email */}
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px" }}>Email</p>
                <div style={{
                  background: "#F8FAFD",
                  border: "1.5px solid #E4EBF5",
                  borderRadius: 12,
                  padding: "0 14px",
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M2.5 4.5H15.5C15.78 4.5 16 4.72 16 5V13C16 13.28 15.78 13.5 15.5 13.5H2.5C2.22 13.5 2 13.28 2 13V5C2 4.72 2.22 4.5 2.5 4.5Z" stroke="#B0C4DE" strokeWidth="1.4"/>
                    <path d="M2 5.5L9 10L16 5.5" stroke="#B0C4DE" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    style={{ border: "none", background: "transparent", fontSize: 15, color: "#0F1F3D", outline: "none", flex: 1, fontFamily: "inherit", fontWeight: 500 }}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px" }}>Password</p>
                <div style={{
                  background: "#EBF3FF",
                  border: "1.5px solid #C3DAFE",
                  borderRadius: 12,
                  padding: "0 14px",
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="3.5" y="8.5" width="11" height="8" rx="1.5" stroke="#1A6BCC" strokeWidth="1.4"/>
                    <path d="M6 8.5V5.5C6 3.84 7.34 2.5 9 2.5C10.66 2.5 12 3.84 12 5.5V8.5" stroke="#1A6BCC" strokeWidth="1.4" strokeLinecap="round"/>
                    <circle cx="9" cy="13" r="1.2" fill="#1A6BCC"/>
                  </svg>
                  <input
                    type="password"
                    placeholder="Min. 8 characters"
                    style={{ border: "none", background: "transparent", fontSize: 15, color: "#0F1F3D", outline: "none", flex: 1, fontFamily: "inherit", fontWeight: 500 }}
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px" }}>Confirm Password</p>
                <div style={{
                  background: "#F8FAFD",
                  border: "1.5px solid #E4EBF5",
                  borderRadius: 12,
                  padding: "0 14px",
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="3.5" y="8.5" width="11" height="8" rx="1.5" stroke="#B0C4DE" strokeWidth="1.4"/>
                    <path d="M6 8.5V5.5C6 3.84 7.34 2.5 9 2.5C10.66 2.5 12 3.84 12 5.5V8.5" stroke="#B0C4DE" strokeWidth="1.4" strokeLinecap="round"/>
                    <circle cx="9" cy="13" r="1.2" fill="#B0C4DE"/>
                  </svg>
                  <input
                    type="password"
                    placeholder="Re-enter password"
                    style={{ border: "none", background: "transparent", fontSize: 15, color: "#0F1F3D", outline: "none", flex: 1, fontFamily: "inherit", fontWeight: 500 }}
                  />
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: 52,
                  borderRadius: 14,
                  background: "#0F2A5C",
                  color: "white",
                  fontSize: 16,
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "-0.01em",
                  marginBottom: 20,
                  border: "none",
                  fontFamily: "inherit",
                }}
              >
                Continue
              </button>

              <p style={{ textAlign: "center", fontSize: 14, color: "#8BA3C0", margin: 0, fontWeight: 500 }}>
                Already have an account?{" "}
                <Link to="/login" style={{ color: "#1A6BCC", fontWeight: 700, textDecoration: "none" }}>Sign in</Link>
              </p>
            </>
          ) : (
            <>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F1F3D", margin: "0 0 4px", letterSpacing: "-0.03em" }}>
                Health profile
              </h1>
              <p style={{ fontSize: 15, color: "#8BA3C0", margin: "0 0 24px", fontWeight: 500 }}>
                Help us personalize your experience.
              </p>

              {/* Date of birth */}
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px" }}>Date of Birth</p>
                <div style={{
                  background: "#F8FAFD",
                  border: "1.5px solid #E4EBF5",
                  borderRadius: 12,
                  padding: "0 14px",
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="2" y="4" width="14" height="12" rx="2" stroke="#B0C4DE" strokeWidth="1.4"/>
                    <path d="M5.5 2V5M12.5 2V5M2 7.5H16" stroke="#B0C4DE" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  <input
                    type="date"
                    value={dob}
                    onChange={e => setDob(e.target.value)}
                    style={{ border: "none", background: "transparent", fontSize: 15, color: "#0F1F3D", outline: "none", flex: 1, fontFamily: "inherit", fontWeight: 500 }}
                  />
                </div>
              </div>

              {/* Height / Weight */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                {[
                  { label: "Height", placeholder: "cm", value: height, setter: setHeight },
                  { label: "Weight", placeholder: "kg", value: weight, setter: setWeight },
                ].map((f, i) => (
                  <div key={i}>
                    <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 8px" }}>{f.label}</p>
                    <div style={{
                      background: "#F8FAFD",
                      border: "1.5px solid #E4EBF5",
                      borderRadius: 12,
                      padding: "0 14px",
                      height: 48,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}>
                      <input
                        type="number"
                        placeholder="—"
                        value={f.value}
                        onChange={e => f.setter(e.target.value)}
                        style={{ border: "none", background: "transparent", fontSize: 15, color: "#0F1F3D", outline: "none", flex: 1, fontFamily: "inherit", fontWeight: 500 }}
                      />
                      <span style={{ fontSize: 13, color: "#B0C4DE", fontWeight: 600 }}>{f.placeholder}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Blood type */}
              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#8BA3C0", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px" }}>Blood Type</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {bloodTypes.map(bt => (
                    <button
                      key={bt}
                      onClick={() => setBlood(bt)}
                      style={{
                        width: 52,
                        height: 42,
                        borderRadius: 10,
                        border: `1.5px solid ${blood === bt ? "#1A6BCC" : "#E4EBF5"}`,
                        background: blood === bt ? "#EBF3FF" : "#F8FAFD",
                        color: blood === bt ? "#1A6BCC" : "#4A6080",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all 0.15s",
                      }}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skip note */}
              <p style={{ fontSize: 12, color: "#B0C4DE", margin: "0 0 20px", fontWeight: 500 }}>
                These fields are optional and can be updated in your profile anytime.
              </p>

              {/* CTA */}
              <Link to="/dashboard" style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: 52,
                borderRadius: 14,
                background: "linear-gradient(135deg, #0F2A5C, #1A6BCC)",
                color: "white",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "-0.01em",
                marginBottom: 12,
                textDecoration: "none",
              }}>
                Create Account
              </Link>

              <button
                onClick={() => setStep(1)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: 44,
                  borderRadius: 12,
                  background: "none",
                  border: "1.5px solid #E4EBF5",
                  color: "#8BA3C0",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
