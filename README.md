# Ashzen AI website

Built with Astro, plain CSS and a little vanilla JavaScript. Needs Node 22.12 or newer.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production site in dist/
```

## What to edit

- `src/data/site.js`: domain, email, phone, booking link, newsletter, social and legal links.
- `src/data/content.json`: services, process, industries, FAQ and more.
- `src/styles/tokens.css`: colors for both themes, spacing, fonts.
- Industry photos: put files in `public/`, then set `image` (e.g. "/retail.jpg") in `content.json`.

## Publish

Push the folder to GitHub, import it in Vercel or Cloudflare Pages, and use build command `npm run build` with output folder `dist`.

## Before launch

- Set your real domain in `site.js`.
- Check the FAQ answers and industry one-liners; they are drafts.
- Add Privacy, Terms and Cookies pages.
