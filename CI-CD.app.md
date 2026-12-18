# CI/CD: app-specific facts

Owned by this repository. Not replicated from apptonomia and not checked against the suite canon (`CI-CD.md` is). Holds only what the repository cannot show: dashboard settings and domains.

## Live URLs

- Canonical: `https://calculia.apptonomia.uk`. It is set in `app.config.json`, in the page canonical and Open Graph metadata, and in `sitemap.xml`.
- Fallback: `https://calculia.miralante.workers.dev`, the same Worker on `workers.dev`.
- If one URL behaves differently from the other, check that both point to this Worker.
