import { ALL_ITEMS, ENVIRONMENTS, SITE } from '@/content';

/**
 * Full text version of the site, rendered on the server.
 * Visually hidden but available to search engines and screen-reader users.
 */
export function TextContent() {
  return (
    <div className="sr-only">
      <h2>{SITE.name} — text version</h2>
      {ENVIRONMENTS.slice(1, 8).map((env) => (
        <section key={env.id} aria-label={env.nav}>
          <h3>{env.title}</h3>
          {ALL_ITEMS.filter((it) => it.env === env.id).map((it) => (
            <article key={it.id}>
              <h4>{it.title}</h4>
              <p>{it.body}</p>
              <ul>
                {it.fields.map((f) => (
                  <li key={f.k}>
                    {f.k}: {f.v}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
