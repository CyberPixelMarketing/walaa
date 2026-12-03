# Walaa Ibrahim — personal site (ولاء إبراهيم)

One-page bilingual site (Arabic at `/`, English at `/en/`) for Walaa Ibrahim, AI-Powered Marketing Consultant and founder of Nidus Marketing.

- `src/` — `styles.css` and `main.js`
- `build.py` — all page content (AR + EN), SEO meta, JSON-LD, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`
- `site/` — generated static output. Vercel serves this folder (Root Directory = `site`).

Rebuild after editing content: `BASE=https://your-domain python3 build.py`
