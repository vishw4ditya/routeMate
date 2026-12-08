import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useAppState } from '../context/AppStateContext';
import './PublishRidePage.css';

export function PublishRidePage() {
  const { addPublishedRide } = useAppState();
  const [step, setStep] = useState(1);

  const [from, setFrom] = useState('San Francisco — Caltrain 4th St');
  const [to, setTo] = useState('Los Angeles — Union Station');
  const [stops, setStops] = useState('');
  const [date, setDate] = useState('2026-12-16');
  const [time, setTime] = useState('08:30');
  const [step1Error, setStep1Error] = useState('');

  const [seats, setSeats] = useState('3');
  const [price, setPrice] = useState('36');
  const [vehicle, setVehicle] = useState('2024 Honda Accord Hybrid · Ocean Blue');
  const [instantBooking, setInstantBooking] = useState(true);
  const [smokeFree, setSmokeFree] = useState(true);
  const [step2Error, setStep2Error] = useState('');

  const [published, setPublished] = useState(false);

  const handleContinueToStep2 = () => {
    if (!from.trim() || !to.trim()) {
      setStep1Error(
        'Please fill in both departure and destination locations before continuing.'
      );
      return;
    }
    setStep1Error('');
    setStep(2);
  };

  const handleContinueToStep3 = () => {
    const numericPrice = Number(price);
    if (!vehicle.trim() || !numericPrice || numericPrice < 5) {
      setStep2Error(
        'Please enter a valid per-seat price (at least $5) and vehicle description.'
      );
      return;
    }
    setStep2Error('');
    setStep(3);
  };

  const handlePublish = () => {
    setPublished(true);
    addPublishedRide({
      route: `${from.split('—')[0].trim()} → ${to.split('—')[0].trim()}`,
      details: `${date} · ${time} · 0 of ${seats} seats booked ($${price}/seat)`,
    });
  };

  return (
    <Layout bgClass="bg-ice">
      <div className="container publish-container">
        <div className="publish-header">
          <h1 className="publish-title">Publish a ride</h1>
          <p className="publish-subtitle">
            Share your empty seats and offset fuel costs on your next intercity
            drive.
          </p>
        </div>

        {/* 3-Step Progress Indicator */}
        <div className="publish-progress" aria-label="Publish progress">
          <div className="publish-progress__step">
            <div
              className={`publish-progress__bar ${
                step >= 1 ? 'publish-progress__bar--active' : ''
              }`}
            />
            <span
              className={`publish-progress__label ${
                step >= 1 ? 'publish-progress__label--active' : ''
              }`}
            >
              1. Route &amp; schedule
            </span>
          </div>
          <div className="publish-progress__step">
            <div
              className={`publish-progress__bar ${
                step >= 2 ? 'publish-progress__bar--active' : ''
              }`}
            />
            <span
              className={`publish-progress__label ${
                step >= 2 ? 'publish-progress__label--active' : ''
              }`}
            >
              2. Seats, price &amp; car
            </span>
          </div>
          <div className="publish-progress__step">
            <div
              className={`publish-progress__bar ${
                step >= 3 ? 'publish-progress__bar--active' : ''
              }`}
            />
            <span
              className={`publish-progress__label ${
                step >= 3 ? 'publish-progress__label--active' : ''
              }`}
            >
              3. Review &amp; publish
            </span>
          </div>
        </div>

        <form
          className="card-elevated publish-card"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          {step === 1 && (
            <section className="publish-step">
              <h2 className="publish-step__title">Where are you driving?</h2>
              <div className="publish-two-col">
                <div className="field-group">
                  <label htmlFor="pub-from" className="field-label">
                    Departure city &amp; pickup
                  </label>
                  <input
                    id="pub-from"
                    type="text"
                    className="input-control"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    required
                  />
                  <span className="field-hint">
                    Pick a well-lit transit hub or station.
                  </span>
                </div>

                <div className="field-group">
                  <label htmlFor="pub-to" className="field-label">
                    Destination city &amp; drop-off
                  </label>
                  <input
                    id="pub-to"
                    type="text"
                    className="input-control"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    required
                  />
                  <span className="field-hint">
                    Include a clear landmark or station.
                  </span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pub-stops" className="field-label">
                  Optional stopovers
                </label>
                <input
                  id="pub-stops"
                  type="text"
                  className="input-control"
                  placeholder="e.g. San Jose Diridon, Kettleman City"
                  value={stops}
                  onChange={(e) => setStops(e.target.value)}
                />
              </div>

              <div className="publish-two-col">
                <div className="field-group">
                  <label htmlFor="pub-date" className="field-label">
                    Departure date
                  </label>
                  <input
                    id="pub-date"
                    type="date"
                    className="input-control tabular-nums"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="pub-time" className="field-label">
                    Departure time
                  </label>
                  <input
                    id="pub-time"
                    type="time"
                    className="input-control tabular-nums"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              {step1Error && (
                <p role="alert" className="field-error">
                  {step1Error}
                </p>
              )}

              <div className="publish-actions-end">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleContinueToStep2}
                >
                  Continue to seats &amp; pricing
                </Button>
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="publish-step">
              <h2 className="publish-step__title">
                Seats, pricing &amp; vehicle
              </h2>
              <div className="publish-two-col">
                <div className="field-group">
                  <label htmlFor="pub-seats" className="field-label">
                    Available seats
                  </label>
                  <Select value={seats} onValueChange={setSeats}>
                    <SelectTrigger
                      id="pub-seats"
                      className="input-control tabular-nums"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 passenger</SelectItem>
                      <SelectItem value="2">2 passengers</SelectItem>
                      <SelectItem value="3">3 passengers (recommended)</SelectItem>
                      <SelectItem value="4">4 passengers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="field-group">
                  <label htmlFor="pub-price" className="field-label">
                    Price per seat (USD)
                  </label>
                  <input
                    id="pub-price"
                    type="number"
                    min="5"
                    max="150"
                    className="input-control tabular-nums"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  <span className="publish-fair-share tabular-nums">
                    Recommended fair share for this route: $32 – $40
                  </span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pub-car" className="field-label">
                  Vehicle
                </label>
                <input
                  id="pub-car"
                  type="text"
                  className="input-control"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                />
              </div>

              <fieldset className="filter-fieldset">
                <legend className="filter-legend">Ride preferences</legend>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    className="checkbox-input"
                    checked={instantBooking}
                    onChange={(e) => setInstantBooking(e.target.checked)}
                  />
                  <span>Enable Instant Booking for verified passengers</span>
                </label>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    className="checkbox-input"
                    checked={smokeFree}
                    onChange={(e) => setSmokeFree(e.target.checked)}
                  />
                  <span>Smoke-free cabin</span>
                </label>
              </fieldset>

              {step2Error && (
                <p role="alert" className="field-error">
                  {step2Error}
                </p>
              )}

              <div className="publish-actions-between">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setStep(1)}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleContinueToStep3}
                >
                  Review ride
                </Button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="publish-step">
              <h2 className="publish-step__title">Review &amp; publish</h2>
              <div className="publish-review-box">
                <p>
                  <strong>Route:</strong> {from} → {to}
                </p>
                {stops.trim() && (
                  <p>
                    <strong>Stopovers:</strong> {stops}
                  </p>
                )}
                <p>
                  <strong>Departure:</strong>{' '}
                  <span className="tabular-nums">
                    {date} at {time}
                  </span>
                </p>
                <p>
                  <strong>Capacity &amp; fare:</strong>{' '}
                  <span className="tabular-nums">
                    {seats} {seats === '1' ? 'seat' : 'seats'} · ${price} per
                    seat
                  </span>
                </p>
                <p>
                  <strong>Vehicle:</strong> {vehicle}
                </p>
                <p>
                  <strong>Preferences:</strong>{' '}
                  {[
                    instantBooking ? 'Instant booking' : 'Approval required',
                    smokeFree ? 'Smoke-free cabin' : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>

              {published && (
                <div
                  role="status"
                  className="status-banner status-banner-success"
                >
                  <CheckCircle2
                    size={20}
                    style={{ flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <span>
                    Your ride is live (simulated)! Passengers can now book seats.
                    View it in{' '}
                    <Link to="/account" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                      My account
                    </Link>
                    .
                  </span>
                </div>
              )}

              <div className="publish-actions-between">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setPublished(false);
                    setStep(2);
                  }}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handlePublish}
                >
                  Publish ride
                </Button>
              </div>
            </section>
          )}
        </form>
      </div>
    </Layout>
  );
}
