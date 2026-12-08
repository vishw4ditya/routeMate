import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Car,
  ChevronDown,
  Menu,
  PlusCircle,
  Shield,
  User,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import './Header.css';

export function Header({ variant = 'solid' }) {
  const { language, setLanguage, user } = useAppState();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();

  const isAccountPage = location.pathname === '/account';
  const isPublishPage = location.pathname === '/publish-a-ride';
  const isHelpPage = location.pathname === '/help-and-safety';
  const isRidePage =
    location.pathname === '/find-a-ride' || location.pathname.startsWith('/ride');

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const headerClass =
    variant === 'hero' ? 'site-header site-header--hero' : 'site-header';

  return (
    <header className={headerClass}>
      <div className="container site-header__bar">
        <Link to="/" className="brand-link">
          <span className="brand-mark" aria-hidden="true">
            <Car size={20} strokeWidth={2} />
          </span>
          <span className="brand-wordmark">BlueRoute</span>
        </Link>

        <nav aria-label="Primary" className="primary-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/find-a-ride"
            className={`nav-link ${isRidePage ? 'nav-link--active' : ''}`}
          >
            Carpool
          </NavLink>
          <NavLink
            to="/bus"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            Bus
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/publish-a-ride"
            className={`nav-link ${isPublishPage ? 'nav-link--active' : ''}`}
          >
            Publish
          </NavLink>

          <div className="more-dropdown" ref={moreRef}>
            <button
              type="button"
              className={`more-btn ${isHelpPage || isAccountPage ? 'nav-link--active' : ''}`}
              aria-expanded={moreOpen}
              aria-controls="header-more-menu"
              onClick={() => setMoreOpen((v) => !v)}
            >
              <span>More</span>
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {moreOpen && (
              <div id="header-more-menu" className="more-menu" role="menu">
                <Link
                  to="/publish-a-ride"
                  className="more-menu__item"
                  role="menuitem"
                >
                  <PlusCircle
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Publish a ride</span>
                </Link>
                <Link
                  to="/help-and-safety"
                  className="more-menu__item"
                  role="menuitem"
                >
                  <Shield
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Help &amp; safety</span>
                </Link>
                <Link
                  to="/account"
                  className="more-menu__item"
                  role="menuitem"
                >
                  <User
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>My account</span>
                </Link>
              </div>
            )}
          </div>
        </nav>

        <div className="header-actions">
          <label htmlFor="site-lang-select" className="sr-only">
            Language
          </label>
          <select
            id="site-lang-select"
            className="lang-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Language"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
          </select>

          {isAccountPage ? (
            <Link to="/account" className="account-pill">
              <span className="account-pill__name">{user.name}</span>
              <img
                src={user.avatar}
                alt={user.name}
                className="account-pill__avatar"
              />
            </Link>
          ) : isPublishPage ? (
            <Link to="/account" className="header-login-link">
              My account
            </Link>
          ) : (
            <>
              <Link to="/log-in" className="header-login-link">
                Log in
              </Link>
              <Link to="/sign-up" className="header-signup-link">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <nav aria-label="Mobile" className="mobile-drawer__nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/find-a-ride"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Carpool
            </NavLink>
            <NavLink
              to="/bus"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Bus
            </NavLink>
            <NavLink
              to="/publish-a-ride"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Publish a ride
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/help-and-safety"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Help &amp; safety
            </NavLink>
            <NavLink
              to="/account"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              My account
            </NavLink>

            <div className="mobile-drawer__auth">
              <Link
                to="/log-in"
                className="btn btn-secondary btn-sm mobile-drawer__auth-btn"
              >
                Log in
              </Link>
              <Link
                to="/sign-up"
                className="btn btn-primary btn-sm mobile-drawer__auth-btn"
              >
                Sign up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
