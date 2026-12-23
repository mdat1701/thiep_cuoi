import { GROOM, BRIDE } from '../data/wedding';
import SectionHeader from './SectionHeader';

function PersonCard({ person, label, delay }) {
  return (
    <div data-reveal="true" style={{ textAlign: 'center', '--reveal-delay': delay }}>
      <div className="tt-photo-frame" style={{ maxWidth: 230, margin: '0 auto' }}>
        <div className="tt-photo-inner" style={{ aspectRatio: '4/5' }}>
          <img
            alt={label}
            loading="lazy"
            src={person.photo}
            style={{ position: 'absolute', width: '100%', height: '100%', inset: 0, objectFit: 'cover' }}
          />
        </div>
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <p className="tt-display bride-groom-name" style={{ fontSize: '1.4rem', color: 'var(--tt-ink)' }}>
          {person.name}
        </p>
      </div>
    </div>
  );
}

export default function BrideGroom() {
  return (
    <section className="tt-section">
      <SectionHeader eyebrow="The Bride & Groom" title="Cô Dâu & Chú Rể" />
      <p
        data-reveal="fade"
        className="bride-groom-tagline"
        style={{
          fontFamily: 'var(--font-display)',
          textAlign: 'center',
          maxWidth: 360,
          margin: '-1rem auto 2.5rem',
          fontSize: '1rem',
          lineHeight: 1.6,
          color: 'var(--tt-ink-soft)',
          fontStyle: 'italic',
        }}
      >
        Hai con người, một câu chuyện — và một lá thư tình gửi cho cả cuộc đời.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', maxWidth: 560, margin: '0 auto' }}>
        <PersonCard person={GROOM} label={`Chú rể ${GROOM.name}`} delay="160ms" />
        <PersonCard person={BRIDE} label={`Cô dâu ${BRIDE.name}`} delay="280ms" />
      </div>
    </section>
  );
}
