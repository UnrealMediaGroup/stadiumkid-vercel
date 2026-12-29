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

## Taking orders

The `launch/` folder (test backend, pretend payment page, drafted policy wording, launch script) is kept out of the public repo and out of every publish until the drafted wording is approved. It lives only in the working copy of the site.

Ordering is built and switched off. The published files always say ordering is closed.

**Try it on this computer** (no money moves, nothing leaves the machine):

```
ORDERS_OPEN=1 ORDER_BACKEND=demo PORT=4341 node server.js
```

The server then sends the pages with the open-for-orders wording from `launch/open-copy.json`, and `/order` takes a test order through a pretend payment page to `/order/thanks`.

**What is here**

- `order.html`, `thanks.html`, `order.js`: the order page (set, the ten designs, favorite, delivery address, photo consent) and the confirmation page.
- `api/order.js`: checks and prices every order on the server. `api/_shop.js` holds the prices and the checks.
- `launch/` (never published): the test backend, the open-mode wording with its drafts, the pretend payment page, and `apply.mjs`.

**To launch**

1. Choose the payment provider and where orders and photos are stored. Write one backend file with `create(order)` and `find(id, key)` (see the top of `api/order.js`) and add its name to `backend()` there. It also sends the receipt email.
2. Approve or change every draft in `launch/open-copy.json` and mark it `"approved": true`.
3. `node launch/apply.mjs --write` puts the open wording into the pages. It refuses while any draft is unapproved.
4. On the host set `ORDERS_OPEN=1` and `ORDER_BACKEND=<name>`, plus the provider's own keys. Keys are added by the owner in the host's settings, never in these files.
5. Fill in the pixel IDs in `nav.js` if ads will run, and check each event in the platform's own event tester.

Not built yet: a real payment provider, order and photo storage, the receipt email, the poster and wallpaper files, sales tax.

