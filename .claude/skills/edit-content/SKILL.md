---
name: edit-content
description: Change the words on the widget-3d site — capabilities, AI services, case studies, method stages, Edulink, stack, principles, hero, contact links. Use for any copy, project or placeholder change.
---

# Edit site content

All copy is typed data in `src/content/`. Never put copy in scene or UI components.

| What | File |
|---|---|
| Station captions, nav labels, hero headline | `environments.ts` |
| Home page (`/`): hero, nav, about, section headings, footer | `home.ts` |
| Legal notice and privacy policy (`/legal`, `/privacy`) | `legal.ts` — the privacy policy must match what the code does with data |
| Contact form labels and messages | `contact.ts` (field errors: `src/lib/contact-schema.ts`) |
| Tagline, site name, meta description | `site.ts` |
| Capabilities (02) | `expertise.ts` |
| AI data nodes (03) | `ai.ts` |
| Case studies (04) | `work.ts` |
| Method stages (05) | `method.ts` |
| Edulink (06) | `product.ts` |
| Tech clusters (07) | `stack.ts` |
| Principles (08) | `principles.ts` |
| W-01 guide lines (greeting, station lines, tips, tour, form messages) | `guide.ts` (keep `envLines`/`zoneNames` at 10 entries) |
| Contact email / LinkedIn | env vars `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL` |

Rules:
- Station items (`expertise.ts` … `principles.ts`) show in BOTH the 3D universe and the home page sections.
- The NUMBER of items in an environment is tied to its 3D layout (positions arrays in the matching
  `src/scene/environments/*.tsx`). Changing a count means adding/removing positions there too.
- Never invent clients, results, testimonials or metrics. Unknown facts stay as `[BRACKETED PLACEHOLDERS]`.
- Case studies keep `sample: true` until the user supplies real ones; then remove `sample` and the
  "Illustrative structure only" body, and update the unit test that expects samples.
- Field labels (`k`) are UPPERCASE; titles are sentence case except the hero.
- Long titles: the panel title is 28px in a 420px panel; keep titles under ~45 characters.
- After editing: `npm run check`.
