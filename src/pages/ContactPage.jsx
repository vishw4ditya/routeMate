import React, { useState } from 'react';
import { CheckCircle2, Headphones, Mail, MapPin } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import './RoutematePages.css';

export function ContactPage() {
  const [inquiryType, setInquiryType] = useState('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Contact Routemate
          </Badge>
          <h1 className="rm-hero-band__title">Get in Touch With Our Team</h1>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div className="rm-grid-2">
            <form onSubmit={handleSubmit} className="card rm-form-card">
              <div>
                <h2 className="rm-section-title">Send an Inquiry</h2>
                <p className="rm-section-sub">
                  Choose an inquiry category (frontend preview with sample
                  confirmation).
                </p>
              </div>

              <div className="rm-tabs" role="tablist" aria-label="Inquiry type">
                {[
                  { id: 'general', label: 'General Inquiry' },
                  { id: 'corporate', label: 'Corporate Transport' },
                  { id: 'driver', label: 'Driver Partnership' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={inquiryType === tab.id}
                    className={`rm-tab-btn ${inquiryType === tab.id ? 'rm-tab-btn--active' : ''}`}
                    onClick={() => {
                      setInquiryType(tab.id);
                      setSent(false);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {sent && (
                <div className="status-banner status-banner-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    Thank you, <strong>{name}</strong>! Your{' '}
                    <strong>{inquiryType}</strong> inquiry was submitted
                    (simulated).
                  </span>
                </div>
              )}

              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="input-control"
                  placeholder="Elena Martinez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="input-control"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-msg" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  className="input-control"
                  placeholder="Tell us about your route, company, or vehicle..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div>
                <Button type="submit" variant="primary" size="lg">
                  Submit Inquiry
                </Button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <article className="card rm-card">
                <span className="rm-icon-box" aria-hidden="true">
                  <Headphones size={20} />
                </span>
                <h2 className="rm-card__title">Customer Support</h2>
                <p className="rm-card__desc">
                  Need help with a route inquiry, subscription plan, or safety
                  question? Visit our FAQ or Safety &amp; Trust center anytime.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Button to="/faq" variant="outline-blue" size="sm">
                    Browse FAQ
                  </Button>
                  <Button to="/help-and-safety" variant="secondary" size="sm">
                    Safety &amp; Trust
                  </Button>
                </div>
              </article>

              <article className="card rm-card">
                <span className="rm-icon-box" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <h2 className="rm-card__title">Direct Channels</h2>
                <p className="rm-card__desc">
                  General &amp; Corporate: support@routemate.demo
                </p>
                <p className="rm-card__desc">
                  Follow Routemate: LinkedIn · X · Instagram (sample links)
                </p>
              </article>

              <article className="card rm-card">
                <span className="rm-icon-box" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <h2 className="rm-card__title">Service Areas</h2>
                <p className="rm-card__desc">
                  Routemate is designed to support urban and suburban commute
                  corridors, business parks, and school routes subject to local
                  driver availability and regulations.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
