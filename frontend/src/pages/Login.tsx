import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ username: email, password });
      navigate("/dashboard");
    } catch {
      setError("Login failed. Please check your email and password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <div className="auth-brand">
          <div className="auth-brand-icon">D</div>
          <span>DevFlow AI</span>
        </div>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">YOUR DEVELOPMENT WORKSPACE</span>
          <h1>Build better.<br />Work smarter.</h1>
          <p>
            Bring your projects, tasks, and development workflow together
            in one organized workspace.
          </p>
        </div>

        <div className="auth-brand-footer">
          Intelligent project management for developers.
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-wrapper">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon">D</div>
            <span>DevFlow AI</span>
          </div>

          <span className="auth-eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="auth-subtitle">
            Enter your details below to access your workspace.
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>

            <button
              className="auth-submit-button"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Signing in..." : "Sign in to DevFlow"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create an account</Link>
          </p>

          <div className="auth-security-note">
            <span>🔒</span>
            Your workspace is protected by secure authentication.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;