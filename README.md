# Sathick A.S | Mechanical Engineer — Portfolio

Multi-page React + Vite portfolio (React Router, Framer Motion, Lucide). Every section has its own URL.

## Run
```
npm install
npm run dev      # development
npm run build    # production build -> dist/
npm run preview
```
Deploy: push to GitHub and import into Vercel (`vercel.json` already rewrites all routes to `index.html`, so refresh / direct URLs work).

## Where to edit (all content lives in `src/data/`)
| What | File | Assets folder (`public/assets/`) |
|---|---|---|
| Name, bio, achievements | `personal.js` | `personal/` |
| Email, LinkedIn, GitHub | `contact.js` | – |
| Skills, %, logos, detail text | `skills.js` | `logos/` (original) · `logos-holo/` (hero tint) |
| Projects (+ detail pages) | `projects.js` | `projects/<folder>/` |
| 21 certificates | `certificates.js` | `certificates/cert-NN.webp` |
| Gallery photos | `gallery.js` | `gallery/` |
| Experience / Education | `experience.js`, `education.js` | – |
| Hero P / H / J images | – | `hero/p.webp`, `h.webp`, `j.webp` |
| PDFs for project docs, resume | – | `public/docs/` |

Add a photo: drop it in `public/assets/gallery/`, add a line to `gallery.js` (file, title, w, h).
Add a certificate: add `cert-22.webp`, then an entry in `certificates.js`.
Add a project: add an object to `projects.js` and images under `public/assets/projects/<dir>/`.

## Notes
- Hero: `src/components/HeroHolo.jsx` — pod (P) flies in, hologram (H) is projected with a scan-wipe, then both float in the layout of J. J is shown as the static fallback when the visitor prefers reduced motion.
- Desktop cursor and mobile menu button are the two meshed gears (`src/components/Gears.jsx`).
- Page titles: `Sathick A.S | Mechanical Engineer` (sub-pages prefix the page name).
