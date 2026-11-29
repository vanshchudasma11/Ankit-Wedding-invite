import React from 'react';
import { weddingData } from '../config/weddingData';

export const InvitationCard: React.FC = () => {
  return (
    <section className="section" id="invitation">
      <div className="card invite__card reveal-item is-visible">
        {/* Sacred Ganesha Symbol */}
        <div className="invite__onkar" aria-hidden="true" style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', letterSpacing: '2px', color: 'var(--gold-deep)' }}>
          {weddingData.shloka.symbol}
        </div>

        {/* Traditional Hindi Ganesha Blessing */}
        <p className="invite__shabad" lang="hi" style={{ fontSize: 'clamp(1.05rem, 3.2vw, 1.35rem)', lineHeight: 1.8, marginBottom: '0.6rem' }}>
          {weddingData.shloka.hindiLines.map((line, idx) => (
            <React.Fragment key={idx}>
              {line}
              {idx < weddingData.shloka.hindiLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        {/* English Blessing Translation */}
        <div
          className="invite__blessing-en"
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
            color: 'var(--maroon)',
            opacity: 0.9,
            marginBottom: '2rem',
            lineHeight: 1.6,
          }}
        >
          {weddingData.shloka.englishLines.map((line, idx) => (
            <React.Fragment key={idx}>
              <span>{line}</span>
              {idx < weddingData.shloka.englishLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>

        <h2 className="invite__heading">We Cordially Invite You</h2>

        <p className="invite__lead">
          Together with our beloved families,<br />
          we request the honour of your gracious presence<br />
          to celebrate the royal wedding of
        </p>

        <div className="invite__couple-frame">
          <img
            src={weddingData.couplePhoto}
            alt={`${weddingData.groomName} and ${weddingData.brideName}`}
            loading="lazy"
          />
        </div>

        {/* Always ANKIT first */}
        <div>
          <h1 className="invite__name">{weddingData.groomName}</h1>
          <div className="invite__with">&amp;</div>
          <h1 className="invite__name">{weddingData.brideName}</h1>
        </div>
      </div>
    </section>
  );
};

