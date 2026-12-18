import Link from 'next/link';
import { HOME, itemsOf, SITE, type ContentItem, type HomeSection } from '@/content';
import { ContactForm } from '../ContactForm';
import { Arrow } from '../icons';
import { HeroScene } from './HeroScene';

const S = HOME.sections;

/** Classic home page: 3D hero, then plain sections rendered on the server from src/content. */
export function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <About />
        <Section s={S.services}>
          <Cards items={itemsOf(1)} />
        </Section>
        <Section s={S.ai}>
          <Cards items={itemsOf(2)} narrow />
        </Section>
        <Section s={S.work}>
          <Cases items={itemsOf(3)} />
        </Section>
        <Section s={S.product}>
          <Product items={itemsOf(5)} />
        </Section>
        <Section s={S.method}>
          <Steps items={itemsOf(4)} />
        </Section>
        <Section s={S.stack}>
          <Cards items={itemsOf(6)} />
        </Section>
        <Section s={S.principles}>
          <Cards items={itemsOf(7)} />
        </Section>
        <Section s={S.contact} split>
          <div className="h-contact">
            <ContactForm />
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

function Logo() {
  return (
    <a href="#top" className="h-logo mono" aria-label={`${SITE.name}, back to top`}>
      <span className="u-strong">WIDGET</span> <span className="u-clay">/</span> <span className="u-muted">CONSULTING</span>
    </a>
  );
}

function SiteHeader() {
  return (
    <header className="h-header">
      <div className="h-wrap h-header-in mono">
        <Logo />
        <nav aria-label="Sections" className="h-nav">
          {HOME.nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="h-header-actions">
          <Link href="/explore" className="h-btn h-btn-ghost h-hide-xs">
            {HOME.explore}
          </Link>
          <a href={`#${S.contact.id}`} className="h-btn">
            {HOME.navContact}
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const h = HOME.hero;
  return (
    <section className="h-hero" aria-label="Introduction">
      <HeroScene />
      <div className="u-vignette" aria-hidden="true" />
      <div className="h-hero-scrim" aria-hidden="true" />
      <div className="h-hero-fade" aria-hidden="true" />
      <div className="h-hero-in">
        <div className="h-wrap">
          <p className="mono u-eyebrow">{h.eyebrow}</p>
          <h1 className="u-h1">{h.title}</h1>
          <p className="u-lede">{h.lede}</p>
          <div className="h-actions">
            <a href={`#${S.contact.id}`} className="u-cta mono">
              <span>{h.primary}</span>
              <Arrow />
            </a>
            <Link href="/explore" className="h-btn h-btn-ghost h-btn-lg">
              {h.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ s, split, children }: { s: HomeSection; split?: boolean; children: React.ReactNode }) {
  return (
    <section id={s.id} className="h-section" data-accent={s.accent} aria-labelledby={`${s.id}-title`}>
      <div className={split ? 'h-wrap h-split' : 'h-wrap'}>
        <div className="h-head">
          <p className="mono u-kicker h-kicker">{s.kicker}</p>
          <h2 id={`${s.id}-title`} className="h-title">
            {s.title}
          </h2>
          {s.intro && <p className="h-intro">{s.intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function About() {
  return (
    <Section s={S.about}>
      <div className="h-split">
        <div>
          {HOME.about.paragraphs.map((p) => (
            <p key={p} className="h-lead">
              {p}
            </p>
          ))}
        </div>
        <Fields fields={HOME.about.facts} />
      </div>
    </Section>
  );
}

function Fields({ fields }: { fields: ContentItem['fields'] }) {
  return (
    <dl className="u-fields">
      {fields.map((f) => (
        <div key={f.k}>
          <dt className="mono">{f.k}</dt>
          <dd>{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Cards({ items, narrow }: { items: ContentItem[]; narrow?: boolean }) {
  return (
    <ul className={narrow ? 'h-grid h-grid-narrow' : 'h-grid'}>
      {items.map((it) => (
        <li key={it.id} className="h-card">
          <p className="mono h-card-k">{it.kicker}</p>
          <h3 className="h-card-title">{it.title}</h3>
          <p className="h-card-body">{it.body}</p>
          <Fields fields={it.fields} />
        </li>
      ))}
    </ul>
  );
}

function Cases({ items }: { items: ContentItem[] }) {
  return (
    <div className="h-cases">
      {items.map((it) => (
        <article key={it.id} className="h-case">
          <div>
            <p className="mono h-card-k">{HOME.projectKicker(it.num)}</p>
            <h3 className="h-case-title">{it.title}</h3>
            <p className="h-card-body">{it.body}</p>
          </div>
          <Fields fields={it.fields} />
        </article>
      ))}
    </div>
  );
}

function Product({ items }: { items: ContentItem[] }) {
  const [main, ...rest] = items;
  return (
    <div className="h-split">
      <div>
        <p className="mono h-card-k">{main.kicker}</p>
        <h3 className="h-case-title">{main.title}</h3>
        <p className="h-lead">{main.body}</p>
        <Fields fields={main.fields} />
      </div>
      <ul className="h-grid h-grid-1">
        {rest.map((it) => (
          <li key={it.id} className="h-card">
            <h4 className="h-card-title">{it.title}</h4>
            <p className="h-card-body">{it.body}</p>
            <Fields fields={it.fields} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Steps({ items }: { items: ContentItem[] }) {
  return (
    <ol className="h-steps">
      {items.map((it) => (
        <li key={it.id} className="h-step">
          <p className="mono h-step-n">{it.num}</p>
          <h3 className="h-card-title">{it.title}</h3>
          <p className="h-card-body">{it.body}</p>
          <Fields fields={it.fields} />
        </li>
      ))}
    </ol>
  );
}

function SiteFooter() {
  return (
    <footer className="h-footer">
      <div className="h-wrap h-footer-in mono">
        <Logo />
        <p className="u-muted">{SITE.tagline}</p>
        <Link href="/explore">{HOME.explore}</Link>
        <p className="u-muted">{HOME.footer.rights}</p>
      </div>
    </footer>
  );
}
