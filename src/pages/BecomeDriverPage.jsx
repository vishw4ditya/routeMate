import React, { useState } from 'react';
import { CarFront, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';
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
import './RoutematePages.css';

const REQUIRED_DOCS = [
  'Government-issued identity proof',
  'Valid driving licence',
  'Vehicle registration certificate',
  'Active vehicle insurance',
  'Vehicle fitness certificate',
  'Applicable permits and pollution certificate',
];

export function BecomeDriverPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState('car');
  const [cityRoute, setCityRoute] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Independent Drivers &amp; Vehicle Owners
          </Badge>
          <h1 className="rm-hero-band__title">
            Turn Your Vehicle Into an Opportunity.
          </h1>
          <div className="rm-hero-band__actions">
            <a href="#driver-register" className="btn btn-primary btn-lg">
              Register Your Interest
            </a>
            <Button to="/how-it-works" variant="secondary" size="lg">
              How Onboarding Works
            </Button>
          </div>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-grid-3">
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <CarFront size={20} />
              </span>
              <h2 className="rm-card__title">Cars &amp; Vans Welcome</h2>
              <p className="rm-card__desc">
                Offer available seats on your daily drive or operate dedicated
                commute and group van routes for individuals and companies.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <ShieldCheck size={20} />
              </span>
              <h2 className="rm-card__title">Driver Verification Process</h2>
              <p className="rm-card__desc">
                Every driver and vehicle owner completes document review and
                identity checks before accepting regular trip requests.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <FileCheck2 size={20} />
              </span>
              <h2 className="rm-card__title">Required Documents</h2>
              <ul className="rm-list">
                {REQUIRED_DOCS.map((doc) => (
                  <li key={doc}>
                    <CheckCircle2 size={16} className="rm-list__icon" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="driver-register" className="section-band bg-white">
        <div className="container" style={{ maxWidth: '760px' }}>
          <form onSubmit={handleSubmit} className="card rm-form-card">
            <div>
              <h2 className="rm-section-title">Register Your Interest</h2>
              <p className="rm-section-sub">
                Tell us about your vehicle and preferred commute corridor.
                (Frontend inquiry preview — no account is created.)
              </p>
            </div>

            {submitted && (
              <div className="status-banner status-banner-success" role="status">
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  Thank you, <strong>{name}</strong>! Your driver interest form
                  was recorded (simulated) for {vehicleType.toUpperCase()} routes.
                </span>
              </div>
            )}

            <div className="rm-form-grid">
              <div className="field-group">
                <label htmlFor="drv-name" className="field-label">
                  Full Name
                </label>
                <input
                  id="drv-name"
                  type="text"
                  className="input-control"
                  placeholder="Marcus Vance"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="drv-phone" className="field-label">
                  Phone Number
                </label>
                <input
                  id="drv-phone"
                  type="tel"
                  className="input-control"
                  placeholder="+1 (555) 012-3456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="drv-vehicle" className="field-label">
                  Vehicle Category
                </label>
                <Select value={vehicleType} onValueChange={setVehicleType}>
                  <SelectTrigger id="drv-vehicle" className="input-control">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="car">Sedan / Car (Shared or Private)</SelectItem>
                    <SelectItem value="van">Group / School Van</SelectItem>
                    <SelectItem value="personal">Personal Driver (No Vehicle)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="field-group">
                <label htmlFor="drv-route" className="field-label">
                  Preferred Route or Area
                </label>
                <input
                  id="drv-route"
                  type="text"
                  className="input-control"
                  placeholder="e.g. Downtown to Tech Park"
                  value={cityRoute}
                  onChange={(e) => setCityRoute(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Button type="submit" variant="primary" size="lg">
                Register Your Interest
              </Button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
