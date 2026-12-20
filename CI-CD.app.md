# CI/CD: app-specific facts

Rendered from the suite template `apptonomia/doc/templates/CI-CD.app.md` with this app's values (`apptonomia/scripts/suite/ci-cd-app-md.js`). Do not edit this copy by hand: change the values in the renderer, or the template for every app. It holds only what the repository cannot show: dashboard settings and domains.

## Worker

| Item | Value |
|---|---|
| Worker name | `calculia` (`wrangler.toml`) |
| Canonical URL | `https://calculia.apptonomia.uk` |
| Fallback URL | `https://calculia.miralante.workers.dev`, the same Worker on `workers.dev` |
| Custom domain set in | Cloudflare dashboard, Workers & Pages, the Worker, Custom domains |

## Notes

- The canonical URL is also written in `app.config.json`, the page canonical and Open Graph metadata, and `sitemap.xml`. If the two URLs behave differently, check that both point to this Worker.
