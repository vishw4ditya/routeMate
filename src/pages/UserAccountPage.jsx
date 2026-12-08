import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { INITIAL_ACCOUNT_DATA } from '../data/mockData';
import { useAppState } from '../context/AppStateContext';
import './UserAccountPage.css';

const TABS = [
  { id: 'upcoming', label: 'Upcoming & past trips' },
  { id: 'published', label: 'Published rides' },
  { id: 'payments', label: 'Payment methods' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'settings', label: 'Settings' },
];

export function UserAccountPage() {
  const { user, upcomingTrips, pastTrips, publishedRides } = useAppState();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [instantVerified, setInstantVerified] = useState(true);
  const [settingsSaved, setSettingsSaved] = useState(false);

  return (
    <Layout bgClass="bg-ice">
      <div className="container account-container">
        {/* Profile Summary Card */}
        <section className="card account-summary-card">
          <div className="account-summary__identity">
            <img
              src={user.avatar}
              alt={user.name}
              className="account-summary__avatar"
            />
            <div>
              <h1 className="account-summary__name">{user.name}</h1>
              <p className="account-summary__meta tabular-nums">
                {user.rating} ★ · {user.reviewsCount} reviews · {user.city}
              </p>
            </div>
          </div>

          <div className="account-summary__actions">
            <Badge variant="success">
              <BadgeCheck size={16} aria-hidden="true" />
              <span>ID &amp; License Verified</span>
            </Badge>
            <Button to="/publish-a-ride" variant="primary" size="md">
              Publish a ride
            </Button>
          </div>
        </section>

        {/* Account Tabs */}
        <div
          role="tablist"
          aria-label="Account sections"
          className="account-tablist"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                className={`account-tab ${isSelected ? 'account-tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        {activeTab === 'upcoming' && (
          <section
            id="panel-upcoming"
            role="tabpanel"
            aria-labelledby="tab-upcoming"
            className="account-trips-grid"
          >
            {upcomingTrips.map((trip) => (
              <article key={trip.id} className="card account-panel-card">
                <div className="account-panel-card__top">
                  <Badge variant="success" size="sm">
                    {trip.status}
                  </Badge>
                  <span className="account-panel-card__ref tabular-nums">
                    {trip.ref}
                  </span>
                </div>
                <h2 className="account-panel-card__title">{trip.route}</h2>
                <p className="account-panel-card__details tabular-nums">
                  {trip.details}
                </p>
                {trip.rideId && (
                  <Link
                    to={`/ride/${trip.rideId}`}
                    className="account-panel-card__link"
                  >
                    View ticket &amp; pickup details
                  </Link>
                )}
              </article>
            ))}

            {pastTrips.map((trip) => (
              <article key={trip.id} className="card account-panel-card">
                <div className="account-panel-card__top">
                  <Badge variant="muted" size="sm">
                    {trip.status}
                  </Badge>
                  <span className="account-panel-card__ref tabular-nums">
                    {trip.ref}
                  </span>
                </div>
                <h2 className="account-panel-card__title">{trip.route}</h2>
                <p className="account-panel-card__details tabular-nums">
                  {trip.details}
                </p>
              </article>
            ))}
          </section>
        )}

        {activeTab === 'published' && (
          <section
            id="panel-published"
            role="tabpanel"
            aria-labelledby="tab-published"
            className="account-trips-grid"
          >
            {publishedRides.map((ride) => (
              <article key={ride.id} className="card account-panel-card">
                <h2 className="account-panel-card__title">{ride.route}</h2>
                <p className="account-panel-card__details tabular-nums">
                  {ride.details}
                </p>
              </article>
            ))}
          </section>
        )}

        {activeTab === 'payments' && (
          <section
            id="panel-payments"
            role="tabpanel"
            aria-labelledby="tab-payments"
            className="card account-panel-card"
          >
            <h2 className="account-panel-card__title">Saved payment methods</h2>
            <p className="account-panel-card__details tabular-nums">
              {INITIAL_ACCOUNT_DATA.payments.card}
            </p>
            <p className="account-panel-card__details tabular-nums">
              {INITIAL_ACCOUNT_DATA.payments.payoutBank}
            </p>
          </section>
        )}

        {activeTab === 'reviews' && (
          <section
            id="panel-reviews"
            role="tabpanel"
            aria-labelledby="tab-reviews"
            className="card account-panel-card"
          >
            <h2 className="account-panel-card__title">
              Recent passenger reviews
            </h2>
            {INITIAL_ACCOUNT_DATA.reviews.map((rev) => (
              <p key={rev.id} className="account-panel-card__details">
                {rev.quote}
              </p>
            ))}
          </section>
        )}

        {activeTab === 'settings' && (
          <section
            id="panel-settings"
            role="tabpanel"
            aria-labelledby="tab-settings"
            className="card account-settings-card"
          >
            <h2 className="account-panel-card__title">
              Notification &amp; account settings
            </h2>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={smsAlerts}
                onChange={(e) => {
                  setSmsAlerts(e.target.checked);
                  setSettingsSaved(true);
                }}
              />
              <span>SMS alerts for booking requests &amp; pickup updates</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={instantVerified}
                onChange={(e) => {
                  setInstantVerified(e.target.checked);
                  setSettingsSaved(true);
                }}
              />
              <span>Allow instant booking for ID-verified riders</span>
            </label>
            {settingsSaved && (
              <p
                role="status"
                className="field-hint"
                style={{ color: 'var(--color-success)', fontWeight: 600 }}
              >
                Preferences updated locally for this session.
              </p>
            )}
          </section>
        )}
      </div>
    </Layout>
  );
}
