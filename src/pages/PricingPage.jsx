import React, { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { PRICING_PLANS } from '../data/routemateData';
import './RoutematePages.css';

export function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Illustrative Pricing &amp; Plans
          </Badge>
          <h1 className="rm-hero-band__title">
            Transparent Subscriptions &amp; Flexible Commute Plans
          </h1>
          <div className="rm-hero-band__actions">
            <Button to="/services" variant="primary" size="lg">
              Explore Transportation Options
            </Button>
          </div>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-notice-box" style={{ marginBottom: '28px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <Info size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Illustrative Rates Only:</strong> All figures below are
              sample illustrative ranges, not confirmed rates. Final pricing
              depends on route, distance, vehicle type, number of seats, travel
              timings, and agreed service terms.
            </div>
          </div>

          <div className="rm-grid-4">
            {PRICING_PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <article
                  key={plan.id}
                  className="card rm-card"
                  style={{
                    borderColor: isSelected
                      ? 'var(--color-primary)'
                      : undefined,
                    boxShadow: isSelected ? 'var(--shadow-card)' : undefined,
                  }}
                >
                  <div className="rm-card__top">
                    <h2 className="rm-card__title">{plan.name}</h2>
                    <Badge
                      variant={isSelected ? 'info' : 'muted'}
                      size="sm"
                    >
                      {plan.tag}
                    </Badge>
                  </div>
                  <div>
                    <div className="rm-price-value">{plan.illustrativePrice}</div>
                    <span className="field-hint">{plan.unit}</span>
                  </div>
                  <p className="rm-card__desc">{plan.description}</p>
                  <ul className="rm-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <CheckCircle2 size={16} className="rm-list__icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                    <Button
                      type="button"
                      variant={isSelected ? 'primary' : 'outline-blue'}
                      size="sm"
                      fullWidth
                      onClick={() => setSelectedPlan(plan.id)}
                    >
                      {isSelected ? 'Selected Plan' : 'Select Plan'}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-band bg-white">
        <div className="container">
          <div className="rm-grid-2">
            <article className="card-ice rm-card">
              <h2 className="rm-card__title">Ride &amp; Booking Formats</h2>
              <ul className="rm-list">
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>
                    <strong>Shared-seat transportation:</strong> Split route
                    costs with fellow commuters on cars and group vans.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>
                    <strong>Private vehicle transportation:</strong> Reserve an
                    entire vehicle for solo, family, or executive commutes.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>
                    <strong>Personal driver booking:</strong> Hourly or daily
                    driver arrangements for your own vehicle.
                  </span>
                </li>
              </ul>
            </article>
            <article className="card-ice rm-card">
              <h2 className="rm-card__title">Platform Service-Fee Model</h2>
              <p className="rm-card__desc">
                Routemate operates as a marketplace connecting passengers and
                organizations with independent drivers and vehicle owners. A
                transparent platform service fee supports route matching,
                verification workflows, and customer support—without presenting
                illustrative estimates as guaranteed driver earnings.
              </p>
              <div style={{ marginTop: 'auto' }}>
                <Button to="/services" variant="primary" size="md">
                  Explore Transportation Options
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
