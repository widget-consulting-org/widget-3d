import type { LegalPage } from '@/content';
import { SiteFooter, SiteHeader } from './SiteChrome';

/** A plain text page (legal notice, privacy policy) with the site header and footer. */
export function LegalView({ page }: { page: LegalPage }) {
  return (
    <>
      <SiteHeader />
      <main className="h-legal">
        <div className="h-wrap">
          <p className="mono u-kicker">{page.kicker}</p>
          <h1 className="h-title">{page.title}</h1>
          <p className="mono h-legal-date">UPDATED {page.updated.toUpperCase()}</p>
          <p className="h-lead">{page.intro}</p>
          {page.blocks.map((b) => (
            <section key={b.h} className="h-legal-block" aria-labelledby={slug(b.h)}>
              <h2 id={slug(b.h)} className="h-legal-h">
                {b.h}
              </h2>
              {b.p?.map((t) => (
                <p key={t} className="h-card-body">
                  {t}
                </p>
              ))}
              {b.rows && (
                <dl className="u-fields">
                  {b.rows.map((r) => (
                    <div key={r.k}>
                      <dt className="mono">{r.k}</dt>
                      <dd>{r.v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
