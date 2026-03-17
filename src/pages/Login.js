import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = login(email, password);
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
            <div className="auth-side-icon">🔧</div>
            <h2>Welcome back to <span>MegaTools</span></h2>
            <p>Access 25+ free developer tools — PDF editors, image processors, code formatters, and more.</p>
            <div className="auth-side-features">
              <div className="auth-feature"><span className="auth-feature-icon">⚡</span> Lightning fast tools</div>
              <div className="auth-feature"><span className="auth-feature-icon">🔒</span> 100% privacy — no uploads</div>
              <div className="auth-feature"><span className="auth-feature-icon">💎</span> Completely free forever</div>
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
            <h2 className="auth-title-animate">Sign in to your account</h2>
            <p>Enter your credentials to continue</p>
          </div>
          {error && (
            <div className="auth-error">
              <span className="auth-error-icon">⚠</span>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="auth-form">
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
              <div className="auth-field-header">
                <label htmlFor="password">Password</label>
              </div>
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
                  autoComplete="current-password"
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
            </div>
            <button type="submit" className="auth-btn-creative" disabled={loading}>
              {loading ? (
                <span className="auth-spinner" />
              ) : (
                <>
                  <span>Sign In</span>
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
            Don't have an account? <Link to="/signup">Create one free →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
