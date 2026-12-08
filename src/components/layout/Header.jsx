import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Building2,
  Car,
  ChevronDown,
  Compass,
  CreditCard,
  HelpCircle,
  Mail,
  Menu,
  PlusCircle,
  Shield,
  User,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import './Header.css';

export function Header({ variant = 'solid' }) {
  const { language, setLanguage, user } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();

  const isAccountPage = location.pathname === '/account';
  const isPublishPage = location.pathname === '/publish-a-ride';
  const isHelpPage =
    location.pathname === '/help-and-safety' || location.pathname === '/safety';
  const isMoreActive =
    isHelpPage ||
    isAccountPage ||
    location.pathname === '/how-it-works' ||
    location.pathname === '/pricing' ||
    location.pathname === '/faq' ||
    location.pathname === '/contact' ||
    location.pathname === '/find-a-ride' ||
    location.pathname === '/bus';
  const isRidePage =
    location.pathname === '/find-a-ride' || location.pathname.startsWith('/ride');

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (variant !== 'hero') {
      setIsScrolled(false);
      return;
    }
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [variant]);

  const headerClass =
    variant === 'hero'
      ? `site-header site-header--hero ${isScrolled ? 'site-header--hero-scrolled' : ''}`.trim()
      : 'site-header';

  return (
    <>
      {variant === 'hero' && isScrolled && (
        <div
          style={{ height: headerRef.current ? `${headerRef.current.offsetHeight}px` : '76px' }}
          aria-hidden="true"
        />
      )}
      <header ref={headerRef} className={headerClass}>
      <div className="container site-header__bar">
        <Link to="/" className="brand-link">
          <span className="brand-mark" aria-hidden="true">
            <Car size={20} strokeWidth={2} />
          </span>
          <span className="brand-wordmark">Routemate</span>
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
            to="/about"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/corporate-transport"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            Corporate Transport
          </NavLink>
          <NavLink
            to="/become-a-driver"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            Become a Driver
          </NavLink>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={`more-btn ${isMoreActive ? 'nav-link--active' : ''}`}
              >
                <span>More</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={10}>
              <DropdownMenuItem asChild>
                <Link to="/help-and-safety" className="more-menu__item">
                  <Shield
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Safety &amp; Trust</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/how-it-works" className="more-menu__item">
                  <Compass
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>How It Works</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/pricing" className="more-menu__item">
                  <CreditCard
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Subscription &amp; Pricing</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/faq" className="more-menu__item">
                  <HelpCircle
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>FAQ</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/contact" className="more-menu__item">
                  <Mail
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Contact Us</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/find-a-ride" className="more-menu__item">
                  <Car
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Find a Carpool</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/bus" className="more-menu__item">
                  <Building2
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Group Van &amp; Bus</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/publish-a-ride" className="more-menu__item">
                  <PlusCircle
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>Offer Seats</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/account" className="more-menu__item">
                  <User
                    size={18}
                    className="more-menu__icon"
                    aria-hidden="true"
                  />
                  <span>My Account</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="header-actions">
          <label htmlFor="site-lang-select" className="sr-only">
            Language
          </label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger
              id="site-lang-select"
              className="lang-select"
              aria-label="Language"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="en">EN</SelectItem>
              <SelectItem value="es">ES</SelectItem>
              <SelectItem value="fr">FR</SelectItem>
            </SelectContent>
          </Select>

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
            <Link to="/services" className="header-signup-link">
              Get Started
            </Link>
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
              to="/about"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/corporate-transport"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Corporate Transport
            </NavLink>
            <NavLink
              to="/become-a-driver"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Become a Driver
            </NavLink>
            <NavLink
              to="/help-and-safety"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Safety &amp; Trust
            </NavLink>
            <NavLink
              to="/how-it-works"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              How It Works
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Subscription &amp; Pricing
            </NavLink>
            <NavLink
              to="/faq"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              FAQ
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              Contact Us
            </NavLink>

            <div className="mobile-drawer__auth">
              <Link
                to="/find-a-ride"
                className="btn btn-secondary btn-sm mobile-drawer__auth-btn"
              >
                Find Routes
              </Link>
              <Link
                to="/services"
                className="btn btn-primary btn-sm mobile-drawer__auth-btn"
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
    </>
  );
}
