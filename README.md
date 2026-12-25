# Goa Darshan Bus Tours — Gemini Tours edition

Next.js App Router project for GitHub and Vercel. 12 main pages plus four preserved older sightseeing/activity URLs. Direct Call and WhatsApp: +91 7261960822. Office: Patto, Panjim, Tiswadi, North Goa 403001.

## Upload and deploy
1. Unzip this folder. Upload its CONTENTS into the GitHub repository root so package.json and app/ are at the root. Keep your existing repository backup first. Replace matching source files when updating the earlier Goa Darshan project; do not delete the repository or its history. Do not upload node_modules or .next.
2. Import the repository into Vercel. Framework: Next.js. Build: npm run build. Output: default. Root directory: the folder containing package.json.
3. Set SITE_URL to the permanent public HTTPS domain, with no path. The default is https://goadarshanbustours.vercel.app; change it if deploying another domain. Choose ONE primary domain and redirect alternatives to it in Vercel.
4. Set GOOGLE_SITE_VERIFICATION to the content value from Google Search Console, without the surrounding meta tag. The old site's token has not been copied to a new property automatically.
5. Deploy. Open /sitemap.xml and /robots.txt on the live domain. Add that same domain to Search Console and submit sitemap.xml. Use URL inspection for priority pages. Crawling, indexing and traffic are not guaranteed or instantaneous.

## Local use
npm ci
npm run dev
Production validation: npm run build

## Where to edit
- app/layout.tsx: site header/footer, shared metadata and Google verification.
- app/site.ts: origin configuration.
- app/data.ts: route titles, images and card facts.
- app/tour-content.ts: unique page content, questions and related links.
- app/page.tsx: homepage.
- app/[slug]/page.tsx: detail-page layout.
- app/globals.css: design.
- components/BookingEmbed.tsx: booking iframe; validates the sender origin AND iframe window for resizing.

## What works
Call links open the phone dialler. WhatsApp opens a chat; visitors send their own message. The embedded Goa Unique Travels form handles booking externally. No local lead database, email sender or payment processor is supplied. Keep the external booking operator's terms and privacy information available to customers.

## Business checks before launch
Confirm current starting fares, route stops, pickup choices, vehicle features, permitted forest operations and all inclusion lists. Shared Dudhsagar packages differ from transport-only private vehicle hire. Do not promise every optional attraction. Review cancellation terms in each live product; none have been invented here. Confirm the exact office map pin and hours before adding them.

## Images and content
Destination pictures are AI-generated illustrations from the earlier approved Gemini project. Real fleet photographs were supplied in the earlier project and display Unique Tours & Travels branding. Do not present these as Gemini-owned vehicles or guarantee the pictured bus. No invented reviews or booking volumes are included. North/South route planning draws on the supplied business information; destination background can be checked against https://goa-tourism.com/fort/fort-aguada/ and https://goa-tourism.com/water-bodies/dudhsagar-falls/ .

## Existing route preservation
The older /goa-sightseeing-tours, /dinner-cruise-goa, /scuba-diving-goa and /watersports-goa remain accessible and in the sitemap. Their current live packages and prices should be checked before launch. The main navigation concentrates on bus sightseeing.
