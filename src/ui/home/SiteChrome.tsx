import Link from 'next/link';
import { HOME, LEGAL_LINKS, SITE } from '@/content';

/** Header and footer of the classic pages. Off the home page, section links point back to `/#section`. */
const at = (home: boolean, hash: string) => (home ? hash : `/${hash}`);

function Logo({ home }: { home: boolean }) {
  return (
    <a href={home ? '#top' : '/'} className="h-logo mono" aria-label={home ? `${SITE.name}, back to top` : `${SITE.name}, home`}>
      <span className="u-strong">WIDGET</span> <span className="u-clay">/</span> <span className="u-muted">CONSULTING</span>
    </a>
  );
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="h-header">
      <div className="h-wrap h-header-in mono">
        <Logo home={home} />
        <nav aria-label="Sections" className="h-nav">
          {HOME.nav.map((n) => (
            <a key={n.href} href={at(home, n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="h-header-actions">
          <Link href="/explore" className="h-btn h-btn-ghost h-hide-xs">
            {HOME.explore}
          </Link>
          <a href={at(home, `#${HOME.sections.contact.id}`)} className="h-btn">
            {HOME.navContact}
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="h-footer">
      <div className="h-wrap h-footer-in mono">
        <Logo home={home} />
        <p className="u-muted">{SITE.tagline}</p>
        <nav aria-label="Site" className="h-footer-nav">
          <Link href="/explore">{HOME.explore}</Link>
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="u-muted">{HOME.footer.rights}</p>
      </div>
    </footer>
  );
}
