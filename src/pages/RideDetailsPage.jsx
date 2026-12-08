import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  CigaretteOff,
  Luggage,
  MapPin,
  Navigation,
  Smartphone,
  Usb,
  Zap,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { CARPOOL_RIDES } from '../data/mockData';
import { useAppState } from '../context/AppStateContext';
import './RideDetailsPage.css';

function PreferenceIcon({ icon }) {
  if (icon === 'luggage') return <Luggage size={16} className="vehicle-safety__icon" aria-hidden="true" />;
  if (icon === 'smoke_free') return <CigaretteOff size={16} className="vehicle-safety__icon" aria-hidden="true" />;
  return <Usb size={16} className="vehicle-safety__icon" aria-hidden="true" />;
}

export function RideDetailsPage() {
  const { id } = useParams();
  const ride = CARPOOL_RIDES.find((r) => r.id === id) || CARPOOL_RIDES[0];

  const { addBooking } = useAppState();
  const [seats, setSeats] = useState(1);
  const [booked, setBooked] = useState(false);

  const seatSubtotal = seats * ride.price;
  const bookingFee = 2.5;
  const total = seatSubtotal + bookingFee;

  const handleBook = () => {
    setBooked(true);
    addBooking({
      route: `${ride.fromCity} → ${ride.toCity}`,
      details: `${ride.dateLabel} · ${ride.departureTime} · ${seats} ${seats === 1 ? 'seat' : 'seats'} ($${seatSubtotal})`,
      rideId: ride.id,
    });
  };

  return (
    <Layout bgClass="bg-ice">
      <div className="container ride-details-page">
        <Link to="/find-a-ride" className="back-link">
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Back to search results</span>
        </Link>

        <div className="ride-details-grid">
          {/* Left Detail Column */}
          <div className="ride-details-main">
            {/* Route & Schedule Overview */}
            <section className="card ride-details-card">
              <div className="ride-overview__header">
                <h1 className="ride-overview__title">
                  {ride.dateFullLabel} · {ride.fromCity} to {ride.toCity}
                </h1>
                {ride.instantBooking && (
                  <Badge variant="success">
                    <Zap size={15} aria-hidden="true" />
                    <span>Instant booking</span>
                  </Badge>
                )}
              </div>

              <div className="ride-timeline">
                <div className="ride-timeline__stop">
                  <span className="ride-timeline__time tabular-nums">
                    {ride.departureTime}
                  </span>
                  <Navigation
                    size={19}
                    className="ride-timeline__icon--origin"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="ride-timeline__place">{ride.fromFull}</p>
                    <p className="ride-timeline__guidance">
                      {ride.fromGuidance}
                    </p>
                  </div>
                </div>

                <div className="ride-timeline__segment tabular-nums">
                  {ride.stopSummary}
                </div>

                <div className="ride-timeline__stop">
                  <span className="ride-timeline__time tabular-nums">
                    {ride.arrivalTime}
                  </span>
                  <MapPin
                    size={19}
                    className="ride-timeline__icon--dest"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="ride-timeline__place">{ride.toFull}</p>
                    <p className="ride-timeline__guidance">
                      {ride.toGuidance}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Driver Profile */}
            <section className="card driver-section">
              <div className="driver-section__top">
                <div className="driver-section__identity">
                  <img
                    src={ride.driver.avatar}
                    alt={ride.driver.name}
                    className="driver-section__avatar"
                  />
                  <div>
                    <h2 className="driver-section__name">{ride.driver.name}</h2>
                    <p className="driver-section__stats tabular-nums">
                      <span className="text-amber-dark font-semibold">
                        {ride.driver.rating.toFixed(1)} ★
                      </span>{' '}
                      · {ride.driver.reviewsCount} reviews · Member since{' '}
                      {ride.driver.memberSince}
                    </p>
                  </div>
                </div>

                <div className="driver-section__badges">
                  {ride.driver.idVerified && (
                    <Badge variant="success">
                      <BadgeCheck size={15} aria-hidden="true" />
                      <span>ID Verified</span>
                    </Badge>
                  )}
                  {ride.driver.phoneVerified && (
                    <Badge variant="info">
                      <Smartphone size={15} aria-hidden="true" />
                      <span>Phone Verified</span>
                    </Badge>
                  )}
                </div>
              </div>

              <p className="driver-section__bio">{ride.driver.bio}</p>

              <div className="driver-reviews-grid">
                {ride.driver.reviews.map((rev) => (
                  <div key={rev.author} className="driver-review-box">
                    <p className="driver-review-box__author tabular-nums">
                      {rev.author} · {rev.rating} ★
                    </p>
                    <p className="driver-review-box__text">{rev.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Vehicle, Notes & Safety */}
            <section className="card vehicle-safety-card">
              <div className="vehicle-safety__col">
                <h3 className="vehicle-safety__title">Vehicle &amp; preferences</h3>
                <p className="field-hint" style={{ fontSize: '15px' }}>
                  {ride.vehicleFull}
                </p>
                <ul className="vehicle-safety__list">
                  {ride.preferences.map((pref) => (
                    <li key={pref.text} className="vehicle-safety__item">
                      <PreferenceIcon icon={pref.icon} />
                      <span>{pref.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="vehicle-safety__col">
                <h3 className="vehicle-safety__title">
                  Cancellation &amp; safety
                </h3>
                <p className="field-hint">
                  Free cancellation up to 24 hours before departure. Your
                  payment is held securely and released to the driver only after
                  arrival.
                </p>
                <Link to="/help-and-safety" className="safety-inline-link">
                  Read Routemate safety reminders
                </Link>
              </div>
            </section>
          </div>

          {/* Right Booking Card */}
          <aside className="card-elevated booking-aside">
            <div className="booking-aside__price-row">
              <span className="booking-aside__price tabular-nums">
                ${ride.price}
              </span>
              <span className="booking-aside__per-seat tabular-nums">
                per seat · {ride.seatsLeft}{' '}
                {ride.seatsLeft === 1 ? 'seat left' : 'seats left'}
              </span>
            </div>

            <div className="field-group">
              <label htmlFor="seat-count" className="field-label">
                Select seats
              </label>
              <Select
                value={String(seats)}
                onValueChange={(val) => {
                  setSeats(Number(val));
                  setBooked(false);
                }}
              >
                <SelectTrigger
                  id="seat-count"
                  className="input-control tabular-nums"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: ride.seatsLeft }, (_, i) => i + 1).map(
                    (count) => (
                      <SelectItem key={count} value={String(count)}>
                        {count} {count === 1 ? 'seat' : 'seats'} ($
                        {count * ride.price})
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="booking-breakdown">
              <div className="booking-breakdown__row">
                <span>Seat fare</span>
                <span className="booking-breakdown__val tabular-nums">
                  ${seatSubtotal.toFixed(2)}
                </span>
              </div>
              <div className="booking-breakdown__row">
                <span>Booking protection fee</span>
                <span className="booking-breakdown__val tabular-nums">
                  ${bookingFee.toFixed(2)}
                </span>
              </div>
              <div className="booking-breakdown__total">
                <span>Total</span>
                <span className="booking-breakdown__total-val tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleBook}
            >
              Book {seats} {seats === 1 ? 'seat' : 'seats'}
            </Button>

            {booked && (
              <div
                role="status"
                className="status-banner status-banner-success"
              >
                <CheckCircle2 size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>
                  Demo reservation confirmed! Your simulated ticket and pickup
                  pin are now in{' '}
                  <Link to="/account" className="booking-confirm-link">
                    My account
                  </Link>
                  .
                </span>
              </div>
            )}
          </aside>
        </div>
      </div>
    </Layout>
  );
}
