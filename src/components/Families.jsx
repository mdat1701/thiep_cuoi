import { GROOM, BRIDE } from '../data/wedding';
import SectionHeader from './SectionHeader';

function FamilyCol({ side, father, mother, address }) {
  return (
    <div className="fam-col" style={{ padding: '0 0.5rem' }}>
      <p className="tt-eyebrow" style={{ fontSize: '0.64rem', letterSpacing: '0.26em', color: 'var(--tt-olive)' }}>
        {side}
      </p>
      <p className="tt-fam-name" style={{ marginTop: '1.5rem' }}>
        Ông<br />{father}
      </p>
      <p className="tt-fam-name" style={{ marginTop: '0.25rem' }}>
        Bà<br />{mother}
      </p>
      <p
        className="fam-address"
        style={{
          marginTop: '1.25rem',
          fontFamily: 'var(--font-display)',
          fontSize: '0.76rem',
          fontWeight: 600,
          lineHeight: 1.5,
          color: 'var(--tt-ink)',
        }}
      >
        {address}
      </p>
    </div>
  );
}

export default function Families() {
  return (
    <section className="tt-section">
      <SectionHeader eyebrow="Our Families" title="Hai Bên Gia Đình" />
      <div data-reveal="true" className="fam-grid" style={{ maxWidth: 580, margin: '0.75rem auto 0' }}>
        <FamilyCol side="Nhà Trai" father={GROOM.father} mother={GROOM.mother} address={GROOM.address} />
        <FamilyCol side="Nhà Gái" father={BRIDE.father} mother={BRIDE.mother} address={BRIDE.address} />
      </div>
    </section>
  );
}
