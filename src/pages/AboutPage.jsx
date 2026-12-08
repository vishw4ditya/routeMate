import React from 'react';
import { BadgeCheck, Headphones, Lock } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { MEDIA } from '../assets/media';
import './AboutPage.css';

export function AboutPage() {
  return (
    <Layout bgClass="bg-white">
      {/* Mission Hero */}
      <section className="section-band bg-ice">
        <div className="container about-hero-grid">
          <div className="about-hero__copy">
            <h1 className="about-hero__title">Making every empty seat count.</h1>
            <p className="about-hero__lead">
              Every day, millions of cars travel between cities with three or
              four empty seats. BlueRoute connects verified drivers and
              passengers so intercity travel becomes more affordable, social, and
              lower-emission.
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
              How trust works on BlueRoute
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
                Payments stay inside BlueRoute until the trip finishes,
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

      {/* Bottom CTA */}
      <section className="about-cta-band">
        <div className="container about-cta-band__inner">
          <div>
            <h2 className="about-cta-band__title">
              Ready for your next trip?
            </h2>
            <p className="about-cta-band__desc">
              Join over 1.2 million verified travelers sharing rides across North
              America.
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
