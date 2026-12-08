import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo">
              <span className="site-footer__logo-mark" aria-hidden="true">
                <Car size={18} strokeWidth={2} />
              </span>
              <span className="site-footer__logo-text">Routemate</span>
            </Link>
            <p className="site-footer__tagline">
              Connecting commuters, companies, and independent drivers for
              smarter, organized daily transportation.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Services</h3>
            <Link to="/services" className="site-footer__link">
              All services
            </Link>
            <Link to="/corporate-transport" className="site-footer__link">
              Corporate transport
            </Link>
            <Link to="/become-a-driver" className="site-footer__link">
              Become a driver
            </Link>
            <Link to="/pricing" className="site-footer__link">
              Subscriptions &amp; pricing
            </Link>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Company</h3>
            <Link to="/about" className="site-footer__link">
              About Routemate
            </Link>
            <Link to="/how-it-works" className="site-footer__link">
              How it works
            </Link>
            <Link to="/help-and-safety" className="site-footer__link">
              Safety &amp; trust
            </Link>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Support</h3>
            <Link to="/faq" className="site-footer__link">
              FAQ
            </Link>
            <Link to="/contact" className="site-footer__link">
              Contact us
            </Link>
            <Link to="/find-a-ride" className="site-footer__link">
              Find routes
            </Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 Routemate Mobility Inc. All rights reserved.</p>
          <p>Safety-First Marketplace · Flexible Plans · Community Support</p>
        </div>
      </div>
    </footer>
  );
}
