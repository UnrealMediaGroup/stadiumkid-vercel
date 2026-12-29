# StadiumKid preview site

The fixed copy of the StadiumKid preview site: plain files, no build step.

- **On Vercel** it is served as static files with the routing in `vercel.json` (project `stadiumkid-preview`).
- **Anywhere else** (Replit, a laptop) run `node server.js`. It needs Node 20 or newer and no packages, and gives the same routing. Port: `$PORT`, or 5000.

Things to know:

- The site is a free preview. `api/quote.js` only quotes a price; no order, payment or customer record is created.
- Player and model files under `/models`, `/players` and some of `/assets` are not in this repo. Both Vercel and `server.js` fetch them from stadiumkid.com, and the unboxing film from the video host.
- Pages carry a no-index header, as on the Vercel preview.
- `.vercelignore` keeps `server.js`, `package.json`, `.replit` and this file out of the Vercel deploy.

## The card builder (branch `new-cards`)

- `make.html` + `make.js` are the builder (`/studio`) and My cards (`/locker`). `designs.html` is `/sports`; `teams.html`, `songs.html` and `help.html` are the other pages; `index.html` + `home.js` cover the home, set and gift pages.
- `cards/engine.js` draws every card in the browser as HTML and SVG: 20 sports, 6 designs each, front and back (`sets.js` and `first.js` list them). `cards/photo.js` cuts the player out of the photo on the visitor's device. Nothing is uploaded.
- `cards/pic/` holds ready-made pictures of each design with its sample player; `cards/art/` the artwork; `cards/kids/` the sample players; `cards/fonts/` the typefaces; `cards/face/` the face finder.
- Sample players and artwork are made with AI and their details are made up. The pages say so; keep that label wherever a sample is shown.
- There is no download, print or share button on purpose.
- Saved players live in the browser only, in an IndexedDB database named `stadiumkid-cards`.
- `/photo-guide` still uses the older builder bundle (`studio.html`, `assets/index-*.js`). The older card files (`art/`, `shop.js`, `pack.js`, `sports.js`, `site.js`) are no longer linked from the new pages.
