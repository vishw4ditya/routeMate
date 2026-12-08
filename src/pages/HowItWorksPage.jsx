import React from 'react';
import { Building2, CarFront, User } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { HOW_IT_WORKS_STEPS } from '../data/routemateData';
import './RoutematePages.css';

export function HowItWorksPage() {
  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Step-by-Step Guide
          </Badge>
          <h1 className="rm-hero-band__title">How Routemate Works</h1>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-section-header">
            <h2 className="rm-section-title">The 8-Step Booking Journey</h2>
            <p className="rm-section-sub">
              Simple, transparent matching for daily, weekly, and monthly
              commutes.
            </p>
          </div>
          <div className="rm-grid-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <article key={item.step} className="card rm-card">
                <span className="rm-step-num">Step {item.step}</span>
                <h3 className="rm-card__title">{item.title}</h3>
                <p className="rm-card__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band bg-white">
        <div className="container">
          <div className="rm-grid-3">
            <article className="card-ice rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <User size={20} />
              </span>
              <h2 className="rm-card__title">For Individual Customers</h2>
              <p className="rm-card__desc">
                Enter your route, pick shared seats or a private vehicle, choose
                a daily, weekly, or monthly plan, and travel with verified
                drivers.
              </p>
              <Button to="/find-a-ride" variant="outline-blue" size="sm">
                Find a Ride
              </Button>
            </article>
            <article className="card-ice rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <Building2 size={20} />
              </span>
              <h2 className="rm-card__title">For Corporate Customers</h2>
              <p className="rm-card__desc">
                Plan employee pickup and drop-off corridors around office shifts
                and choose company-paid, shared, or employee-paid models.
              </p>
              <Button to="/corporate-transport" variant="outline-blue" size="sm">
                Corporate Transport
              </Button>
            </article>
            <article className="card-ice rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <CarFront size={20} />
              </span>
              <h2 className="rm-card__title">For Drivers &amp; Owners</h2>
              <p className="rm-card__desc">
                Complete document verification, list available seats on cars or
                vans, and accept regular commute requests that match your
                schedule.
              </p>
              <Button to="/become-a-driver" variant="outline-blue" size="sm">
                Become a Driver
              </Button>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
