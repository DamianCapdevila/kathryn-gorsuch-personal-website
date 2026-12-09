import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const urls = ['/', '/es/'].map(path => new URL(path, site).href);
  const links = ['en', 'es', 'x-default'].map((lang, i) =>
    `<xhtml:link rel="alternate" hreflang="${lang}" href="${urls[i] ?? urls[0]}" />`
  ).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(url => `<url><loc>${url}</loc>${links}</url>`).join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
