# SEO.md — Discovery & Launch Checklist

- **Canonical Domain**: `https://yaswanthkumar.xyz`
- **Structured Data**: Schema.org JSON-LD (`Person` with `@id: https://yaswanthkumar.xyz/#person`, `WebSite`, `ProfilePage` / `AboutPage`, `SoftwareApplication` on project routes, `BreadcrumbList`).
- **Artifacts Generated**: `sitemap.xml`, `robots.txt`, `og-image.png` (1200×630), `apple-touch-icon.png` (180×180), `favicon.svg`, `favicon.ico`, `site.webmanifest`, `404.html`, and prerendered HTML per route.
- **Launch Checklist (Post-Deployment)**:
  1. Deploy production build over HTTPS and verify canonical URLs.
  2. Verify domain ownership in Google Search Console via DNS (`https://search.google.com/search-console`).
  3. Submit `https://yaswanthkumar.xyz/sitemap.xml` and request indexing for `/` and key project routes.
  4. Verify ownership in Bing Webmaster Tools (`https://www.bing.com/webmasters`) and submit `sitemap.xml`.
  5. Configure IndexNow (`https://www.indexnow.org`) if desired.
  6. Validate live URLs with Schema Markup Validator & Google Rich Results Test.
  7. Update GitHub & LinkedIn profile website links to `https://yaswanthkumar.xyz`.
  8. Monitor search queries and name variations naturally without keyword stuffing.
