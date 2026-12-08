import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Eye, EyeOff, Phone, Smartphone, UserCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';
import './AuthPages.css';

export function LogInPage() {
  const navigate = useNavigate();
  const { signInDemo } = useAppState();

  const [view, setView] = useState('login'); // 'login' | 'recovery'
  const [email, setEmail] = useState('elena.martinez@blueroute.demo');
  const [password, setPassword] = useState('blueroute2026');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [socialNote, setSocialNote] = useState('');

  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    } else {
      setEmailError('');
    }
    if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters.');
      valid = false;
    } else {
      setPasswordError('');
    }
    if (valid) {
      signInDemo('Elena Martinez');
      navigate('/account');
    }
  };

  const handleSocialClick = (provider) => {
    setSocialNote(
      `Simulated ${provider} sign-in is ready—continuing as Elena Martinez or enter any email below.`
    );
  };

  const handleSendReset = () => {
    if (!resetEmail.trim() || !resetEmail.includes('@')) {
      setResetError('Please enter a valid email address.');
      setResetSent(false);
      return;
    }
    setResetError('');
    setResetSent(true);
  };

  return (
    <div className="auth-shell">
      <header className="auth-header">
        <Link to="/" className="auth-brand">
          <span className="auth-brand__mark" aria-hidden="true">
            <Car size={20} strokeWidth={2} />
          </span>
          <span className="auth-brand__text">BlueRoute</span>
        </Link>
        <Link to="/" className="auth-back-link">
          Back to home
        </Link>
      </header>

      <main className="auth-card">
        {view === 'login' ? (
          <div className="auth-stack">
            <div>
              <h1 className="auth-title">Welcome back</h1>
              <p className="auth-subtitle">
                Log in to manage your rides and tickets.
              </p>
            </div>

            {/* Social & Phone Sign-In */}
            <div className="auth-social-grid-3">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleSocialClick('Google')}
              >
                <UserCircle2 size={17} aria-hidden="true" />
                <span>Google</span>
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleSocialClick('Apple')}
              >
                <Smartphone size={17} aria-hidden="true" />
                <span>Apple</span>
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleSocialClick('Phone')}
              >
                <Phone size={17} aria-hidden="true" />
                <span>Phone</span>
              </Button>
            </div>

            {socialNote && (
              <p
                role="status"
                className="field-hint"
                style={{ color: 'var(--color-primary)', fontWeight: 500 }}
              >
                {socialNote}
              </p>
            )}

            <div className="auth-divider">
              <div className="auth-divider__line" />
              <span>or with email</span>
              <div className="auth-divider__line" />
            </div>

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              <div className="field-group">
                <label htmlFor="login-email" className="field-label">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="input-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                {emailError && (
                  <span role="alert" className="field-error">
                    {emailError}
                  </span>
                )}
              </div>

              <div className="field-group">
                <div className="auth-pass-header">
                  <label htmlFor="login-pass" className="field-label">
                    Password
                  </label>
                  <button
                    type="button"
                    className="auth-forgot-btn"
                    onClick={() => {
                      setResetEmail(email);
                      setResetSent(false);
                      setResetError('');
                      setView('recovery');
                    }}
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="input-with-icon">
                  <input
                    id="login-pass"
                    type={showPassword ? 'text' : 'password'}
                    className="input-control"
                    style={{ paddingLeft: '14px', paddingRight: '42px' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="input-icon-btn"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {passwordError && (
                  <span role="alert" className="field-error">
                    {passwordError}
                  </span>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Log in
              </Button>
            </form>

            <p className="auth-switch-text">
              New to BlueRoute?{' '}
              <Link to="/sign-up" className="auth-switch-link">
                Create an account
              </Link>
            </p>
          </div>
        ) : (
          <div className="auth-stack">
            <div>
              <h1 className="auth-title">Reset your password</h1>
              <p className="auth-subtitle">
                Enter your email and we will send a secure reset link.
              </p>
            </div>

            <div className="field-group">
              <label htmlFor="reset-email" className="field-label">
                Email address
              </label>
              <input
                id="reset-email"
                type="email"
                className="input-control"
                placeholder="you@domain.com"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />
              {resetError && (
                <span role="alert" className="field-error">
                  {resetError}
                </span>
              )}
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleSendReset}
            >
              Send reset link
            </Button>

            {resetSent && (
              <p
                role="status"
                className="field-hint"
                style={{ color: 'var(--color-success)', fontWeight: 600 }}
              >
                Reset link sent (simulated)! Check your inbox.
              </p>
            )}

            <button
              type="button"
              className="text-link-btn"
              style={{ textAlign: 'center' }}
              onClick={() => setView('login')}
            >
              Return to log in
            </button>
          </div>
        )}
      </main>

      <footer className="auth-footer">
        <p>© 2026 BlueRoute Mobility Inc.</p>
      </footer>
    </div>
  );
}
