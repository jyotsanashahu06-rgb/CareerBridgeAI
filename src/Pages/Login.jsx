import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useApp } from "../Context/useApp";

export default function Login() {
  const [email, setEmail] = useState("student@gmail.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = login(email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setError("");
    navigate("/dashboard", { replace: true });
  };

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="visual-glow glow-one"></div>
        <div className="visual-glow glow-two"></div>

        <div className="visual-brand">
          <div className="brand-logo">
            <Sparkles size={20} />
          </div>
          <strong>CareerBridge AI</strong>
        </div>

        <div className="visual-content">
          <span className="eyebrow">SMART CAREER PLATFORM</span>

          <h1>
            Build your
            <br />
            <span>future</span> with
            <br />
            confidence.
          </h1>

          <p>
            Discover opportunities, improve your skills and
            move closer to your dream career.
          </p>

          <div className="career-illustration">
            <div className="sun"></div>

            <div className="mountain mountain-one"></div>
            <div className="mountain mountain-two"></div>

            <div className="person-shape">
              <div className="person-head"></div>
              <div className="person-body"></div>
              <div className="person-leg left"></div>
              <div className="person-leg right"></div>
            </div>

            <div className="floating-card card-one">
              Learn
            </div>

            <div className="floating-card card-two">
              Prepare
            </div>

            <div className="floating-card card-three">
              Get Hired
            </div>
          </div>
        </div>

        <div className="visual-footer">
          <span>Learn</span>
          <span>Prepare</span>
          <span>Apply</span>
          <span>Grow</span>
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-box">
          <div className="mobile-brand">
            <div className="brand-logo">
              <Sparkles size={18} />
            </div>
            CareerBridge AI
          </div>

          <div className="login-heading">
            <span className="login-welcome">WELCOME BACK</span>

            <h2>Sign in to continue</h2>

            <p>
              Access your personalized career dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <label>Email address</label>

            <div className="input-wrap">
              <Mail size={17} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@gmail.com"
              />
            </div>

            <label>Password</label>

            <div className="input-wrap">
              <LockKeyhole size={17} />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <div className="form-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <button type="button" className="text-button">
                Forgot password?
              </button>
            </div>

            <button className="primary-button login-button">
              Sign In
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="demo-box">
            <div className="demo-title">
              Demo Credentials
            </div>

            <p>
              Email:
              <strong> student@gmail.com</strong>
            </p>

            <p>
              Password:
              <strong> 123456</strong>
            </p>
          </div>

          <div className="login-bottom">
            New to CareerBridge?
            <button>Create an account</button>
          </div>
        </div>
      </section>
    </main>
  );
}