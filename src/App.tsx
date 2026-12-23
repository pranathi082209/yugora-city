
import "./App.css";
import { useState } from "react";
import GovernmentLogin from "./GovernmentLogin";

const modules = [
  { icon: "🗑️", name: "CleanCity AI", desc: "Smart waste detection and management" },
  { icon: "🛣️", name: "RoadGuard AI", desc: "Road damage and pothole detection" },
  { icon: "🚦", name: "TrafficMind AI", desc: "Traffic monitoring and prediction" },
  { icon: "💧", name: "AquaSmart AI", desc: "Water leakage and supply monitoring" },
  { icon: "🛡️", name: "SafeCity AI", desc: "Emergency and public safety services" },
  { icon: "🌱", name: "AirCare AI", desc: "Air quality and pollution monitoring" },
  { icon: "🤖", name: "CityHelp AI", desc: "AI assistant and complaint tracking" },
];

function App() {
  const [loginType, setLoginType] = useState<"citizen" | "government" | null>(null);
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  // Government Login
  if (loginType === "government") {
    return (
      <GovernmentLogin onBack={() => setLoginType(null)} />
    );
  }

  // Citizen Login
  if (loginType === "citizen") {
    const handleSendOtp = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
        alert("Please enter a valid 10-digit Indian mobile number.");
        return;
      }

      setOtpSent(true);
      alert("Demo OTP screen opened. No real OTP has been sent.");
    };

    const handleVerifyOtp = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!/^\d{6}$/.test(otp)) {
        alert("Please enter a valid 6-digit OTP.");
        return;
      }

      alert("OTP verification backend is not connected yet.");
    };

    return (
      <main className="government-page">
        <div className="government-card">

          <button onClick={() => {
            setLoginType(null);
            setOtpSent(false);
            setOtp("");
          }}>
            ← Back to YUGORA
          </button>

          <div className="government-icon">👤</div>

          <h1>{otpSent ? "Verify OTP" : "Citizen Login"}</h1>

          <p className="government-subtitle">
            {otpSent
              ? `Enter the 6-digit OTP for +91 ${mobileNumber}`
              : "Access your YUGORA citizen account."}
          </p>

          {!otpSent ? (
            <form onSubmit={handleSendOtp}>
              <label htmlFor="citizenMobile">Mobile Number</label>

              <div className="mobile-input">
                <span>+91</span>
                <input
                  id="citizenMobile"
                  type="tel"
                  value={mobileNumber}
                  onChange={(event) =>
                    setMobileNumber(
                      event.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                  required
                />
              </div>

              <button type="submit">Send OTP</button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <label htmlFor="citizenOtp">Enter 6-digit OTP</label>

              <input
                id="citizenOtp"
                type="text"
                inputMode="numeric"
                value={otp}
                onChange={(event) =>
                  setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Enter OTP"
                maxLength={6}
                required
              />

              <button type="submit">Verify OTP</button>

              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setOtp("");
                }}
              >
                Change Mobile Number
              </button>
            </form>
          )}

          <p className="security-note">
            {otpSent
              ? "This is a frontend demonstration. Real OTP verification will be connected through a secure backend."
              : "Your mobile number will be used for secure citizen verification."}
          </p>

        </div>
      </main>
    );
  }

  // YUGORA Homepage
  return (
    <div className="app">
      <nav className="navbar">
        <h2>YUGORA<span>.</span></h2>
        <div>Intelligent City Platform</div>
      </nav>

      <main>
        <section className="hero">
          <p className="tag">SMARTER CITIES • BETTER LIVING</p>

          <h1>
            Building the Future with <span>YUGORA AI</span>
          </h1>

          <p>
            An intelligent city platform connecting citizens,
            government departments, AI and smart technologies
            to create safer, cleaner and smarter cities.
          </p>

          <button
            onClick={() =>
              document.getElementById("modules")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore YUGORA ↓
          </button>

          <div className="login-options">
            <h3>Choose Your Login</h3>

            <div className="login-buttons">
              <button onClick={() => {
                setMobileNumber("");
                setOtp("");
                setOtpSent(false);
                setLoginType("citizen");
              }}>
                👤 Citizen Login
              </button>

              <button onClick={() => setLoginType("government")}>
                🏛️ Government Login
              </button>
            </div>
          </div>
        </section>

        <section className="modules" id="modules">
          <h2>Explore Our Intelligent Modules</h2>

          <p>
            Seven connected technologies working together
            for smarter urban management.
          </p>

          <div className="module-grid">
            {modules.map((module) => (
              <div className="module-card" key={module.name}>
                <div className="module-icon">{module.icon}</div>
                <h3>{module.name}</h3>
                <p>{module.desc}</p>
                <button
                  onClick={() =>
                    alert(module.name + " module coming soon!")
                  }
                >
                  Explore Module
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 YUGORA AI | Intelligent City Platform</p>
      </footer>
    </div>
  );
}

export default App;
