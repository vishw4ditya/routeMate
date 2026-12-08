import React, { useMemo, useState } from 'react';
import { BadgeCheck, ChevronDown, ChevronUp, FileCheck2, Search, ShieldCheck, Siren } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { FAQ_ITEMS } from '../data/mockData';
import './HelpSafetyPage.css';
import './RoutematePages.css';

export function HelpSafetyPage() {
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState(['verify']);
  const [ticketSent, setTicketSent] = useState(false);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleFaq = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <Layout bgClass="bg-ice">
      <div className="container help-container">
        {/* Hero Search */}
        <section className="help-hero">
          <h1 className="help-hero__title">Help &amp; Safety Center</h1>
          <p className="help-hero__sub">
            Search answers about bookings, ID verification, cancellations, and
            trip safety.
          </p>
          <div className="help-search-wrap">
            <span className="help-search-icon" aria-hidden="true">
              <Search size={19} />
            </span>
            <label htmlFor="faq-search" className="sr-only">
              Search help articles
            </label>
            <input
              id="faq-search"
              type="search"
              className="help-search-input"
              placeholder="Search e.g. cancellation, ID check, refund..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </section>

        {/* Safety & Verification Pillars */}
        <section style={{ marginBottom: '36px' }} aria-label="Safety and verification standards">
          <div className="rm-grid-3">
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <BadgeCheck size={20} />
              </span>
              <h2 className="rm-card__title">Driver &amp; Licence Checks</h2>
              <p className="rm-card__desc">
                Onboarding verification framework covering identity proof and
                valid driving licences before drivers accept trip requests.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <FileCheck2 size={20} />
              </span>
              <h2 className="rm-card__title">Vehicle &amp; Expiry Monitoring</h2>
              <p className="rm-card__desc">
                Registration, insurance, fitness, and permit checks, paired with
                a planned automated document expiry monitoring concept.
              </p>
            </article>
            <article className="card rm-card">
              <span className="rm-icon-box" aria-hidden="true">
                <ShieldCheck size={20} />
              </span>
              <h2 className="rm-card__title">School Handover Safety Concept</h2>
              <p className="rm-card__desc">
                Proposed school van features include parent boarding and
                drop-off updates and an authorized child handover protocol.
              </p>
            </article>
          </div>
        </section>

        <div className="help-grid">
          {/* Searchable FAQ */}
          <section className="faq-section" aria-label="Frequently asked questions">
            <h2 className="faq-section__title">Frequently asked questions</h2>

            {filteredFaqs.length > 0 ? (
              <div className="faq-list">
                {filteredFaqs.map((item) => {
                  const isOpen = openIds.includes(item.id);
                  return (
                    <div key={item.id} className="card faq-item">
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggleFaq(item.id)}
                      >
                        <span>{item.question}</span>
                        {isOpen ? (
                          <ChevronUp size={19} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={19} aria-hidden="true" />
                        )}
                      </button>
                      {isOpen && (
                        <div id={`faq-panel-${item.id}`} className="faq-answer">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="card" style={{ padding: '24px' }} role="status">
                <p className="field-hint">
                  No help articles matched “{query}”. Try searching for{' '}
                  <strong>verification</strong>, <strong>refund</strong>, or{' '}
                  <strong>scam</strong>.
                </p>
              </div>
            )}
          </section>

          {/* Emergency & Reporting Sidebar */}
          <aside className="help-aside">
            <div className="emergency-card">
              <div className="emergency-card__head">
                <Siren size={22} aria-hidden="true" />
                <h2 className="emergency-card__title">Emergency assistance</h2>
              </div>
              <p>
                In an immediate roadside or medical emergency, call{' '}
                <strong>911</strong> first. Then reach our 24/7 urgent safety
                line:
              </p>
              <a
                href="tel:+18005550199"
                className="emergency-card__phone tabular-nums"
              >
                +1 (800) 555-0199
              </a>
            </div>

            <div className="card support-card">
              <h3 className="support-card__title">
                Report an issue or contact support
              </h3>
              <p className="field-hint">
                Average response time: under 15 minutes.
              </p>
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => setTicketSent(true)}
              >
                Open support ticket
              </Button>
              {ticketSent && (
                <p
                  role="status"
                  className="field-hint"
                  style={{ color: 'var(--color-success)', fontWeight: 600 }}
                >
                  Support request #RM-4092 opened (simulated). A specialist will
                  message you shortly.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
