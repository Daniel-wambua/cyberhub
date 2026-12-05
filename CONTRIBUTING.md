# Contributing to CyberHub

Thanks for helping keep the catalogue useful. GitHub is the primary repository; GitLab is a mirror.

## Add or fix a resource

1. Edit **`src/data/resources.json`** — it is the single source of truth.
2. Run `npm run check-links` (schema + every URL).
3. Run `npm run build`.
4. Open a pull request.

Do not add a second resource file, YAML list or sync script. The site imports `resources.json` directly.

## Resource schema

```json
{
  "id": 1,
  "slug": "owasp-top-ten",
  "title": "OWASP Top 10",
  "url": "https://owasp.org/www-project-top-ten/",
  "description": "The standard awareness document for web application security risks.",
  "category": "Web Security",
  "favicon": "https://www.google.com/s2/favicons?domain=owasp.org&sz=64",
  "tags": ["Web Security"],
  "lastUpdated": "2026-12-05T00:00:00.000Z",
  "verified": true,
  "likes": 0
}
```

Rules:

- `id` and `slug` must be unique. The slug is stable; avoid changing it after publishing.
- `url` must be the canonical `https://` URL, reachable in a browser.
- `category` must match an existing category in the file. Prefer an existing bucket over inventing one.
- `description` should be one or two factual sentences.
- Do not submit pirated content, credential dumps, doxxing tools, carding sites or other illegal material.

## Categories

Use the category that describes the resource's job, not the format. Examples:

| Resource | Category |
| --- | --- |
| Burp Suite | Pentesting |
| Sigma rules | Blue Team |
| Proxmox VE | Homelab |
| pwn.college | Learning / Exploit Development |
| Bellingcat toolkit | OSINT |
| OWASP Top 10 | Web Security |

If a resource fits two categories, pick the primary one. Collections and learning paths (see `src/data/collections.json`) can group resources across categories.

## Pull request checklist

- [ ] `npm run check-links` passes (bot-protected 403/429 links are allowed).
- [ ] `npm run build` passes.
- [ ] No duplicate URL, `id` or `slug`.
- [ ] Category is correct and existing.
- [ ] Description is factual, not marketing copy.
- [ ] No secrets, credentials or personal data in the diff.

## Link health

`npm run check-links` writes `src/data/link-health.json`. The stats page and resource pages read it. Link checks run weekly on GitHub Actions; schema + build run on every pull request.

## Repository mirror

- Primary: `github.com/Daniel-wambua/cyberhub`
- Mirror: `gitlab.com/richie-havoc/cyberhub`

Pushes to `main` on GitHub are mirrored to GitLab by `.github/workflows/mirror-to-gitlab.yml`. See `MIRROR_SETUP.md` for the token setup.
