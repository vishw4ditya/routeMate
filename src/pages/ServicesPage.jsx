import React from 'react';
import {
  Bike,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  GraduationCap,
  UserCheck,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ROUTEMATE_SERVICES } from '../data/routemateData';
import './RoutematePages.css';

const SERVICE_ICONS = {
  'office-commute': Briefcase,
  'corporate-transport': Building2,
  'school-transport': GraduationCap,
  'group-van-routes': Bus,
  'auto-bike-rides': Bike,
  'personal-driver': UserCheck,
};

export function ServicesPage() {
  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Routemate Services
          </Badge>
          <h1 className="rm-hero-band__title">
            Organized Transportation for Every Daily Need
          </h1>
          <div className="rm-hero-band__actions">
            <Button to="/find-a-ride" variant="primary" size="lg">
              Find Routes
            </Button>
            <Button to="/pricing" variant="secondary" size="lg">
              View Illustrative Pricing
            </Button>
          </div>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-grid-3">
            {ROUTEMATE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Briefcase;
              return (
                <article key={service.id} className="card rm-card">
                  <div className="rm-card__top">
                    <span className="rm-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <Badge variant="info" size="sm">
                      {service.badge}
                    </Badge>
                  </div>
                  <h2 className="rm-card__title">{service.title}</h2>
                  <p className="rm-card__desc">{service.summary}</p>
                  <ul className="rm-list">
                    {service.benefits.map((benefit) => (
                      <li key={benefit}>
                        <CheckCircle2 size={16} className="rm-list__icon" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                    <Button to={service.ctaTo} variant="primary" size="sm" fullWidth>
                      {service.ctaLabel}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
