import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/images/IRAF05.png";

const SignUp = ({ user, onLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Simulate successful registration
    setSuccess("Account created successfully! Logging you in...");
    setTimeout(() => {
      onLogin({ email, name });
      navigate("/");
    }, 1200);
  };

  const handleGoogleSignUp = () => {
    onLogin({ email: "user@gmail.com", name: "Google User" });
    navigate("/");
  };

  const handleFacebookSignUp = () => {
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

        <h1 className="auth-title">Create Account</h1>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </label>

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
              placeholder="Create a password (min. 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </label>

          <label>
            Confirm Password
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
            />
          </label>

          <button type="submit" className="auth-submit-btn">
            Sign Up
          </button>
        </form>

        <div className="auth-divider">
          <span>or sign up with</span>
        </div>

        <div className="auth-social-btns">
          <button
            type="button"
            className="auth-social-btn google"
            onClick={handleGoogleSignUp}
          >
            <span className="social-icon">🔴</span>
            Sign up with Gmail
          </button>

          <button
            type="button"
            className="auth-social-btn facebook"
            onClick={handleFacebookSignUp}
          >
            <span className="social-icon">🔵</span>
            Sign up with Facebook
          </button>
        </div>

        <p className="auth-footer-link">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
