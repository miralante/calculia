# CI/CD: app-specific facts

Owned by this repository. Not replicated from apptonomia and not checked against the suite canon (`CI-CD.md` is). Holds only what the repository cannot show: dashboard settings and domains.

Every repository uses this shape: the same headings, in the same order. Replace each `<...>`. Write "None." under Notes when there is nothing to add.

## Worker

| Item | Value |
|---|---|
| Worker name | `calculia` (`wrangler.toml`) |
| Canonical URL | `https://calculia.apptonomia.uk` |
| Fallback URL | `https://calculia.miralante.workers.dev`, the same Worker on `workers.dev` |
| Custom domain set in | Cloudflare dashboard, Workers & Pages, the Worker, Custom domains |

## Notes

- The canonical URL is also written in `app.config.json`, the page canonical and Open Graph metadata, and `sitemap.xml`. If the two URLs behave differently, check that both point to this Worker.
