# StadiumKid preview site

The fixed copy of the StadiumKid preview site: plain files, no build step.

- **On Vercel** it is served as static files with the routing in `vercel.json` (project `stadiumkid-preview`).
- **Anywhere else** (Replit, a laptop) run `node server.js`. It needs Node 20 or newer and no packages, and gives the same routing. Port: `$PORT`, or 5000.

Things to know:

- The site is a free preview. `api/quote.js` only quotes a price; no order, payment or customer record is created.
- Player and model files under `/models`, `/players` and some of `/assets` are not in this repo. Both Vercel and `server.js` fetch them from stadiumkid.com, and the unboxing film from the video host.
- Pages carry a no-index header, as on the Vercel preview.
- `.vercelignore` keeps `server.js`, `package.json`, `.replit` and this file out of the Vercel deploy.
