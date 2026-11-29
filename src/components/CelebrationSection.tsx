import React from 'react';
import { weddingData } from '../config/weddingData';

export const CelebrationSection: React.FC = () => {
  const { baraat } = weddingData;

  return (
    <section className="section" id="celebration-section">
      <h2 className="section__title reveal-item is-visible">Wedding Celebration</h2>
      <p
        className="reveal-item is-visible"
        style={{
          textAlign: 'center',
          fontFamily: 'var(--font-heading)',
          letterSpacing: '2px',
          color: 'var(--gold-deep)',
          fontSize: 'clamp(0.85rem, 2vw, 1rem)',
          marginTop: '-1.5rem',
          marginBottom: '2.5rem',
          textTransform: 'uppercase',
        }}
      >
        शुभ बारात प्रस्थान
      </p>

      <div style={{ maxWidth: '780px', margin: '0 auto', padding: '0 1rem' }}>
        <article className="card reveal-item is-visible" style={{ textAlign: 'center', padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1.5rem, 4vw, 3rem)' }}>
          <div
            style={{
              fontSize: '2rem',
              color: 'var(--gold-deep)',
              marginBottom: '1rem',
            }}
            aria-hidden="true"
          >
            🎺 ✨ 🥁
          </div>

          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.4rem, 4vw, 1.9rem)',
              color: 'var(--maroon)',
              marginBottom: '0.5rem',
            }}
          >
            {baraat.title}
          </h3>

          <p
            lang="hi"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.2rem',
              color: 'var(--gold-deep)',
              fontWeight: 600,
              marginBottom: '1.2rem',
            }}
          >
            {baraat.hindiTitle}
          </p>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontStyle: 'italic',
              fontSize: '1.15rem',
              color: 'var(--ink)',
              marginBottom: '1.5rem',
            }}
          >
            {baraat.quote}
          </p>

          <div
            style={{
              display: 'inline-block',
              padding: '1.25rem 2rem',
              borderRadius: '12px',
              background: 'rgba(201, 162, 39, 0.08)',
              border: '1px solid rgba(201, 162, 39, 0.3)',
              margin: '1rem 0',
              maxWidth: '100%',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--maroon)',
                marginBottom: '0.4rem',
                letterSpacing: '1px',
              }}
            >
              {baraat.route}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.2rem',
                color: 'var(--maroon-deep)',
                fontWeight: 700,
                margin: '0.3rem 0',
              }}
            >
              Departure Time: {baraat.time}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1rem',
                letterSpacing: '1.5px',
                color: 'var(--ink-soft)',
                marginTop: '0.3rem',
              }}
            >
              Date: <span style={{ fontWeight: 700, color: 'var(--maroon)' }}>{baraat.date} {baraat.weekday ? `(${baraat.weekday})` : ''}</span>
            </p>
          </div>

          {/* Explicit Confirmation Notice per Kankotri check */}
          {baraat.needsConfirmation && (
            <div
              style={{
                marginTop: '1.5rem',
                padding: '0.85rem 1.25rem',
                borderRadius: '8px',
                background: 'rgba(110, 31, 47, 0.05)',
                border: '1px dashed rgba(110, 31, 47, 0.4)',
                color: 'var(--maroon-deep)',
                fontSize: '0.92rem',
                lineHeight: 1.5,
              }}
            >
              <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--maroon)' }}>
                📌 Verification Notice:
              </strong>
              {baraat.confirmationNote}
            </div>
          )}
        </article>
      </div>
    </section>
  );
};

