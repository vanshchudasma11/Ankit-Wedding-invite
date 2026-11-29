import React, { useState, useEffect } from 'react';
import { Preloader } from './components/Preloader';
import { OpeningGateHero } from './components/OpeningGateHero';
import { MusicControl } from './components/MusicControl';
import { InvitationCard } from './components/InvitationCard';
import { ScratchCard } from './components/ScratchCard';
import { Countdown } from './components/Countdown';
import { EventSection } from './components/EventSection';
import { CelebrationSection } from './components/CelebrationSection';
import { VenueSection } from './components/VenueSection';
import { PostcardThankYou } from './components/PostcardThankYou';

export const App: React.FC = () => {
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  // Lock scroll while preloader and unopened cover is shown
  useEffect(() => {
    document.documentElement.classList.add('is-locked');
    document.body.classList.add('is-locked');
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  // Intersection observer for delicate scroll reveals
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const elements = document.querySelectorAll('.reveal-item');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [hasOpened]);

  return (
    <div className="app-container">
      {/* 1. Preloader */}
      <Preloader isDone={isPreloaderDone} />

      {/* 2. Opening Hero with Royal Palace Gate Entrance */}
      <OpeningGateHero
        onOpen={() => setHasOpened(true)}
        onReady={() => setIsPreloaderDone(true)}
      />

      {/* 3. Floating Music Control */}
      <MusicControl shouldPlay={hasOpened} visible={hasOpened} />

      {/* 4. Traditional Wedding Invitation & Ganesha Blessings */}
      <InvitationCard />

      {/* 5. Scratch Date Reveal */}
      <ScratchCard />

      {/* 6. Live Wedding Countdown */}
      <Countdown />

      {/* 7. Auspicious Programmes / Wedding Ceremonies */}
      <EventSection />

      {/* 8. Wedding Celebration & Baraat Information */}
      <CelebrationSection />

      {/* 9. Celebration Venue & Google Maps */}
      <VenueSection />

      {/* 10. Thank You Postcard & Royal Footer */}
      <PostcardThankYou />
    </div>
  );
};

export default App;

