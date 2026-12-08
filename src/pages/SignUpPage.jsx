import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Eye, EyeOff, Smartphone, UserCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';
import './AuthPages.css';

export function SignUpPage() {
  const navigate = useNavigate();
  const { signInDemo } = useAppState();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passError, setPassError] = useState('');
  const [socialNote, setSocialNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    if (!fullName.trim()) {
      setNameError('Please enter your full name.');
      valid = false;
    } else {
      setNameError('');
    }
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Enter a valid email address.');
      valid = false;
    } else {
      setEmailError('');
    }
    if (password.length < 8) {
      setPassError('Password must be at least 8 characters.');
      valid = false;
    } else {
      setPassError('');
    }
    if (valid) {
      signInDemo(fullName);
      navigate('/account');
    }
  };

  return (
    <div className="auth-shell">
      <header className="auth-header">
        <Link to="/" className="auth-brand">
          <span className="auth-brand__mark" aria-hidden="true">
            <Car size={20} strokeWidth={2} />
          </span>
          <span className="auth-brand__text">Routemate</span>
        </Link>
        <Link to="/" className="auth-back-link">
          Back to home
        </Link>
      </header>

      <main className="auth-card">
        <div className="auth-stack">
          <div>
            <h1 className="auth-title">Create your account</h1>
            <p className="auth-subtitle">
              Join verified drivers and passengers across North America.
            </p>
          </div>

          <div className="auth-social-grid-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() =>
                setSocialNote(
                  'Simulated Google sign-up selected—fill out your name and email below to continue.'
                )
              }
            >
              <UserCircle2 size={17} aria-hidden="true" />
              <span>Google</span>
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() =>
                setSocialNote(
                  'Simulated Apple sign-up selected—fill out your name and email below to continue.'
                )
              }
            >
              <Smartphone size={17} aria-hidden="true" />
              <span>Apple</span>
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

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="field-group">
              <label htmlFor="su-name" className="field-label">
                Full name
              </label>
              <input
                id="su-name"
                type="text"
                className="input-control"
                placeholder="Jordan Alvarez"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              {nameError && (
                <span role="alert" className="field-error">
                  {nameError}
                </span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="su-email" className="field-label">
                Email address
              </label>
              <input
                id="su-email"
                type="email"
                className="input-control"
                placeholder="jordan@domain.com"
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
              <label htmlFor="su-pass" className="field-label">
                Create password
              </label>
              <div className="input-with-icon">
                <input
                  id="su-pass"
                  type={showPassword ? 'text' : 'password'}
                  className="input-control"
                  style={{ paddingLeft: '14px', paddingRight: '42px' }}
                  placeholder="At least 8 characters"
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
              <span className="field-hint">
                Use 8+ characters with a number or symbol.
              </span>
              {passError && (
                <span role="alert" className="field-error">
                  {passError}
                </span>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Create account
            </Button>
          </form>

          <p className="auth-switch-text">
            Already have an account?{' '}
            <Link to="/log-in" className="auth-switch-link">
              Log in
            </Link>
          </p>
        </div>
      </main>

      <footer className="auth-footer">
        <p>© 2026 Routemate Mobility Inc.</p>
      </footer>
    </div>
  );
}
