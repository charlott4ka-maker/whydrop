# Ago public site

This is an independent static site for Ago. It is intentionally outside `public/`, which belongs to the separate Whydrop service.

## Before publishing

1. Choose and connect an Ago-owned domain/hosting project. No Ago domain is configured in this repository yet.
2. Replace relative `hreflang` links with absolute URLs for that domain and add canonical/`og:url` metadata.
3. Generate and publish `sitemap.xml` with the final domain, then add its URL to `robots.txt`.
4. Verify the App Store link, privacy policy, support contact, and any product claims against the shipped app.
5. Submit the homepage and articles to Google Search Console and Bing Webmaster Tools after deployment.

The site provides useful, crawlable HTML pages and allows ordinary crawlers and OpenAI's search crawler in `robots.txt`. Crawl access cannot guarantee indexing or placement in search results. Keep the articles maintained and based on Ago's real features and user questions.

To preview locally, serve this folder over HTTP (for example, `python -m http.server 8000`) and open `http://localhost:8000`.
