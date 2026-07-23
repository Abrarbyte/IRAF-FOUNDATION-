import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/images/IRAF05.png";

const Login = ({ user, onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Simple frontend auth simulation
    // In a real app, this would call an API
    if (email && password.length >= 6) {
      // Simulate successful login (no backend needed)
      onLogin({ email, name: email.split("@")[0] });
      navigate("/");
    } else {
      setError("Password must be at least 6 characters.");
    }
  };

  const handleGoogleLogin = () => {
    // Simulate Google login (no backend needed)
    onLogin({ email: "user@gmail.com", name: "Google User" });
    navigate("/");
  };

  const handleFacebookLogin = () => {
    // Simulate Facebook login (no backend needed)
    onLogin({ email: "user@facebook.com", name: "Facebook User" });
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <img src={logo} alt="Intentional Research Action Foundation (IRAF) Logo" />
          <h2>Intentional Research Action Foundation (IRAF)</h2>
          <p>Intentional Research Action Foundation</p>
        </div>

        <h1 className="auth-title">Welcome Back</h1>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email Address
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>

          <div className="auth-forgot">
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit" className="auth-submit-btn">
            Login
          </button>
        </form>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <div className="auth-social-btns">
          <button
            type="button"
            className="auth-social-btn google"
            onClick={handleGoogleLogin}
          >
            <span className="social-icon">🔴</span>
            Continue with Gmail
          </button>

          <button
            type="button"
            className="auth-social-btn facebook"
            onClick={handleFacebookLogin}
          >
            <span className="social-icon">🔵</span>
            Continue with Facebook
          </button>
        </div>

        <p className="auth-footer-link">
          Don't have an account?{" "}
          <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
