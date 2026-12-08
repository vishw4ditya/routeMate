import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Armchair, CheckCircle2, Luggage, Plug, Wifi } from 'lucide-react';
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
import { MEDIA } from '../assets/media';
import { BUS_DEPARTURES } from '../data/mockData';
import { useAppState } from '../context/AppStateContext';
import './BusTravelPage.css';

function AmenityIcon({ icon }) {
  if (icon === 'wifi') return <Wifi size={15} className="bus-card__amenity-icon" aria-hidden="true" />;
  if (icon === 'power') return <Plug size={15} className="bus-card__amenity-icon" aria-hidden="true" />;
  if (icon === 'luggage') return <Luggage size={15} className="bus-card__amenity-icon" aria-hidden="true" />;
  return <Armchair size={15} className="bus-card__amenity-icon" aria-hidden="true" />;
}

function formatBusDate(iso) {
  if (!iso) return 'Tue, Dec 15';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return 'Tue, Dec 15';
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function shortCity(val, fallback) {
  if (!val) return fallback;
  return val.split('—')[0].trim() || fallback;
}

export function BusTravelPage() {
  const { addBooking } = useAppState();
  const [fromTerminal, setFromTerminal] = useState('New York — Midtown West');
  const [toTerminal, setToTerminal] = useState('Boston — South Station');
  const [travelDate, setTravelDate] = useState('2026-12-15');
  const [pax, setPax] = useState('1');

  const [activeQuery, setActiveQuery] = useState({
    from: 'New York',
    to: 'Boston',
    date: 'Tue, Dec 15',
    pax: 1,
  });

  const [expandedCoachId, setExpandedCoachId] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState({});
  const [confirmedCoachId, setConfirmedCoachId] = useState(null);

  const handleFind = (e) => {
    e.preventDefault();
    setActiveQuery({
      from: shortCity(fromTerminal, 'New York'),
      to: shortCity(toTerminal, 'Boston'),
      date: formatBusDate(travelDate),
      pax: Number(pax) || 1,
    });
  };

  const handleSelectSeatChip = (coachId, seatCode) => {
    setSelectedSeats((prev) => ({ ...prev, [coachId]: seatCode }));
    setConfirmedCoachId(null);
  };

  const handleConfirmBusSeat = (coach) => {
    const seatCode = selectedSeats[coach.id] || '4A';
    setConfirmedCoachId(coach.id);
    addBooking({
      route: `${activeQuery.from} → ${activeQuery.to} (Bus)`,
      details: `${activeQuery.date} · ${coach.departureTime} · ${coach.operator} · Seat ${seatCode} ($${coach.price * activeQuery.pax})`,
    });
  };

  return (
    <Layout bgClass="bg-ice">
      {/* Bus Hero Banner */}
      <section className="bus-hero">
        <img
          src={MEDIA.busCoach.src}
          alt={MEDIA.busCoach.alt}
          className="bus-hero__bg"
        />
        <div className="bus-hero__scrim" aria-hidden="true" />

        <div className="container bus-hero__inner">
          <h1 className="bus-hero__title">
            Express <span className="bus-hero__accent">Bus Travel</span> across
            300+ cities
          </h1>
          <p className="bus-hero__subtitle">
            Guaranteed reserved seating, onboard Wi-Fi, and power outlets at
            every seat.
          </p>

          <form onSubmit={handleFind} className="bus-search-card">
            <div className="field-group">
              <label htmlFor="bus-from" className="field-label">
                Departure terminal
              </label>
              <input
                id="bus-from"
                type="text"
                className="input-control"
                value={fromTerminal}
                onChange={(e) => setFromTerminal(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="bus-to" className="field-label">
                Arrival terminal
              </label>
              <input
                id="bus-to"
                type="text"
                className="input-control"
                value={toTerminal}
                onChange={(e) => setToTerminal(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="bus-date" className="field-label">
                Date
              </label>
              <input
                id="bus-date"
                type="date"
                className="input-control tabular-nums"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
              />
            </div>

            <div className="bus-search-actions">
              <div className="field-group" style={{ flex: 1 }}>
                <label htmlFor="bus-pax" className="field-label">
                  Passengers
                </label>
                <Select value={pax} onValueChange={setPax}>
                  <SelectTrigger
                    id="bus-pax"
                    className="input-control tabular-nums"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 pax</SelectItem>
                    <SelectItem value="2">2 pax</SelectItem>
                    <SelectItem value="3">3 pax</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" variant="primary" size="md">
                Find
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Bus Results */}
      <section className="container bus-results" aria-label="Coach departures">
        <div className="bus-results__header">
          <h2 className="bus-results__title">
            {activeQuery.from} → {activeQuery.to} · {activeQuery.date}
          </h2>
          <span className="field-hint">
            {BUS_DEPARTURES.length} direct coach departures
          </span>
        </div>

        {BUS_DEPARTURES.map((coach) => {
          const isExpanded = expandedCoachId === coach.id;
          const activeSeat = selectedSeats[coach.id] || '4A';
          const isConfirmed = confirmedCoachId === coach.id;

          return (
            <article key={coach.id} className="card">
              <div className="bus-card">
                <div className="bus-card__left">
                  <div className="bus-card__badges">
                    <Badge variant="neutral">{coach.operator}</Badge>
                    <span className="bus-card__seats tabular-nums">
                      {coach.seatsOpen} seats open
                    </span>
                  </div>

                  <div className="bus-card__timeline">
                    <div>
                      <p className="bus-card__time tabular-nums">
                        {coach.departureTime}
                      </p>
                      <p className="bus-card__terminal">
                        {coach.departureTerminal}
                      </p>
                    </div>
                    <span className="bus-card__duration tabular-nums">
                      {coach.duration}
                    </span>
                    <div>
                      <p className="bus-card__time tabular-nums">
                        {coach.arrivalTime}
                      </p>
                      <p className="bus-card__terminal">
                        {coach.arrivalTerminal}
                      </p>
                    </div>
                  </div>

                  <div className="bus-card__amenities">
                    {coach.amenities.map((a) => (
                      <span key={a.label} className="bus-card__amenity">
                        <AmenityIcon icon={a.icon} />
                        <span>{a.label}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bus-card__right">
                  <p className="bus-card__price tabular-nums">
                    ${coach.price}
                  </p>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() =>
                      setExpandedCoachId(isExpanded ? null : coach.id)
                    }
                  >
                    {isExpanded ? 'Hide seats' : 'Select seat'}
                  </Button>
                </div>
              </div>

              {isExpanded && (
                <div
                  style={{
                    padding: '0 24px 24px',
                  }}
                >
                  <div className="bus-seat-picker">
                    <div>
                      <p className="field-label" style={{ marginBottom: '6px' }}>
                        Choose reserved seat ({coach.operator})
                      </p>
                      <div className="bus-seat-chips">
                        {['3A', '4A', '4B', '6C', '7D'].map((seatCode) => (
                          <button
                            key={seatCode}
                            type="button"
                            className={`seat-chip ${
                              activeSeat === seatCode
                                ? 'seat-chip--selected'
                                : ''
                            }`}
                            onClick={() =>
                              handleSelectSeatChip(coach.id, seatCode)
                            }
                          >
                            {seatCode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => handleConfirmBusSeat(coach)}
                    >
                      Reserve seat {activeSeat} ($
                      {coach.price * activeQuery.pax})
                    </Button>
                  </div>

                  {isConfirmed && (
                    <div
                      role="status"
                      className="status-banner status-banner-success"
                      style={{ marginTop: '12px' }}
                    >
                      <CheckCircle2
                        size={18}
                        style={{ flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span>
                        Demo coach ticket reserved for seat {activeSeat}! View
                        your trip in{' '}
                        <Link
                          to="/account"
                          style={{ textDecoration: 'underline', fontWeight: 600 }}
                        >
                          My account
                        </Link>
                        .
                      </span>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </Layout>
  );
}
