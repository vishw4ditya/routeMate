import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CATEGORIZED_FAQS } from '../data/routemateData';
import './RoutematePages.css';

export function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState('ind-1');

  const categories = ['All', ...CATEGORIZED_FAQS.map((c) => c.category)];

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIZED_FAQS.filter(
      (sec) => activeCategory === 'All' || sec.category === activeCategory
    )
      .map((sec) => ({
        ...sec,
        items: sec.items.filter(
          (item) =>
            !q ||
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q)
        ),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [activeCategory, query]);

  return (
    <Layout bgClass="bg-white">
      <section className="rm-hero-band">
        <div className="container rm-hero-band__inner">
          <Badge variant="neutral" size="sm">
            Frequently Asked Questions
          </Badge>
          <h1 className="rm-hero-band__title">
            Answers Across Every Routemate Service
          </h1>
        </div>
      </section>

      <section className="section-band bg-ice">
        <div className="container">
          <div
            className="input-with-icon"
            style={{ maxWidth: '520px', marginBottom: '20px' }}
          >
            <span className="input-icon-left" aria-hidden="true">
              <Search size={17} />
            </span>
            <input
              type="search"
              className="input-control"
              placeholder="Search questions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search FAQs"
            />
          </div>

          <div className="rm-tabs" role="tablist" aria-label="FAQ categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`rm-tab-btn ${activeCategory === cat ? 'rm-tab-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {filteredSections.map((sec) => (
              <section key={sec.category}>
                <h2
                  className="rm-card__title"
                  style={{ marginBottom: '12px' }}
                >
                  {sec.category}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {sec.items.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                      <div key={item.id} className="card" style={{ padding: '18px 20px' }}>
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? '' : item.id)}
                          aria-expanded={isOpen}
                          style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            background: 'transparent',
                            border: 0,
                            fontSize: '16px',
                            fontWeight: 600,
                            color: 'var(--color-secondary)',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span>{item.question}</span>
                          {isOpen ? (
                            <ChevronUp size={18} aria-hidden="true" />
                          ) : (
                            <ChevronDown size={18} aria-hidden="true" />
                          )}
                        </button>
                        {isOpen && (
                          <p className="rm-card__desc" style={{ marginTop: '10px' }}>
                            {item.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div style={{ marginTop: '36px' }}>
            <Button to="/contact" variant="primary" size="md">
              Still have questions? Contact Us
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
