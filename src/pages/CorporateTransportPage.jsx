import React, { useState } from 'react';
import { Building2, CheckCircle2, Clock, Users } from 'lucide-react';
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

export function CorporateTransportPage() {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('25-100');
  const [paymentModel, setPaymentModel] = useState('company-paid');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Corporate Transportation
          </Badge>
          <h1 className="rm-hero-band__title">
            Smarter Employee Transportation for Modern Businesses.
          </h1>
          <div className="rm-hero-band__actions">
            <a href="#corporate-consultation" className="btn btn-primary btn-lg">
              Request a Corporate Consultation
            </a>
            <Button to="/pricing" variant="secondary" size="lg">
              Explore Plans
            </Button>
          </div>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-section-header">
            <h2 className="rm-section-title">
              Flexible Payment &amp; Route Arrangements
            </h2>
            <p className="rm-section-sub">
              Structured around your office locations, team shifts, and budget
              preferences.
            </p>
          </div>

          <div className="rm-grid-3">
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <Building2 size={20} />
              </span>
              <h3 className="rm-card__title">Company-Paid Transportation</h3>
              <p className="rm-card__desc">
                Offer fully sponsored daily commute routes as an employee
                benefit for offices and shift-based operations.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <Users size={20} />
              </span>
              <h3 className="rm-card__title">Shared Company &amp; Employee</h3>
              <p className="rm-card__desc">
                Split monthly subscription costs between the organization and
                participating employees on shared car and van corridors.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <Clock size={20} />
              </span>
              <h3 className="rm-card__title">Employee-Paid Subscriptions</h3>
              <p className="rm-card__desc">
                Give employees access to organized, company-aligned commute
                routes funded directly by individual monthly plans.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-band bg-white">
        <div className="container">
          <div className="rm-grid-3">
            <article className="card-ice rm-card">
              <h3 className="rm-card__title">Benefits for HR Teams</h3>
              <ul className="rm-list">
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Simplified pickup and drop-off route planning</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Shift-aligned vehicle and seat allocation</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Predictable monthly transport agreements</span>
                </li>
              </ul>
            </article>
            <article className="card-ice rm-card">
              <h3 className="rm-card__title">Benefits for Employees</h3>
              <ul className="rm-list">
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Stress-free, punctual daily office commutes</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Verified drivers and transparent vehicle details</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Affordable shared-seat commute options</span>
                </li>
              </ul>
            </article>
            <article className="card-ice rm-card">
              <h3 className="rm-card__title">Benefits for Transport Providers</h3>
              <ul className="rm-list">
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Consistent weekday route demand</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Higher seat utilization on cars and vans</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="rm-list__icon" />
                  <span>Clear monthly schedule commitments</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="corporate-consultation" className="section-band bg-ice">
        <div className="container" style={{ maxWidth: '780px' }}>
          <form onSubmit={handleSubmit} className="card rm-form-card">
            <div>
              <h2 className="rm-section-title">
                Request a Corporate Consultation
              </h2>
              <p className="rm-section-sub">
                Share your office locations, shift timings, and team size. This
                frontend preview demonstrates the corporate inquiry flow.
              </p>
            </div>

            {submitted && (
              <div className="status-banner status-banner-success" role="status">
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  Consultation request received for <strong>{company}</strong>{' '}
                  (frontend preview). Our corporate mobility team will follow up
                  at {email}.
                </span>
              </div>
            )}

            <div className="rm-form-grid">
              <div className="field-group">
                <label htmlFor="corp-company" className="field-label">
                  Company Name
                </label>
                <input
                  id="corp-company"
                  type="text"
                  className="input-control"
                  placeholder="Acme Technologies"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="corp-email" className="field-label">
                  Work Email
                </label>
                <input
                  id="corp-email"
                  type="email"
                  className="input-control"
                  placeholder="hr@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="corp-size" className="field-label">
                  Commuting Team Size
                </label>
                <Select value={teamSize} onValueChange={setTeamSize}>
                  <SelectTrigger id="corp-size" className="input-control">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10-25">10 – 25 employees</SelectItem>
                    <SelectItem value="25-100">25 – 100 employees</SelectItem>
                    <SelectItem value="100-500">100 – 500 employees</SelectItem>
                    <SelectItem value="500+">500+ employees</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="field-group">
                <label htmlFor="corp-payment" className="field-label">
                  Preferred Payment Arrangement
                </label>
                <Select value={paymentModel} onValueChange={setPaymentModel}>
                  <SelectTrigger id="corp-payment" className="input-control">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="company-paid">Company-paid</SelectItem>
                    <SelectItem value="shared">Shared company &amp; employee</SelectItem>
                    <SelectItem value="employee-paid">Employee-paid subscription</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="corp-notes" className="field-label">
                Office Locations &amp; Shift Details
              </label>
              <textarea
                id="corp-notes"
                rows={3}
                className="input-control"
                placeholder="Share pickup corridors, office address, and shift timings..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div>
              <Button type="submit" variant="primary" size="lg">
                Request a Corporate Consultation
              </Button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
