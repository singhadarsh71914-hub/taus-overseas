# Taus Overseas — B2B Export Web Platform

A responsive, static-export B2B marketing and product catalogue website built for **Taus Overseas**, an Indian export house specializing in dehydrated garlic and onion products.

## Tech Stack
- **Framework:** Next.js 16 (App Router, Static Export)
- **Language:** TypeScript
- **UI & Styling:** React 19, Tailwind CSS v4
- **Typography:** Inter, Fraunces, IBM Plex Mono (ext/font/google\)

## Key Features
- **Product Specification Pages:** Dedicated routes for dehydrated garlic (\/products/garlic\) and onion (\/products/onion\).
- **Interactive Components:** Custom animated timeline (\AnimatedTimeline\), trust strip, navigation bar, and floating contact widget.
- **Downloadable Catalogue:** Static PDF product catalogue hosted at \public/catalogue.pdf\.
- **Static Export Ready:** Configured for fast static hosting (Vercel / Netlify / GitHub Pages).

## Local Development

\\ash
npm install
npm run dev
\
Build static output:

\\ash
npm run build
\