import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const passwordStrength = () => {
    if (!password) return { level: 0, label: "", color: "" };
    if (password.length < 6) return { level: 1, label: "Weak", color: "#ef4444" };
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const score = [password.length >= 8, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
    if (score <= 1) return { level: 1, label: "Weak", color: "#ef4444" };
    if (score === 2) return { level: 2, label: "Fair", color: "#f59e0b" };
    if (score === 3) return { level: 3, label: "Good", color: "#10b981" };
    return { level: 4, label: "Strong", color: "#059669" };
  };

  const strength = passwordStrength();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = signup(name, email, password);
      setLoading(false);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message);
      }
    }, 400);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-side">
          <div className="auth-side-orbs">
            <div className="auth-orb auth-orb-1" />
            <div className="auth-orb auth-orb-2" />
            <div className="auth-orb auth-orb-3" />
          </div>
          <div className="auth-side-content">
            <div className="auth-side-icon">🚀</div>
            <h2>Join <span>MegaTools</span></h2>
            <p>Create your free account and unlock the full suite of developer & productivity tools.</p>
            <div className="auth-side-features">
              <div className="auth-feature"><span className="auth-feature-icon">✅</span> No credit card required</div>
              <div className="auth-feature"><span className="auth-feature-icon">⚡</span> Instant access to all tools</div>
              <div className="auth-feature"><span className="auth-feature-icon">🌍</span> Works entirely in your browser</div>
            </div>
            <div className="auth-side-trust">
              <div className="auth-trust-avatars">
                <div className="auth-trust-avatar" style={{ background: '#2563eb' }}>J</div>
                <div className="auth-trust-avatar" style={{ background: '#7c3aed' }}>A</div>
                <div className="auth-trust-avatar" style={{ background: '#059669' }}>M</div>
                <div className="auth-trust-avatar" style={{ background: '#dc2626' }}>K</div>
              </div>
              <span className="auth-trust-text">Trusted by 10,000+ developers</span>
            </div>
          </div>
        </div>
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo-icon auth-logo-glow">M</div>
            <h2 className="auth-title-animate">Create your account</h2>
            <p>Get started for free — no strings attached</p>
          </div>
          {error && (
            <div className="auth-error">
              <span className="auth-error-icon">⚠</span>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`auth-field ${focused === 'name' ? 'auth-field-focused' : ''}`}>
              <label htmlFor="name">Full name</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">👤</span>
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  autoComplete="name"
                />
              </div>
            </div>
            <div className={`auth-field ${focused === 'email' ? 'auth-field-focused' : ''}`}>
              <label htmlFor="email">Email address</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">✉</span>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  autoComplete="email"
                />
              </div>
            </div>
            <div className={`auth-field ${focused === 'password' ? 'auth-field-focused' : ''}`}>
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔒</span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused(null)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="auth-toggle-pw"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
              {password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="strength-segment"
                        style={{
                          background: i <= strength.level ? strength.color : "#e2e8f0",
                        }}
                      />
                    ))}
                  </div>
                  <span className="strength-label" style={{ color: strength.color }}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>
            <div className={`auth-field ${focused === 'confirm' ? 'auth-field-focused' : ''}`}>
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔒</span>
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onFocus={() => setFocused('confirm')}
                  onBlur={() => setFocused(null)}
                  autoComplete="new-password"
                />
                {confirmPassword && (
                  <span className={`auth-match-icon ${confirmPassword === password && password ? 'match' : 'no-match'}`}>
                    {confirmPassword === password && password ? "✓" : "✗"}
                  </span>
                )}
              </div>
            </div>
            <button type="submit" className="auth-btn-creative" disabled={loading}>
              {loading ? (
                <span className="auth-spinner" />
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="auth-btn-arrow">→</span>
                </>
              )}
              <div className="auth-btn-shine" />
            </button>
          </form>
          <div className="auth-divider">
            <span>or</span>
          </div>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
