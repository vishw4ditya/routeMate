import React from 'react';
import { BadgeCheck, Building2, CarFront, CheckCircle2, Headphones, Lock } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { MEDIA } from '../assets/media';
import './AboutPage.css';
import './RoutematePages.css';

export function AboutPage() {
  return (
    <Layout bgClass="bg-white">
      {/* Mission Hero */}
      <section className="section-band bg-ice">
        <div className="container about-hero-grid">
          <div className="about-hero__copy">
            <h1 className="about-hero__title">Making every empty seat count.</h1>
            <p className="about-hero__lead">
              Every day, millions of commuters and companies struggle with
              unreliable, costly, or fragmented daily travel. Routemate
              connects individuals, businesses, and families with independent
              drivers and vehicle owners for organized, affordable, and
              dependable transportation.
            </p>
            <div className="about-hero__actions">
              <Button to="/find-a-ride" variant="primary" size="lg">
                Find your next ride
              </Button>
              <Button to="/publish-a-ride" variant="secondary" size="lg">
                Offer empty seats
              </Button>
            </div>
          </div>

          <div>
            <img
              src={MEDIA.aboutSuv.src}
              alt={MEDIA.aboutSuv.alt}
              className="about-hero__img"
            />
          </div>
        </div>
      </section>

      {/* Trust & Safety Practices */}
      <section className="section-band bg-white">
        <div className="container">
          <div className="about-trust__header">
            <h2 className="about-trust__title">
              How trust works on Routemate
            </h2>
            <p className="about-hero__lead">
              Safety is built into every step before, during, and after a trip.
            </p>
          </div>

          <div className="about-trust__grid">
            <article className="card-ice about-trust-card">
              <span className="about-trust-card__icon" aria-hidden="true">
                <BadgeCheck size={20} />
              </span>
              <h3 className="about-trust-card__title">ID &amp; license checks</h3>
              <p className="about-trust-card__desc">
                All drivers verify their driver’s license and government ID, and
                passengers verify their identity before booking.
              </p>
            </article>

            <article className="card-ice about-trust-card">
              <span className="about-trust-card__icon" aria-hidden="true">
                <Lock size={20} />
              </span>
              <h3 className="about-trust-card__title">
                Escrow-protected fares
              </h3>
              <p className="about-trust-card__desc">
                Payments stay inside Routemate until the trip finishes,
                protecting both riders and drivers from no-shows.
              </p>
            </article>

            <article className="card-ice about-trust-card">
              <span className="about-trust-card__icon" aria-hidden="true">
                <Headphones size={20} />
              </span>
              <h3 className="about-trust-card__title">
                24/7 live trip support
              </h3>
              <p className="about-trust-card__desc">
                Share your live route link with family and reach our dedicated
                safety desk any hour of the day.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Marketplace Approach */}
      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-grid-2">
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <CarFront size={20} />
              </span>
              <h2 className="rm-card__title">Our Mission &amp; Vision</h2>
              <p className="rm-card__desc">
                Our mission is to make everyday commuting organized,
                predictable, and accessible by matching regular travel demand
                with available seats and independent vehicles. Our vision is a
                connected mobility marketplace where fewer empty seats travel
                the same corridors every day.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <Building2 size={20} />
              </span>
              <h2 className="rm-card__title">Problems We Aim to Solve</h2>
              <ul className="rm-list">
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Unpredictable daily commute costs and last-minute cancellations</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Complex employee shift transport coordination for growing companies</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Underutilized vehicles and empty seats along recurring routes</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta-band">
        <div className="container about-cta-band__inner">
          <div>
            <h2 className="about-cta-band__title">
              Ready for your next trip?
            </h2>
            <p className="about-cta-band__desc">
              Explore Routemate commute options for individuals, companies, and
              independent vehicle owners.
            </p>
          </div>
          <Button to="/sign-up" variant="primary" size="lg">
            Create free account
          </Button>
        </div>
      </section>
    </Layout>
  );
}
