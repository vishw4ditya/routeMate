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
              <span className="site-footer__logo-text">BlueRoute</span>
            </Link>
            <p className="site-footer__tagline">
              Safe, affordable carpooling and intercity bus travel across North America.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Travel</h3>
            <Link to="/find-a-ride" className="site-footer__link">
              Find a carpool
            </Link>
            <Link to="/bus" className="site-footer__link">
              Express bus routes
            </Link>
            <Link to="/publish-a-ride" className="site-footer__link">
              Publish a ride
            </Link>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Company</h3>
            <Link to="/about" className="site-footer__link">
              About BlueRoute
            </Link>
            <Link to="/help-and-safety" className="site-footer__link">
              Trust &amp; safety
            </Link>
            <Link to="/account" className="site-footer__link">
              Your account
            </Link>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Support</h3>
            <Link to="/help-and-safety" className="site-footer__link">
              Help center &amp; FAQ
            </Link>
            <Link to="/help-and-safety" className="site-footer__link">
              24/7 emergency line
            </Link>
            <Link to="/log-in" className="site-footer__link">
              Log in / Sign up
            </Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 BlueRoute Mobility Inc. All rights reserved.</p>
          <p>Verified ID · Protected Payments · 24/7 Support</p>
        </div>
      </div>
    </footer>
  );
}
