import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  CarFront,
  ChevronRight,
  MapPin,
  Navigation,
  PiggyBank,
  PlusCircle,
  Search,
  ShieldCheck,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MEDIA } from '../assets/media';
import { FEATURED_HOME_RIDES, POPULAR_CORRIDORS } from '../data/mockData';
import './HomePage.css';

export function HomePage() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('San Francisco, CA');
  const [to, setTo] = useState('Los Angeles, CA');
  const [returnTrip, setReturnTrip] = useState(true);
  const [travelDate, setTravelDate] = useState('2026-12-14');
  const [returnDate, setReturnDate] = useState('2026-12-18');
  const [seats, setSeats] = useState('2');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      from: from.trim() || 'San Francisco, CA',
      to: to.trim() || 'Los Angeles, CA',
      date: travelDate,
      seats,
    });
    if (returnTrip && returnDate) {
      params.set('returnDate', returnDate);
    }
    navigate(`/find-a-ride?${params.toString()}`);
  };

  return (
    <div className="page-shell bg-white">
      {/* Hero + Overlaid Navigation */}
      <div className="home-hero">
        <img
          src={MEDIA.heroCar.src}
          alt={MEDIA.heroCar.alt}
          className="home-hero__bg"
        />
        <div className="home-hero__scrim" aria-hidden="true" />

        <Header variant="hero" />

        <div className="container home-hero__headline-wrap">
          <h1 className="home-hero__title">
            Ride smarter.{' '}
            <span className="home-hero__title-accent">Save together.</span>
          </h1>
        </div>

        {/* Floating Search Panel */}
        <div className="home-hero__search-wrap">
          <form onSubmit={handleSearch} className="hero-search-card">
            <div className="hero-search-grid">
              <div className="field-group">
                <label htmlFor="home-from" className="field-label">
                  Departure
                </label>
                <div className="input-with-icon">
                  <span className="input-icon-left" aria-hidden="true">
                    <Navigation size={17} />
                  </span>
                  <input
                    id="home-from"
                    type="text"
                    className="input-control"
                    placeholder="City, airport, or station"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <div className="hero-search__label-row">
                  <label htmlFor="home-to" className="field-label">
                    Destination
                  </label>
                  <label className="hero-search__return-toggle">
                    <input
                      type="checkbox"
                      className="checkbox-input"
                      checked={returnTrip}
                      onChange={(e) => setReturnTrip(e.target.checked)}
                    />
                    <span>Return trip</span>
                  </label>
                </div>
                <div className="input-with-icon">
                  <span className="input-icon-left" aria-hidden="true">
                    <MapPin size={17} />
                  </span>
                  <input
                    id="home-to"
                    type="text"
                    className="input-control"
                    placeholder="City, airport, or station"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="home-date" className="field-label">
                  Travel date
                </label>
                <input
                  id="home-date"
                  type="date"
                  className="input-control tabular-nums"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="home-return" className="field-label">
                  Return date
                </label>
                <input
                  id="home-return"
                  type="date"
                  className="input-control tabular-nums"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  disabled={!returnTrip}
                />
              </div>

              <div className="hero-search__actions-cell">
                <div className="field-group hero-search__seats-wrap">
                  <label htmlFor="home-seats" className="field-label">
                    Passengers
                  </label>
                  <select
                    id="home-seats"
                    className="input-control tabular-nums"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                  >
                    <option value="1">1 seat</option>
                    <option value="2">2 seats</option>
                    <option value="3">3 seats</option>
                    <option value="4">4 seats</option>
                  </select>
                </div>
                <Button type="submit" variant="primary" size="md">
                  <Search size={17} aria-hidden="true" />
                  <span>Search</span>
                </Button>
              </div>
            </div>

            <div className="hero-search__mode-row">
              <div className="hero-search__modes">
                <span className="hero-search__mode-label">Travel mode:</span>
                <span className="mode-pill mode-pill--active">Carpool</span>
                <Link to="/bus" className="mode-pill mode-pill--inactive">
                  Bus
                </Link>
              </div>

              <Link to="/publish-a-ride" className="hero-search__publish-link">
                <PlusCircle size={17} aria-hidden="true" />
                <span>Driving this route? Publish a ride</span>
              </Link>
            </div>
          </form>
        </div>
      </div>

      <main className="page-main">
        {/* How It Works */}
        <section className="section-band bg-white">
          <div className="container">
            <div className="section-heading-center">
              <h2 className="section-title">
                How It <span className="text-amber-dark">Works</span>
              </h2>
              <p className="section-subtitle">
                Drivers post their trips, passengers reserve open seats, and
                everyone shares the fuel and toll costs along the way.
              </p>
            </div>

            <div className="steps-grid">
              <div className="card-ice step-card">
                <span className="step-card__icon" aria-hidden="true">
                  <Search size={24} />
                </span>
                <h3 className="step-card__title">1. Search your route</h3>
                <p className="step-card__desc">
                  Enter your departure city, destination, and travel date to
                  compare verified carpools and express buses.
                </p>
              </div>

              <div className="card-ice step-card">
                <span className="step-card__icon" aria-hidden="true">
                  <ShieldCheck size={24} />
                </span>
                <h3 className="step-card__title">2. Book with confidence</h3>
                <p className="step-card__desc">
                  Check driver profiles, ID badges, vehicle details, and recent
                  passenger reviews before reserving your seat.
                </p>
              </div>

              <div className="card-ice step-card">
                <span className="step-card__icon" aria-hidden="true">
                  <CarFront size={24} />
                </span>
                <h3 className="step-card__title">3. Meet and ride together</h3>
                <p className="step-card__desc">
                  Meet at the agreed pickup point, track your trip live, and
                  split travel costs automatically at arrival.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="section-band bg-ice">
          <div className="container">
            <div className="benefits-layout">
              <div className="benefits-copy">
                <h2 className="section-title">
                  Built for{' '}
                  <span className="text-blue-primary">
                    everyday intercity travel
                  </span>
                </h2>
                <p className="section-subtitle">
                  Whether you are commuting between cities or heading out for
                  the weekend, BlueRoute keeps fares fair and every seat
                  accountable.
                </p>
                <div className="benefits-actions">
                  <Button to="/find-a-ride" variant="primary" size="lg">
                    Browse open rides
                  </Button>
                  <Button to="/about" variant="outline-blue" size="lg">
                    Learn about us
                  </Button>
                </div>
              </div>

              <div className="benefits-cards">
                <article className="card-elevated benefit-card">
                  <span className="benefit-card__icon" aria-hidden="true">
                    <PiggyBank size={20} />
                  </span>
                  <h3 className="benefit-card__title">Affordable rides</h3>
                  <p className="benefit-card__desc">
                    Save up to 60% compared to last-minute rail or air tickets
                    with transparent per-seat pricing.
                  </p>
                </article>

                <article className="card-elevated benefit-card">
                  <span className="benefit-card__icon" aria-hidden="true">
                    <BadgeCheck size={20} />
                  </span>
                  <h3 className="benefit-card__title">Trusted travelers</h3>
                  <p className="benefit-card__desc">
                    Government ID verification, confirmed phone numbers, and
                    two-way ratings after every trip.
                  </p>
                </article>

                <article className="card-elevated benefit-card">
                  <span className="benefit-card__icon" aria-hidden="true">
                    <Zap size={20} />
                  </span>
                  <h3 className="benefit-card__title">Easy booking</h3>
                  <p className="benefit-card__desc">
                    Reserve in under two minutes with instant confirmation,
                    digital tickets, and free 24h cancellation.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Destinations & Featured Rides */}
        <section className="section-band bg-white">
          <div className="container corridors-stack">
            <div>
              <div className="corridors-header">
                <div>
                  <h2 className="section-title">
                    Your <span className="text-amber-dark">Next Ride</span> —
                    popular corridors
                  </h2>
                  <p className="step-card__desc">
                    Daily departures with verified drivers and express coaches.
                  </p>
                </div>
                <Link to="/find-a-ride" className="see-all-link">
                  <span>See all routes</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>

              <div className="corridors-grid">
                {POPULAR_CORRIDORS.map((corridor) => (
                  <Link
                    key={corridor.title}
                    to={`/find-a-ride?from=${encodeURIComponent(corridor.from)}&to=${encodeURIComponent(corridor.to)}`}
                    className="card corridor-card"
                  >
                    <div>
                      <h3 className="corridor-card__title">{corridor.title}</h3>
                      <p className="corridor-card__meta tabular-nums">
                        {corridor.subtitle}
                      </p>
                    </div>
                    <span className="corridor-card__arrow" aria-hidden="true">
                      <ChevronRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="featured-title">Featured rides departing soon</h2>
              <div className="featured-grid">
                {FEATURED_HOME_RIDES.map((ride) => (
                  <article key={ride.id} className="card-elevated featured-card">
                    <div>
                      <div className="featured-card__top">
                        <div>
                          <h3 className="featured-card__route">{ride.route}</h3>
                          <p className="featured-card__when tabular-nums">
                            {ride.when}
                          </p>
                        </div>
                        <span className="featured-card__price tabular-nums">
                          ${ride.price}
                        </span>
                      </div>

                      <div className="featured-card__driver">
                        <img
                          src={ride.avatar}
                          alt={ride.driverName}
                          className="featured-card__avatar"
                        />
                        <div>
                          <p className="featured-card__driver-name">
                            {ride.driverName} ·{' '}
                            <span className="text-amber-dark tabular-nums">
                              {ride.rating} ★
                            </span>
                          </p>
                          <p className="featured-card__vehicle">
                            {ride.vehicle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <footer className="featured-card__footer">
                      <Badge
                        variant={ride.lowSeats ? 'warning' : 'success'}
                        size="sm"
                        className="tabular-nums"
                      >
                        {ride.seatsLeft}{' '}
                        {ride.seatsLeft === 1 ? 'seat left' : 'seats left'}
                      </Badge>
                      <Button
                        to={`/ride/${ride.linkedRideId}`}
                        variant="primary"
                        size="sm"
                      >
                        View ride
                      </Button>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Safety Information Band */}
        <section className="section-band bg-ice">
          <div className="container">
            <div className="safety-card">
              <div className="safety-card__copy">
                <h2 className="section-title">
                  <span className="text-amber-dark">Help us</span> keep every
                  journey safe and transparent
                </h2>
                <p className="section-subtitle">
                  All payments stay protected inside BlueRoute until your ride
                  is completed. Share your live trip status with family and
                  reach our 24/7 safety team in one tap.
                </p>
                <div className="safety-card__actions">
                  <Button to="/help-and-safety" variant="primary" size="lg">
                    Explore safety standards
                  </Button>
                </div>
              </div>

              <div>
                <img
                  src={MEDIA.safetyCar.src}
                  alt={MEDIA.safetyCar.alt}
                  className="safety-card__image"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-band bg-white">
          <div className="container">
            <h2
              className="section-title"
              style={{ textAlign: 'center', marginBottom: '40px' }}
            >
              Trusted by daily commuters &amp; weekend travelers
            </h2>

            <div className="testimonials-grid">
              <blockquote className="card-ice testimonial-card">
                <p className="testimonial-card__quote">
                  “I take the Friday evening carpool from Boston to New York
                  twice a month. It cuts my travel cost in half and the drivers
                  are always punctual.”
                </p>
                <footer className="testimonial-card__author">
                  Hannah R. · 24 trips completed
                </footer>
              </blockquote>

              <blockquote className="card-ice testimonial-card">
                <p className="testimonial-card__quote">
                  “Publishing my weekly commute between San Jose and Sacramento
                  pays for my charging and bridge tolls without any awkward cash
                  handling.”
                </p>
                <footer className="testimonial-card__author">
                  David L. · Verified driver
                </footer>
              </blockquote>

              <blockquote className="card-ice testimonial-card">
                <p className="testimonial-card__quote">
                  “When my train was canceled, I booked a BlueRoute express bus
                  in thirty seconds. Clear pickup instructions and plenty of
                  legroom.”
                </p>
                <footer className="testimonial-card__author">
                  Maya S. · Bus &amp; carpool rider
                </footer>
              </blockquote>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
