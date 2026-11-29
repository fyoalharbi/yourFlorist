# yourFlorist

Pick flowers, write a note, and send someone a bouquet as a link:
**https://fyoalharbi.github.io/yourFlorist/**

The bouquet is drawn in 3D ASCII in the Herbarium style of
[fyoalharbi/Fayhaa](https://github.com/fyoalharbi/Fayhaa): petals of live 0/1 bits, gold `@8` eyes,
stems and leaves in line glyphs, folded paper with a ribbon. Drag it to turn it.

## How it works

- **No server.** The flowers, the wrap, the arrangement and the note are packed into the link's
  `#` fragment, which browsers never send anywhere. Nothing is stored.
- **Links** (`#g=`): a few bytes for the flowers, wrap, language and centre flower, then (if a
  flower was moved by hand) two bytes a head for the arrangement, then the words, deflated when
  that's shorter. Old `#b=` links still open.
- **English and Arabic.** The recipient sees the page in the sender's language, and can switch.
- **Opening the note**: a little envelope is tucked into the bouquet; tapping it takes it out and
  opens the note (a quiet button below does the same).
- **The recipient** can save the bouquet and the note as an image, or as a GIF of the bouquet
  turning (encoded in the browser by `gif.js`, no libraries).

## Files

- `index.html`: the page
- `src/style.css`: its look
- `src/app.js`: the composer, the link format, the gift page, saving the image and the GIF, English/Arabic
- `src/bouquet3d.js`: the flowers, the wrap, and the 3D ASCII renderer
- `src/gif.js`: a small animated-GIF encoder for saving the turning bouquet
- `public/og.png`: the image shown when a link is pasted into a chat

## Run locally

Built with [Vite](https://vite.dev). No runtime dependencies.

```sh
npm install
npm run dev       # http://localhost:5173, reloads as you edit
npm run build     # production build in dist/
npm run preview   # serve dist/ to check the build
```

Vite fingerprints the script and stylesheet on every build, so browsers always fetch the new
copy; there is no `?v=` to bump any more.

## Deploying

- **Vercel / Netlify / Cloudflare Pages**: import the repo; they detect Vite. Build command
  `npm run build`, output folder `dist`.
- **GitHub Pages**: `.github/workflows/pages.yml` builds and publishes on every push to `main`.
  In the repo's Settings → Pages, set Source to **GitHub Actions**.
