import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NON_TOOL_PATHS = ["/", "/login", "/signup"];

function SignInNotification() {
  const { user } = useAuth();
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (user || dismissed) return;
    const alreadyShown = sessionStorage.getItem("signin_notification_shown");
    if (alreadyShown) return;

    if (!NON_TOOL_PATHS.includes(location.pathname)) {
      sessionStorage.setItem("signin_notification_shown", "1");
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, user, dismissed]);

  if (!visible) return null;

  return (
    <div className="signin-notification">
      <div className="signin-notification-content">
        <span className="signin-notification-icon">🔒</span>
        <span>Please <Link to="/login" className="signin-notification-link">sign in</Link> to save your work and access all features.</span>
        <button
          className="signin-notification-close"
          onClick={() => { setVisible(false); setDismissed(true); }}
          aria-label="Dismiss"
        >✕</button>
      </div>
    </div>
  );
}

export default SignInNotification;
