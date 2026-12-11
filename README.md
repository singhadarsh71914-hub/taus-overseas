# Taus Overseas - Marketing Website

A premium, production-ready B2B marketing website for Taus Overseas, an India-based export house selling dehydrated garlic and onion.

## Tech Stack
- Next.js 14/15 (App Router)
- TypeScript
- Tailwind CSS
- Static Site Generation (SSG)

## Local Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the site.

## Next Steps Before Launch

- **Catalogue PDF**: Replace the placeholder `public/catalogue.pdf` with the actual product catalogue PDF provided by the client.
- **Floating Contact Form**: Insert the client's custom `FloatingContact.jsx` code into `src/components/FloatingContact.jsx`.
- **Contact Details**: Update the placeholder email (`sales@tausoverseas.com`) and phone numbers in `src/app/contact/page.tsx` with the real ones.

## Deployment to Vercel

This site is optimized for static export (`output: "export"` is configured in `next.config.ts`).

1. Push this repository to a Git provider (GitHub, GitLab, or Bitbucket).
2. Go to [Vercel.com](https://vercel.com/) and log in.
3. Click **Add New** > **Project**.
4. Import the Git repository containing this code.
5. Vercel will automatically detect that it's a Next.js project.
6. The Build Command (`next build`) and Output Directory (`out` due to static export) will be automatically configured correctly.
7. Click **Deploy**.

Once deployed, the site will be live and incredibly fast due to static generation.
