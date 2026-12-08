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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { MEDIA } from '../assets/media';
import { FEATURED_HOME_RIDES, POPULAR_CORRIDORS } from '../data/mockData';
import {
  CATEGORIZED_FAQS,
  ILLUSTRATIVE_STATS,
  ROUTEMATE_SERVICES,
} from '../data/routemateData';
import './HomePage.css';
import './RoutematePages.css';

export function HomePage() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('San Francisco, CA');
  const [to, setTo] = useState('Los Angeles, CA');
  const [travelDate, setTravelDate] = useState('2026-12-14');
  const [travelTime, setTravelTime] = useState('08:30');
  const [seats, setSeats] = useState('2');
  const [openFaq, setOpenFaq] = useState('ind-1');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      from: from.trim() || 'San Francisco, CA',
      to: to.trim() || 'Los Angeles, CA',
      date: travelDate,
      time: travelTime,
      seats,
    });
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
            Your Daily Commute,{' '}
            <span className="home-hero__title-accent">Made Smarter.</span>
          </h1>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '20px',
            }}
          >
            <Button to="/services" variant="primary" size="lg">
              Explore Our Services
            </Button>
            <Button to="/become-a-driver" variant="secondary" size="lg">
              Become a Driver
            </Button>
          </div>
        </div>

        {/* Floating Search Panel */}
        <div className="home-hero__search-wrap">
          <form onSubmit={handleSearch} className="hero-search-card">
            <div className="hero-search-grid">
              <div className="field-group">
                <label htmlFor="home-from" className="field-label">
                  Pickup Location
                </label>
                <div className="input-with-icon">
                  <span className="input-icon-left" aria-hidden="true">
                    <Navigation size={17} />
                  </span>
                  <input
                    id="home-from"
                    type="text"
                    className="input-control"
                    placeholder="Neighborhood, office, or hub"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="home-to" className="field-label">
                  Drop Location
                </label>
                <div className="input-with-icon">
                  <span className="input-icon-left" aria-hidden="true">
                    <MapPin size={17} />
                  </span>
                  <input
                    id="home-to"
                    type="text"
                    className="input-control"
                    placeholder="Office park, school, or city"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="home-date" className="field-label">
                  Travel Date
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
                <label htmlFor="home-time" className="field-label">
                  Travel Time
                </label>
                <Select value={travelTime} onValueChange={setTravelTime}>
                  <SelectTrigger
                    id="home-time"
                    className="input-control tabular-nums"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="07:30">07:30 AM</SelectItem>
                    <SelectItem value="08:30">08:30 AM</SelectItem>
                    <SelectItem value="09:30">09:30 AM</SelectItem>
                    <SelectItem value="17:30">05:30 PM</SelectItem>
                    <SelectItem value="18:30">06:30 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="hero-search__actions-cell">
                <div className="field-group hero-search__seats-wrap">
                  <label htmlFor="home-seats" className="field-label">
                    Seats
                  </label>
                  <Select value={seats} onValueChange={setSeats}>
                    <SelectTrigger
                      id="home-seats"
                      className="input-control tabular-nums"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 seat</SelectItem>
                      <SelectItem value="2">2 seats</SelectItem>
                      <SelectItem value="3">3 seats</SelectItem>
                      <SelectItem value="4">4 seats</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" variant="primary" size="md">
                  <Search size={17} aria-hidden="true" />
                  <span>Search Routes</span>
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
                  the weekend, Routemate keeps fares fair and every seat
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
                  All payments stay protected inside Routemate until your ride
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
                  “When my train was canceled, I booked a Routemate express bus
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

        {/* Key Services Overview */}
        <section className="section-band bg-ice">
          <div className="container">
            <div className="rm-section-header">
              <h2 className="rm-section-title">Key Services Overview</h2>
              <p className="rm-section-sub">
                From individual office commutes to corporate fleets, school
                vans, group routes, short-distance rides, and personal drivers.
              </p>
            </div>
            <div className="rm-grid-3">
              {ROUTEMATE_SERVICES.map((svc) => (
                <article key={svc.id} className="card rm-card">
                  <div className="rm-card__top">
                    <h3 className="rm-card__title">{svc.title}</h3>
                    <Badge variant="info" size="sm">
                      {svc.badge}
                    </Badge>
                  </div>
                  <p className="rm-card__desc">{svc.summary}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                    <Button to={svc.ctaTo} variant="outline-blue" size="sm">
                      {svc.ctaLabel}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits by Audience + Subscription & Illustrative Stats */}
        <section className="section-band bg-white">
          <div className="container">
            <div className="rm-section-header">
              <h2 className="rm-section-title">
                Built for Commuters, Companies, and Drivers
              </h2>
              <p className="rm-section-sub">
                Subscription-based regular commutes paired with transparent
                route matching and seat sharing.
              </p>
            </div>
            <div className="rm-grid-3" style={{ marginBottom: '40px' }}>
              <article className="card-ice rm-card">
                <h3 className="rm-card__title">For Individual Commuters</h3>
                <p className="rm-card__desc">
                  Choose daily, weekly, or monthly commute plans with shared
                  seats or private vehicles and predictable pickup timings.
                </p>
              </article>
              <article className="card-ice rm-card">
                <h3 className="rm-card__title">For Companies</h3>
                <p className="rm-card__desc">
                  Organize shift-based employee pickup and drop-off routes with
                  company-paid, shared, or employee-paid models.
                </p>
              </article>
              <article className="card-ice rm-card">
                <h3 className="rm-card__title">For Independent Drivers</h3>
                <p className="rm-card__desc">
                  Receive regular commute trip requests or offer available seats
                  in your car or van along routes you already drive.
                </p>
              </article>
            </div>

            <div className="rm-grid-4">
              {ILLUSTRATIVE_STATS.map((stat) => (
                <div key={stat.value} className="card rm-stat-card">
                  <span className="rm-stat-card__value">{stat.value}</span>
                  <span className="rm-stat-card__label">{stat.label}</span>
                </div>
              ))}
            </div>
            <p className="field-hint" style={{ marginTop: '12px' }}>
              Note: Figures shown above are illustrative examples only and do not
              represent guaranteed earnings, savings, or operational metrics.
            </p>
          </div>
        </section>

        {/* FAQ Preview & Final CTA */}
        <section className="section-band bg-ice">
          <div className="container">
            <div className="rm-section-header">
              <h2 className="rm-section-title">Frequently Asked Questions</h2>
              <p className="rm-section-sub">
                Quick answers about Routemate commutes, corporate plans, and
                driver onboarding.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
              {CATEGORIZED_FAQS.slice(0, 3).flatMap((cat) =>
                cat.items.slice(0, 1).map((item) => {
                  const isOpen = openFaq === item.id;
                  return (
                    <div key={item.id} className="card" style={{ padding: '18px 20px' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          background: 'transparent',
                          border: 0,
                          fontSize: '16px',
                          fontWeight: 600,
                          color: 'var(--color-secondary)',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span>{item.question}</span>
                        <ChevronRight
                          size={18}
                          style={{
                            transform: isOpen ? 'rotate(90deg)' : 'none',
                            transition: 'transform 150ms ease',
                          }}
                        />
                      </button>
                      {isOpen && (
                        <p className="rm-card__desc" style={{ marginTop: '10px' }}>
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </div>
            <div
              className="card"
              style={{
                padding: '28px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <h2 className="rm-card__title">Ready to simplify your daily commute?</h2>
                <p className="rm-card__desc">
                  Explore our transportation services, request a corporate
                  consultation, or register as an independent driver.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Button to="/services" variant="primary" size="lg">
                  Explore Our Services
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
