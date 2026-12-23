import { useState, useCallback, useEffect, useRef } from 'react';
import EnvelopeCover from './components/EnvelopeCover';
import FallingPetals from './components/FallingPetals';
import BrideGroom from './components/BrideGroom';
import Families from './components/Families';
import Invitation from './components/Invitation';
import CeremonyDetails from './components/CeremonyDetails';
import AlbumCarousel from './components/AlbumCarousel';
import Lightbox from './components/Lightbox';
import WeddingParty from './components/WeddingParty';
import GuestBook from './components/GuestBook';
import GiftSection from './components/GiftSection';
import GiftModal from './components/GiftModal';
import RsvpForm from './components/RsvpForm';
import ThankYou from './components/ThankYou';
import MusicPlayer from './components/MusicPlayer';
import AutoScroll from './components/AutoScroll';
import useScrollReveal from './hooks/useScrollReveal';
import { EVENTS, PHOTOS } from './data/wedding';
import { trackView } from './api/sheets';

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const wrapperRef = useScrollReveal();
  const viewTracked = useRef(false);

  const handleOpen = useCallback(() => {
    setEnvelopeOpen(true);
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    if (!envelopeOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }
  }, [envelopeOpen]);

  useEffect(() => {
    if (envelopeOpen && !viewTracked.current) {
      viewTracked.current = true;
      trackView();
    }
  }, [envelopeOpen]);

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const isBlocked = lightboxOpen || giftOpen || !envelopeOpen;

  return (
    <>
      <h1 className="sr-only">Đặng Minh Hà & Phạm Thị Lê Oanh</h1>

      <FallingPetals />

      {!envelopeOpen && <EnvelopeCover onOpen={handleOpen} />}

      <div className="thiep-wrapper" ref={wrapperRef}>
        <div className={envelopeOpen ? 'animate-enter' : ''}>
          <BrideGroom />
          <Families />
          <Invitation />
          <CeremonyDetails />

          <section className="tt-section">
            <div className="tt-section-header" data-reveal="true">
              <div className="tt-diamond"><span></span></div>
              <p className="tt-eyebrow">Our Album</p>
              <h2 className="tt-section-title">Album Ảnh</h2>
              <div className="tt-rule-wrap">
                <span className="tt-rule" style={{ width: '2rem' }}></span>
                <span className="tt-dot"></span>
                <span className="tt-rule" style={{ width: '2rem' }}></span>
              </div>
            </div>
            <div data-reveal="true">
              <AlbumCarousel onOpenLightbox={openLightbox} />
            </div>
          </section>

          {EVENTS.map((event) => (
            <WeddingParty key={event.id} event={event} />
          ))}

          <GuestBook />
          <GiftSection onOpenModal={() => setGiftOpen(true)} />
          <RsvpForm />
          <ThankYou />
        </div>
      </div>

      <Lightbox
        photos={PHOTOS}
        isOpen={lightboxOpen}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />

      <GiftModal isOpen={giftOpen} onClose={() => setGiftOpen(false)} />

      <MusicPlayer autoStart={envelopeOpen} />
      <AutoScroll active={envelopeOpen} isBlocked={isBlocked} />
    </>
  );
}
