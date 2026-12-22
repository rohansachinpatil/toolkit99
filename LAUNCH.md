# Launching toolkit99 on your domain

The preview is private. The site contains 99+ canonical tools, a separate PDF size checker, five category pages, the homepage, a PDF guide, About and Privacy. Ad serving is off. The current build does not send requests to an ad network.

## Vercel

1. Import the GitHub repository from [Vercel New Project](https://vercel.com/new). Keep the root directory and use Node 22.12+ or 24. Enable system environment variables. The build uses [VERCEL_PROJECT_PRODUCTION_URL](https://vercel.com/docs/environment-variables/system-environment-variables) until you set SITE_ORIGIN to your final HTTPS domain. Redeploy after changing the domain. Leave the trailing directory paths intact and avoid an SPA fallback.
2. For Send a file, connect a dedicated [Upstash Redis REST](https://upstash.com/docs/redis/features/restapi) database. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN as server variables or use KV_REST_API_URL and KV_REST_API_TOKEN. Keep preview and production databases separate. Never prefix secrets with VITE_. Without storage the transfer API returns 503. All browser tools work independently.
3. Test a send and receive from two devices. Files are split into 2 MiB pieces to fit [function payload limits](https://vercel.com/docs/functions/limitations). Uploads have five minutes to finish. Codes expire after ten minutes or one claim. Downloads have 90 seconds to fetch pieces after a claim. Retrieved pieces are deleted and abandoned pieces expire within 910 seconds of upload. Files are not end-to-end encrypted.
4. Before public use, set firewall limits and spending alerts. The API also limits starts to five and code checks to ten per IP per minute. Verify storage capacity and bandwidth pricing before promoting transfers.

## Before opening access

1. Choose one HTTPS origin on the domain you control. Connect DNS and confirm its certificate. Use the same spelling, including the www preference, for the production host and canonical URLs. Redirect other public origins to it while keeping the path.
2. Review the transfer service before opening it to strangers. Configure abuse prevention, per-visitor limits on uploads and code guesses, and scheduled deletion of expired files. The current preview only removes expired files on later transfer requests. A six-digit code is intended for short, non-sensitive transfers.
3. Set SITE_ORIGIN in the build environment. On Vercel the production host is used by default. Set SEARCH_CONSOLE_VERIFICATION only for the HTML meta verification method. A Search Console domain property uses DNS verification instead.
4. Run npm ci, npm run build and node verify-seo.mjs from the same environment. For Worker hosting, deploy dist/client as static files at the root and dist/server/index.js with a private BUCKET binding. Keep requests for /api/ on the Worker. Use directory indexes and a real HTTP 404 for missing pages. Avoid a catch-all that returns the homepage for every URL.
5. Open access after checking the launch settings. Verify in a signed-out browser that the homepage, /compress-pdf-to-200kb/, /sitemap.xml and /robots.txt return the right content without login. Check the canonical on each domain and any host-level X-Robots-Tag headers.

## Search and discovery

Verify the production property in [Google Search Console](https://search.google.com/search-console/), submit /sitemap.xml and inspect the live homepage, compressor and category pages. Check for host restrictions before requesting indexing. The sitemap helps discovery. Inclusion, titles, descriptions and rankings remain Google's decisions.

Start with the application-form workflow. Link to the size checker from genuine application instructions or student resources where it is useful. Show the before and after byte counts in a short demonstration. Link to the specific tool in the caption. Avoid creating a new page for every spelling or file size. For other sizes the adjustable compressor accepts /compress-pdf/?kb=500 and canonicalises to /compress-pdf/.

Review impressions, clicks, click-through rate and position by query and landing page once Search Console has data. Prioritise useful pages that get impressions but few clicks. Check whether the size target, output format and privacy wording match the actual task. Compare comparable periods after a change. No analytics tracker is installed.

## Advertising

Use [AdSense site verification](https://support.google.com/adsense/answer/12169212?hl=en) with your production domain. The optional build variable ADSENSE_PUBLISHER_ID accepts your actual ca-pub- value followed by 16 digits. It generates the verification meta tag and root ads.txt for a direct Google publisher. Check the line against the account's instructions and preserve other authorised sellers if the domain already has them. Build variables are read when building, not from a running Worker.

After ownership verification and site approval, update the privacy notice and configure [consent management](https://support.google.com/adsense/answer/7670013?hl=en) for your audience before enabling advertising. The article /how-to-reduce-pdf-size/ has an empty, hidden #guide-ad location between editorial sections. It is designed for a manual responsive unit, with space and an Advertisements label when enabled. Add the approved account's code only after consent requirements are addressed. Keep automatic placements away from private transfers, search, file selectors, processing and downloads. Review [placement guidance](https://support.google.com/adsense/answer/1346295?hl=en) on mobile and desktop.

Measure revenue per thousand page views alongside tool completion and load times. A higher ad count can reduce successful downloads and return visits. No traffic, approval or earnings are assumed.

## Reproducible checks

Run node verify-seo.mjs after each production build. Run node check.mjs with the local preview on port 4179 for tool interactions. Run node search-previews.mjs to create an offline listing viewer in the current directory. Its sample results are illustrative. They do not report Google rankings.

