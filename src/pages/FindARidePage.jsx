import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeCheck, Search, SearchX } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { CARPOOL_RIDES } from '../data/mockData';
import './FindARidePage.css';

function formatShortDate(isoDate) {
  if (!isoDate) return 'Mon, Dec 14';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return 'Mon, Dec 14';
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function cleanCityLabel(str, fallback) {
  if (!str) return fallback;
  return str.split(',')[0].trim() || fallback;
}

export function FindARidePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFrom = searchParams.get('from') || 'San Francisco, CA';
  const initialTo = searchParams.get('to') || 'Los Angeles, CA';
  const initialDate = searchParams.get('date') || '2026-12-14';
  const initialSeats = searchParams.get('seats') || '2';

  const [fromInput, setFromInput] = useState(initialFrom);
  const [toInput, setToInput] = useState(initialTo);
  const [dateInput, setDateInput] = useState(initialDate);
  const [seatsInput, setSeatsInput] = useState(initialSeats);

  const [activeSearch, setActiveSearch] = useState({
    from: initialFrom,
    to: initialTo,
    date: initialDate,
    seats: Number(initialSeats) || 1,
  });

  const [maxPrice, setMaxPrice] = useState(45);
  const [timeWindows, setTimeWindows] = useState({
    morning: true,
    afternoon: true,
    evening: true,
  });
  const [instantOnly, setInstantOnly] = useState(false);
  const [evOnly, setEvOnly] = useState(false);
  const [luggageOnly, setLuggageOnly] = useState(false);
  const [sortBy, setSortBy] = useState('earliest');

  const handleUpdateSearch = (e) => {
    e.preventDefault();
    const nextFrom = fromInput.trim() || 'San Francisco, CA';
    const nextTo = toInput.trim() || 'Los Angeles, CA';
    setActiveSearch({
      from: nextFrom,
      to: nextTo,
      date: dateInput || '2026-12-14',
      seats: Number(seatsInput) || 1,
    });
    setSearchParams({
      from: nextFrom,
      to: nextTo,
      date: dateInput || '2026-12-14',
      seats: seatsInput,
    });
  };

  const resetAllFilters = () => {
    setMaxPrice(45);
    setTimeWindows({ morning: true, afternoon: true, evening: true });
    setInstantOnly(false);
    setEvOnly(false);
    setLuggageOnly(false);
  };

  const toggleWindow = (key) => {
    setTimeWindows((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredRides = useMemo(() => {
    const list = CARPOOL_RIDES.filter((ride) => {
      if (ride.price > maxPrice) return false;
      if (!timeWindows[ride.timeWindow]) return false;
      if (instantOnly && !ride.instantBooking) return false;
      if (evOnly && !ride.evOrHybrid) return false;
      if (luggageOnly && !ride.largeLuggage) return false;
      if (ride.seatsLeft < activeSearch.seats) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'lowest') return a.price - b.price;
      if (sortBy === 'rating') return b.driver.rating - a.driver.rating;
      return a.departureMinutes - b.departureMinutes;
    });
  }, [
    maxPrice,
    timeWindows,
    instantOnly,
    evOnly,
    luggageOnly,
    sortBy,
    activeSearch.seats,
  ]);

  const displayFrom = cleanCityLabel(activeSearch.from, 'San Francisco');
  const displayTo = cleanCityLabel(activeSearch.to, 'Los Angeles');
  const dateText = formatShortDate(activeSearch.date);

  return (
    <Layout bgClass="bg-ice">
      {/* Search Strip */}
      <section className="search-strip" aria-label="Modify ride search">
        <div className="container">
          <form onSubmit={handleUpdateSearch} className="search-strip__grid">
            <div className="field-group">
              <label htmlFor="filter-from" className="field-label">
                From
              </label>
              <input
                id="filter-from"
                type="text"
                className="input-control"
                value={fromInput}
                onChange={(e) => setFromInput(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="filter-to" className="field-label">
                To
              </label>
              <input
                id="filter-to"
                type="text"
                className="input-control"
                value={toInput}
                onChange={(e) => setToInput(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="filter-date" className="field-label">
                Date
              </label>
              <input
                id="filter-date"
                type="date"
                className="input-control tabular-nums"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="filter-seats" className="field-label">
                Passengers
              </label>
              <Select value={seatsInput} onValueChange={setSeatsInput}>
                <SelectTrigger
                  id="filter-seats"
                  className="input-control tabular-nums"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 seat</SelectItem>
                  <SelectItem value="2">2 seats</SelectItem>
                  <SelectItem value="3">3 seats</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Button type="submit" variant="primary" size="md" fullWidth>
                <Search size={17} aria-hidden="true" />
                <span>Update</span>
              </Button>
            </div>
          </form>
        </div>
      </section>

      <div className="container find-layout">
        {/* Filters Sidebar */}
        <aside className="card filters-panel" aria-label="Ride filters">
          <div className="filters-panel__header">
            <h2 className="filters-panel__title">Filters</h2>
            <button
              type="button"
              className="text-link-btn"
              onClick={resetAllFilters}
            >
              Reset all
            </button>
          </div>

          <div>
            <div className="price-range-header">
              <label htmlFor="max-price" className="field-label">
                Max price per seat
              </label>
              <span className="price-range-val tabular-nums">${maxPrice}</span>
            </div>
            <input
              id="max-price"
              type="range"
              min="15"
              max="60"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-range-slider"
            />
          </div>

          <fieldset className="filter-fieldset">
            <legend className="filter-legend">Departure time</legend>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={timeWindows.morning}
                onChange={() => toggleWindow('morning')}
              />
              <span>Before 12:00 PM (Morning)</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={timeWindows.afternoon}
                onChange={() => toggleWindow('afternoon')}
              />
              <span>12:00 PM – 06:00 PM (Afternoon)</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={timeWindows.evening}
                onChange={() => toggleWindow('evening')}
              />
              <span>After 06:00 PM (Evening)</span>
            </label>
          </fieldset>

          <fieldset className="filter-fieldset">
            <legend className="filter-legend">Amenities &amp; preferences</legend>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={instantOnly}
                onChange={(e) => setInstantOnly(e.target.checked)}
              />
              <span>Instant booking</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={evOnly}
                onChange={(e) => setEvOnly(e.target.checked)}
              />
              <span>Electric / Hybrid vehicle</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={luggageOnly}
                onChange={(e) => setLuggageOnly(e.target.checked)}
              />
              <span>Large luggage space</span>
            </label>
          </fieldset>

          <div className="filters-demo-wrap">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              fullWidth
              onClick={() => setMaxPrice(15)}
            >
              Preview empty-results state
            </Button>
          </div>
        </aside>

        {/* Results Column */}
        <section className="results-col" aria-label="Search results">
          <div className="results-header">
            <div>
              <h1 className="results-title">
                {displayFrom} → {displayTo}
              </h1>
              <p className="results-count tabular-nums">
                {filteredRides.length}{' '}
                {filteredRides.length === 1 ? 'ride available' : 'rides available'} ·{' '}
                {dateText}
              </p>
            </div>

            <div className="sort-wrap">
              <label htmlFor="sort-select" className="sort-label">
                Sort by:
              </label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger id="sort-select" className="sort-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectItem value="earliest">Earliest departure</SelectItem>
                  <SelectItem value="lowest">Lowest price</SelectItem>
                  <SelectItem value="rating">Highest driver rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredRides.length > 0 ? (
            <div className="rides-list">
              {filteredRides.map((ride) => (
                <article key={ride.id} className="card ride-card">
                  <div className="ride-card__top">
                    <div className="ride-card__timeline">
                      <div>
                        <p className="ride-card__time tabular-nums">
                          {ride.departureTime}
                        </p>
                        <p className="ride-card__stop">{ride.fromStop}</p>
                      </div>

                      <div className="ride-card__connector">
                        <span className="ride-card__duration tabular-nums">
                          {ride.duration}
                        </span>
                        <div className="ride-card__line" aria-hidden="true" />
                        <span className="ride-card__stops-badge">
                          {ride.stopsLabel}
                        </span>
                      </div>

                      <div>
                        <p className="ride-card__time tabular-nums">
                          {ride.arrivalTime}
                        </p>
                        <p className="ride-card__stop">{ride.toStop}</p>
                      </div>
                    </div>

                    <div className="ride-card__price-col">
                      <p className="ride-card__price tabular-nums">
                        ${ride.price}
                      </p>
                      <p
                        className={`ride-card__seats tabular-nums ${
                          ride.seatsLeft === 1
                            ? 'ride-card__seats--low'
                            : 'ride-card__seats--ok'
                        }`}
                      >
                        {ride.seatsLeft}{' '}
                        {ride.seatsLeft === 1 ? 'seat left' : 'seats left'}
                      </p>
                    </div>
                  </div>

                  <div className="ride-card__bottom">
                    <div className="ride-card__driver">
                      <img
                        src={ride.driver.avatar}
                        alt={ride.driver.name}
                        className="ride-card__avatar"
                      />
                      <div>
                        <div className="ride-card__driver-meta">
                          <span>
                            {ride.driver.shortName} ·{' '}
                            <span className="text-amber-dark tabular-nums">
                              {ride.driver.rating.toFixed(1)} ★ (
                              {ride.driver.reviewsCount})
                            </span>
                          </span>
                          {ride.driver.idVerified && (
                            <span className="ride-card__verified-pill">
                              <BadgeCheck size={12} aria-hidden="true" />
                              ID Verified
                            </span>
                          )}
                        </div>
                        <p className="ride-card__vehicle">
                          {ride.cardSubtitle}
                        </p>
                      </div>
                    </div>

                    <Button to={`/ride/${ride.id}`} variant="primary" size="sm">
                      View details
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="card empty-results-card" role="status">
              <span className="empty-results-card__icon" aria-hidden="true">
                <SearchX size={28} />
              </span>
              <h2 className="empty-results-card__title">
                No rides match your filters
              </h2>
              <p className="empty-results-card__desc">
                Try raising your maximum price, widening the departure window,
                or checking express bus routes for this corridor.
              </p>
              <div className="empty-results-card__actions">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={resetAllFilters}
                >
                  Clear all filters
                </Button>
                <Button to="/bus" variant="secondary" size="md">
                  Check bus routes
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
