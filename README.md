# Portfolio — ภาณุเดช ทองเฟื่อง

Personal portfolio of a full-stack developer focused on in-house business systems (ERP / workflow).

The site itself is **plain static HTML/CSS** in `public/`:

- `public/index.html`, `public/style.css`, `public/photo.png`
- `public/img/`: screenshots (test data, with sensitive parts blurred)
- `public/files/`: resume PDFs (TH / EN)

Next.js is only a thin host so the site deploys on Vercel as before: `next.config.ts` rewrites `/` to `/index.html`.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:3000
# or a production build
npm run build && npm start
```

You can also open `public/index.html` directly in a browser. No build is needed.

## Deploy

Deployed on Vercel. Push to the default branch, and Vercel builds with `next build`.

## Editing

The source of truth is kept outside this repo, in the candidate's `portfolio/` working folder. Copy changed files into `public/` before you deploy.
