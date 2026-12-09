# Kate Gorsuch, FNP-C

Bilingual personal site built with Astro. English is at `/` and Spanish at `/es/`.

## Local development

Use Node 24, then run `npm ci` and `npm run dev`. Run `npm run build` to generate the static site in `dist/`, or `npm run preview` to serve that build.

## Content

Profile copy, employers and source links are in `src/data/`. The HTML, structured data and agent reading list use these shared records. The album includes photos supplied by Kate. Media references and biographical material include [VoyageHouston](https://voyagehouston.com/interview/exploring-life-business-with-kathryn-gorsuch-of-sana-mujer-pllc/), [Sana Mujer](https://www.sanamujer.com/) and [Kate’s profile](https://www.sanamujer.com/kate).

## Hosting

Vercel uses the Astro preset at the repository root. The default canonical origin is the personal domain from the previous website. Set `SITE_URL` at build time if the public domain changes. The sitemap and crawler files are generated with the same origin.
