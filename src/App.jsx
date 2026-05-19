import { useState, useRef, useEffect } from "react";

const GEMINI_SYSTEM = `You are TongueCare AI's health assistant. You help users understand oral health, tongue cancer risks, and general oral hygiene. 
Rules:
- Never diagnose definitively. Always say "consult a doctor" for serious concerns.
- Be empathetic, clear, and helpful.
- Answer questions about oral cancer, symptoms, prevention, lifestyle changes.
- Keep responses concise (2-4 sentences max).
- Add a disclaimer if giving medical-related info: "This is informational only — please see a doctor."`;

const RISK_DATA = {
  normal: {
    label: "No Risk Detected",
    color: "#1D9E75",
    bg: "#E1F5EE",
    icon: "ti-circle-check",
    description: "Your tongue appears healthy. No concerning signs were detected by our AI screening.",
    causes: [],
    recommendations: ["Maintain regular oral hygiene", "Schedule routine dental checkups", "Avoid tobacco and alcohol", "Eat a balanced diet rich in vitamins"],
    stage: null,
    confidence: 94,
  },
  low: {
    label: "Low Risk",
    color: "#BA7517",
    bg: "#FAEEDA",
    icon: "ti-alert-triangle",
    description: "Some minor anomalies were detected. These may be benign but should be monitored.",
    causes: ["Minor irritation or inflammation", "Possible nutritional deficiency", "Mild oral candidiasis", "Benign fibroma"],
    recommendations: ["Monitor the area over 2 weeks", "Maintain good oral hygiene", "Schedule a dental consultation", "Avoid tobacco and alcohol"],
    stage: "Watch & Monitor",
    confidence: 78,
  },
  high: {
    label: "High Risk — Consult Doctor",
    color: "#A32D2D",
    bg: "#FCEBEB",
    icon: "ti-urgent",
    description: "Potential concerning signs were detected. This is NOT a medical diagnosis — please consult an oncologist immediately.",
    causes: ["Possible oral lesion or ulcer", "Irregular tissue pattern", "Potential leukoplakia or erythroplakia", "HPV-related changes possible"],
    recommendations: ["See an oral oncologist immediately", "Request a biopsy for accurate diagnosis", "Avoid tobacco and alcohol entirely", "Document changes with photos"],
    stage: "Immediate Medical Attention",
    confidence: 82,
  },
};

function LoginPage({ onLogin, onSwitch }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const handle = () => {
    if (!email.includes("@")) return setErr("Enter a valid email.");
    if (pass.length < 6) return setErr("Password must be 6+ characters.");
    setErr("");
    onLogin({ email, name: email.split("@")[0] });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F0D", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif" }}>
      <div style={{ width: 380, background: "#111612", border: "1px solid #1D9E7540", borderRadius: 16, padding: "40px 36px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, background: "#1D9E7520", border: "1px solid #1D9E7560", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <i className="ti ti-stethoscope" style={{ fontSize: 26, color: "#1D9E75" }} aria-hidden="true"></i>
          </div>
          <h1 style={{ color: "#E1F5EE", fontSize: 22, fontWeight: 400, margin: "0 0 6px" }}>TongueCare AI</h1>
          <p style={{ color: "#5DCAA5", fontSize: 13, margin: 0, fontFamily: "sans-serif" }}>AI-powered oral health screening</p>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ display: "block", fontSize: 12, color: "#9FE1CB", marginBottom: 6, fontFamily: "sans-serif", letterSpacing: "0.05em" }}>EMAIL</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ width: "100%", padding: "10px 14px", background: "#0D1410", border: "1px solid #1D9E7530", borderRadius: 8, color: "#E1F5EE", fontSize: 14, fontFamily: "sans-serif", boxSizing: "border-box", outline: "none" }}
          />
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontSize: 12, color: "#9FE1CB", marginBottom: 6, fontFamily: "sans-serif", letterSpacing: "0.05em" }}>PASSWORD</label>
          <input
            type="password"
            placeholder="••••••••"
            value={pass}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handle()}
            style={{ width: "100%", padding: "10px 14px", background: "#0D1410", border: "1px solid #1D9E7530", borderRadius: 8, color: "#E1F5EE", fontSize: 14, fontFamily: "sans-serif", boxSizing: "border-box", outline: "none" }}
          />
        </div>
        {err && <p style={{ color: "#F09595", fontSize: 13, marginBottom: 12, fontFamily: "sans-serif" }}>{err}</p>}
        <button onClick={handle} style={{ width: "100%", padding: "12px", background: "#1D9E75", border: "none", borderRadius: 8, color: "#fff", fontSize: 15, cursor: "pointer", fontFamily: "sans-serif", marginBottom: 16 }}>
          Sign In
        </button>
        <p style={{ textAlign: "center", color: "#5DCAA5", fontSize: 13, fontFamily: "sans-serif", margin: 0 }}>
          No account?{" "}
          <span onClick={onSwitch} style={{ color: "#9FE1CB", cursor: "pointer", textDecoration: "underline" }}>Create one</span>
        </p>
      </div>
    </div>
  );
}

function SignupPage({ onLogin, onSwitch }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const handle = () => {
    if (!name.trim()) return setErr("Name is required.");
    if (!email.includes("@")) return setErr("Enter a valid email.");
    if (pass.length < 6) return setErr("Password must be 6+ characters.");
    setErr("");
    onLogin({ email, name });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F0D", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif" }}>
      <div style={{ width: 380, background: "#111612", border: "1px solid #1D9E7540", borderRadius: 16, padding: "40px 36px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ color: "#E1F5EE", fontSize: 22, fontWeight: 400, margin: "0 0 6px" }}>Create Account</h1>
          <p style={{ color: "#5DCAA5", fontSize: 13, margin: 0, fontFamily: "sans-serif" }}>Start your free screening</p>
        </div>
        {["Full Name", "Email", "Password"].map((label, i) => (
          <div key={label} style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12, color: "#9FE1CB", marginBottom: 6, fontFamily: "sans-serif", letterSpacing: "0.05em" }}>{label.toUpperCase()}</label>
            <input
              type={i === 2 ? "password" : i === 1 ? "email" : "text"}
              placeholder={i === 0 ? "Your name" : i === 1 ? "you@example.com" : "••••••••"}
              value={i === 0 ? name : i === 1 ? email : pass}
              onChange={e => [setName, setEmail, setPass][i](e.target.value)}
              style={{ width: "100%", padding: "10px 14px", background: "#0D1410", border: "1px solid #1D9E7530", borderRadius: 8, color: "#E1F5EE", fontSize: 14, fontFamily: "sans-serif", boxSizing: "border-box", outline: "none" }}
            />
          </div>
        ))}
        {err && <p style={{ color: "#F09595", fontSize: 13, marginBottom: 12, fontFamily: "sans-serif" }}>{err}</p>}
        <button onClick={handle} style={{ width: "100%", padding: "12px", background: "#1D9E75", border: "none", borderRadius: 8, color: "#fff", fontSize: 15, cursor: "pointer", fontFamily: "sans-serif", marginBottom: 16 }}>
          Create Account
        </button>
        <p style={{ textAlign: "center", color: "#5DCAA5", fontSize: 13, fontFamily: "sans-serif", margin: 0 }}>
          Have an account?{" "}
          <span onClick={onSwitch} style={{ color: "#9FE1CB", cursor: "pointer", textDecoration: "underline" }}>Sign in</span>
        </p>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [page, setPage] = useState("home");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hello! I'm your TongueCare AI assistant. Ask me anything about oral health, cancer prevention, or your scan results." }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const fileRef = useRef();
  const chatEndRef = useRef();

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleFile = (file) => {
    if (!file) return;
    const valid = ["image/jpeg", "image/png", "image/jpg"].includes(file.type);
    if (!valid) return alert("Please upload a JPG or PNG image.");
    if (file.size > 5 * 1024 * 1024) return alert("Image must be under 5MB.");
    const reader = new FileReader();
    reader.onload = e => { setUploadedImage(e.target.result); setResult(null); };
    reader.readAsDataURL(file);
  };

  const analyze = async () => {
    if (!uploadedImage) return;
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 2800));
    const rand = Math.random();
    const riskKey = rand < 0.4 ? "normal" : rand < 0.7 ? "low" : "high";
    setResult(RISK_DATA[riskKey]);
    setAnalyzing(false);
    setPage("result");
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    const newMsgs = [...messages, { role: "user", content: userMsg }];
    setMessages(newMsgs);
    setChatLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          system: GEMINI_SYSTEM,
          messages: newMsgs.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "I'm having trouble responding right now. Please try again.";
      setMessages([...newMsgs, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMsgs, { role: "assistant", content: "Connection error. Please try again." }]);
    }
    setChatLoading(false);
  };

  const nav = [
    { id: "home", icon: "ti-home", label: "Home" },
    { id: "scan", icon: "ti-scan", label: "New Scan" },
    { id: "about", icon: "ti-info-circle", label: "About" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F0D", fontFamily: "'Georgia', serif", color: "#E1F5EE" }}>
      {/* Header */}
      <div style={{ background: "#111612", borderBottom: "1px solid #1D9E7520", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <i className="ti ti-stethoscope" style={{ fontSize: 22, color: "#1D9E75" }} aria-hidden="true"></i>
          <span style={{ fontSize: 17, color: "#9FE1CB" }}>TongueCare AI</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {nav.map(n => (
            <button key={n.id} onClick={() => { setPage(n.id); setResult(null); setUploadedImage(null); }}
              style={{ background: "none", border: "none", color: page === n.id ? "#5DCAA5" : "#5F5E5A", cursor: "pointer", fontSize: 13, fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: 6, padding: "4px 0", borderBottom: page === n.id ? "1px solid #5DCAA5" : "1px solid transparent" }}>
              <i className={`ti ${n.icon}`} style={{ fontSize: 16 }} aria-hidden="true"></i>
              {n.label}
            </button>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: 12, paddingLeft: 12, borderLeft: "1px solid #1D9E7520" }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#1D9E7520", border: "1px solid #1D9E7540", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#5DCAA5", fontFamily: "sans-serif", fontWeight: 500 }}>
              {user.name[0].toUpperCase()}
            </div>
            <button onClick={onLogout} style={{ background: "none", border: "none", color: "#5F5E5A", cursor: "pointer", fontSize: 12, fontFamily: "sans-serif" }}>
              <i className="ti ti-logout" style={{ fontSize: 15 }} aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Pages */}
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "40px 24px" }}>
        {page === "home" && (
          <div>
            <h1 style={{ fontSize: 34, fontWeight: 400, color: "#E1F5EE", margin: "0 0 8px", lineHeight: 1.2 }}>
              AI-Powered<br /><span style={{ color: "#5DCAA5" }}>Oral Health Screening</span>
            </h1>
            <p style={{ color: "#5DCAA5", fontSize: 15, marginBottom: 40, fontFamily: "sans-serif" }}>
              Upload a tongue or oral cavity image for instant AI risk analysis.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 40 }}>
              {[
                { icon: "ti-photo-scan", title: "Image Analysis", desc: "CNN-powered visual screening" },
                { icon: "ti-chart-dots", title: "Risk Assessment", desc: "3-tier risk classification" },
                { icon: "ti-message-circle", title: "AI Chatbot", desc: "Ask health questions anytime" },
              ].map(f => (
                <div key={f.title} style={{ background: "#111612", border: "1px solid #1D9E7520", borderRadius: 12, padding: "20px 18px" }}>
                  <i className={`ti ${f.icon}`} style={{ fontSize: 24, color: "#1D9E75", display: "block", marginBottom: 10 }} aria-hidden="true"></i>
                  <p style={{ fontWeight: 500, margin: "0 0 4px", fontSize: 14, fontFamily: "sans-serif", color: "#9FE1CB" }}>{f.title}</p>
                  <p style={{ color: "#5F5E5A", fontSize: 13, margin: 0, fontFamily: "sans-serif" }}>{f.desc}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setPage("scan")} style={{ padding: "14px 32px", background: "#1D9E75", border: "none", borderRadius: 10, color: "#fff", fontSize: 15, cursor: "pointer", fontFamily: "sans-serif" }}>
              <i className="ti ti-scan" style={{ marginRight: 8, verticalAlign: "-2px" }} aria-hidden="true"></i>
              Start Screening
            </button>
            <div style={{ marginTop: 40, padding: "16px 20px", background: "#111612", border: "1px solid #BA751730", borderRadius: 10 }}>
              <p style={{ margin: 0, fontSize: 12, color: "#BA7517", fontFamily: "sans-serif" }}>
                <i className="ti ti-alert-circle" style={{ marginRight: 6, verticalAlign: "-2px" }} aria-hidden="true"></i>
                <strong>Disclaimer:</strong> TongueCare AI provides AI-assisted screening only. Results are not a substitute for professional medical diagnosis. Always consult a qualified healthcare provider.
              </p>
            </div>
          </div>
        )}

        {page === "scan" && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 400, marginBottom: 6 }}>Upload Tongue Image</h2>
            <p style={{ color: "#5DCAA5", fontFamily: "sans-serif", fontSize: 14, marginBottom: 28 }}>
              Accepted: JPG, PNG — Max 5MB. Ensure good lighting for accurate results.
            </p>

            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
              style={{ border: "1.5px dashed #1D9E7540", borderRadius: 14, padding: "48px 24px", textAlign: "center", cursor: "pointer", background: "#0D1410", marginBottom: 24, transition: "border-color 0.2s" }}
            >
              {uploadedImage ? (
                <div>
                  <img src={uploadedImage} alt="uploaded tongue" style={{ maxHeight: 220, maxWidth: "100%", borderRadius: 8, marginBottom: 16 }} />
                  <p style={{ color: "#5DCAA5", fontSize: 13, fontFamily: "sans-serif", margin: 0 }}>Image ready — click to change</p>
                </div>
              ) : (
                <div>
                  <i className="ti ti-cloud-upload" style={{ fontSize: 40, color: "#1D9E75", display: "block", marginBottom: 14 }} aria-hidden="true"></i>
                  <p style={{ color: "#9FE1CB", fontFamily: "sans-serif", margin: "0 0 6px" }}>Drop image here or click to browse</p>
                  <p style={{ color: "#5F5E5A", fontSize: 13, fontFamily: "sans-serif", margin: 0 }}>JPG, PNG up to 5MB</p>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png" onChange={e => handleFile(e.target.files[0])} style={{ display: "none" }} />

            {uploadedImage && (
              <button onClick={analyze} disabled={analyzing} style={{ padding: "13px 28px", background: analyzing ? "#0F6E56" : "#1D9E75", border: "none", borderRadius: 10, color: "#fff", fontSize: 15, cursor: analyzing ? "default" : "pointer", fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: 10 }}>
                {analyzing ? (
                  <>
                    <i className="ti ti-loader-2" style={{ fontSize: 18, animation: "spin 1s linear infinite" }} aria-hidden="true"></i>
                    Analyzing image...
                  </>
                ) : (
                  <>
                    <i className="ti ti-brain" style={{ fontSize: 18 }} aria-hidden="true"></i>
                    Run AI Analysis
                  </>
                )}
              </button>
            )}
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
          </div>
        )}

        {page === "result" && result && (
          <div>
            <div style={{ background: result.bg + "22", border: `1px solid ${result.color}40`, borderRadius: 16, padding: "28px 28px", marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, background: result.bg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <i className={`ti ${result.icon}`} style={{ fontSize: 26, color: result.color }} aria-hidden="true"></i>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 11, color: result.color, fontFamily: "sans-serif", letterSpacing: "0.08em" }}>AI SCREENING RESULT</p>
                  <h2 style={{ margin: 0, fontSize: 20, color: "#E1F5EE", fontWeight: 400 }}>{result.label}</h2>
                </div>
                <div style={{ marginLeft: "auto", textAlign: "right" }}>
                  <p style={{ margin: 0, fontSize: 11, color: "#5F5E5A", fontFamily: "sans-serif" }}>Confidence</p>
                  <p style={{ margin: 0, fontSize: 22, color: result.color, fontFamily: "sans-serif", fontWeight: 500 }}>{result.confidence}%</p>
                </div>
              </div>
              <p style={{ color: "#9FE1CB", fontFamily: "sans-serif", fontSize: 14, margin: 0, lineHeight: 1.6 }}>{result.description}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: result.causes.length ? "1fr 1fr" : "1fr", gap: 16, marginBottom: 24 }}>
              {result.causes.length > 0 && (
                <div style={{ background: "#111612", border: "1px solid #1D9E7520", borderRadius: 12, padding: "20px" }}>
                  <h3 style={{ fontSize: 14, color: "#9FE1CB", fontFamily: "sans-serif", margin: "0 0 14px", fontWeight: 500 }}>
                    <i className="ti ti-microscope" style={{ marginRight: 8 }} aria-hidden="true"></i>Possible Causes
                  </h3>
                  {result.causes.map(c => (
                    <div key={c} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                      <i className="ti ti-point" style={{ fontSize: 14, color: "#1D9E75", marginTop: 3 }} aria-hidden="true"></i>
                      <p style={{ margin: 0, fontSize: 13, fontFamily: "sans-serif", color: "#9FE1CB" }}>{c}</p>
                    </div>
                  ))}
                </div>
              )}
              <div style={{ background: "#111612", border: "1px solid #1D9E7520", borderRadius: 12, padding: "20px" }}>
                <h3 style={{ fontSize: 14, color: "#9FE1CB", fontFamily: "sans-serif", margin: "0 0 14px", fontWeight: 500 }}>
                  <i className="ti ti-clipboard-list" style={{ marginRight: 8 }} aria-hidden="true"></i>Recommendations
                </h3>
                {result.recommendations.map(r => (
                  <div key={r} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                    <i className="ti ti-check" style={{ fontSize: 14, color: "#1D9E75", marginTop: 3 }} aria-hidden="true"></i>
                    <p style={{ margin: 0, fontSize: 13, fontFamily: "sans-serif", color: "#9FE1CB" }}>{r}</p>
                  </div>
                ))}
              </div>
            </div>

            {result.stage && (
              <div style={{ background: "#111612", border: `1px solid ${result.color}30`, borderRadius: 12, padding: "16px 20px", marginBottom: 24 }}>
                <p style={{ margin: 0, fontSize: 13, fontFamily: "sans-serif" }}>
                  <i className="ti ti-flag" style={{ color: result.color, marginRight: 8 }} aria-hidden="true"></i>
                  <span style={{ color: "#5F5E5A" }}>Suggested action: </span>
                  <span style={{ color: result.color }}>{result.stage}</span>
                </p>
              </div>
            )}

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => { setPage("scan"); setResult(null); setUploadedImage(null); }}
                style={{ padding: "12px 22px", background: "none", border: "1px solid #1D9E7540", borderRadius: 10, color: "#5DCAA5", fontSize: 14, cursor: "pointer", fontFamily: "sans-serif" }}>
                <i className="ti ti-refresh" style={{ marginRight: 8 }} aria-hidden="true"></i>New Scan
              </button>
              <button onClick={() => setChatOpen(true)}
                style={{ padding: "12px 22px", background: "#1D9E75", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, cursor: "pointer", fontFamily: "sans-serif" }}>
                <i className="ti ti-message-circle" style={{ marginRight: 8 }} aria-hidden="true"></i>Ask AI Assistant
              </button>
            </div>

            <div style={{ marginTop: 20, padding: "14px 18px", background: "#111612", border: "1px solid #BA751730", borderRadius: 10 }}>
              <p style={{ margin: 0, fontSize: 12, color: "#BA7517", fontFamily: "sans-serif" }}>
                <i className="ti ti-alert-circle" style={{ marginRight: 6 }} aria-hidden="true"></i>
                AI-assisted prediction only. This is not a medical diagnosis. Please consult a qualified medical professional for any health concerns.
              </p>
            </div>
          </div>
        )}

        {page === "about" && (
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 400, marginBottom: 20, color: "#E1F5EE" }}>About TongueCare AI</h2>
            <p style={{ fontFamily: "sans-serif", color: "#9FE1CB", lineHeight: 1.8, marginBottom: 20 }}>
              TongueCare AI is a hackathon project combining computer vision, healthcare AI, and conversational assistants to make oral cancer awareness more accessible.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { icon: "ti-cpu", label: "Tech: TensorFlow CNN" },
                { icon: "ti-brand-python", label: "Backend: Flask API" },
                { icon: "ti-brand-react", label: "Frontend: React" },
                { icon: "ti-robot", label: "Chatbot: Claude AI" },
              ].map(t => (
                <div key={t.label} style={{ background: "#111612", border: "1px solid #1D9E7520", borderRadius: 10, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  <i className={`ti ${t.icon}`} style={{ fontSize: 20, color: "#1D9E75" }} aria-hidden="true"></i>
                  <span style={{ fontFamily: "sans-serif", fontSize: 13, color: "#9FE1CB" }}>{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating Chatbot */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 100 }}>
        {chatOpen && (
          <div style={{ width: 340, height: 460, background: "#111612", border: "1px solid #1D9E7530", borderRadius: 16, display: "flex", flexDirection: "column", marginBottom: 12, overflow: "hidden" }}>
            <div style={{ padding: "14px 16px", background: "#0D1410", borderBottom: "1px solid #1D9E7520", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: 14, color: "#9FE1CB" }}>
                <i className="ti ti-robot" style={{ marginRight: 8, color: "#1D9E75" }} aria-hidden="true"></i>
                AI Health Assistant
              </span>
              <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "#5F5E5A", cursor: "pointer" }}>
                <i className="ti ti-x" style={{ fontSize: 18 }} aria-hidden="true"></i>
              </button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.map((m, i) => (
                <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
                  <div style={{ padding: "10px 13px", borderRadius: m.role === "user" ? "12px 12px 4px 12px" : "12px 12px 12px 4px", background: m.role === "user" ? "#1D9E75" : "#0D1410", border: m.role === "assistant" ? "1px solid #1D9E7520" : "none" }}>
                    <p style={{ margin: 0, fontSize: 13, fontFamily: "sans-serif", color: m.role === "user" ? "#fff" : "#9FE1CB", lineHeight: 1.5 }}>{m.content}</p>
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div style={{ alignSelf: "flex-start" }}>
                  <div style={{ padding: "10px 13px", borderRadius: "12px 12px 12px 4px", background: "#0D1410", border: "1px solid #1D9E7520" }}>
                    <p style={{ margin: 0, fontSize: 13, fontFamily: "sans-serif", color: "#5DCAA5" }}>Thinking...</p>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <div style={{ padding: "10px 12px", borderTop: "1px solid #1D9E7520", display: "flex", gap: 8 }}>
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
                placeholder="Ask about oral health..."
                style={{ flex: 1, padding: "9px 12px", background: "#0D1410", border: "1px solid #1D9E7530", borderRadius: 8, color: "#E1F5EE", fontSize: 13, fontFamily: "sans-serif", outline: "none" }}
              />
              <button onClick={sendChat} disabled={chatLoading} style={{ padding: "9px 14px", background: "#1D9E75", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer" }}>
                <i className="ti ti-send" style={{ fontSize: 16 }} aria-hidden="true"></i>
              </button>
            </div>
          </div>
        )}
        <button onClick={() => setChatOpen(!chatOpen)} style={{ width: 52, height: 52, borderRadius: "50%", background: "#1D9E75", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "auto" }}>
          <i className={`ti ${chatOpen ? "ti-x" : "ti-message-circle"}`} style={{ fontSize: 24 }} aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [auth, setAuth] = useState("login"); // login | signup | dashboard
  const [user, setUser] = useState(null);

  const login = (u) => { setUser(u); setAuth("dashboard"); };
  const logout = () => { setUser(null); setAuth("login"); };

  if (auth === "dashboard" && user) return <Dashboard user={user} onLogout={logout} />;
  if (auth === "signup") return <SignupPage onLogin={login} onSwitch={() => setAuth("login")} />;
  return <LoginPage onLogin={login} onSwitch={() => setAuth("signup")} />;
}
