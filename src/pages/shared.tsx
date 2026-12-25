import { ArrowRight, CakeSlice, Gift, Phone, Truck } from 'lucide-react';
import { BUSINESS, SITE } from '../seo/pages';

export type Crumb = { label: string; path?: string };

export type Faq = { q: string; a: string };

export type Props = { onGoHome: (section: string) => void };

export function SeoLayout({ children, crumbs }: { children: React.ReactNode; crumbs: Crumb[] }) {
  return (
    <main className="seo-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href={`${SITE}/`}>Home</a>
          {crumbs.map((c) => <span key={c.label}>{c.label}</span>)}
        </nav>
        {children}
        <section className="seo-cta">
          <div>
            <h2>Ready to order something lovely?</h2>
            <p>Message us on WhatsApp and our bakery team will confirm your order, delivery or pickup in Butwal.</p>
          </div>
          <a className="button primary" href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us <ArrowRight size={16} /></a>
        </section>
      </div>
    </main>
  );
}

export function FeatureGrid({ items }: { items: { icon: React.ReactNode; title: string; text: string }[] }) {
  return (
    <div className="seo-features">
      {items.map((f) => (
        <div className="seo-feature" key={f.title}>
          <span className="seo-feature-icon">{f.icon}</span>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </div>
      ))}
    </div>
  );
}

export function CakeListLink({ onGoHome }: Props) {
  return <a href="#cakes" onClick={(e) => { e.preventDefault(); onGoHome('cakes'); }}>fresh cake list</a>;
}

export function PhoneBlock() {
  return (
    <p className="seo-phone">
      Prefer to call? <a href={`tel:${BUSINESS.phonesAlt[0]}`}>{BUSINESS.phonesAlt[0]}</a>
      {' · '}<a href={`tel:${BUSINESS.phonesAlt[1]}`}>{BUSINESS.phonesAlt[1]}</a>
      {' · '}<a href={`tel:${BUSINESS.phonesAlt[2]}`}>{BUSINESS.phonesAlt[2]}</a>
    </p>
  );
}

export function FaqBlock({ items }: { items: Faq[] }) {
  return (
    <>
      <h2>Frequently asked questions</h2>
      <div className="seo-faq">
        {items.map((f) => (
          <div key={f.q} className="seo-faq-item">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': `${SITE}/#bakery`,
    name: BUSINESS.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    telephone: BUSINESS.phone,
    url: `${SITE}/`,
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: BUSINESS.hoursSchema.opens,
      closes: BUSINESS.hoursSchema.closes,
    }],
    areaServed: [
      { '@type': 'City', name: 'Butwal' },
      { '@type': 'AdministrativeArea', name: 'Rupandehi' },
      { '@type': 'AdministrativeArea', name: 'Lumbini Province' },
    ],
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const items: Record<string, unknown>[] = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }];
  crumbs.forEach((c, i) => {
    const entry: Record<string, unknown> = { '@type': 'ListItem', position: i + 2, name: c.label };
    if (c.path) entry.item = `${SITE}${c.path}`;
    items.push(entry);
  });
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
