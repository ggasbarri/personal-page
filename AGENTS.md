# Personal page

The site at ggasbarri.com: `index.html` holds all the copy, `page.css` the look, `page.js` the fitting and the dial. `apps/` holds pages for published apps. No build step and no dependencies. Run `npm test`.

- Read the copy rules in [PRODUCT.md](PRODUCT.md) before you change a word, and [DESIGN.md](DESIGN.md) before you change a style.
- Keep every URL under `/apps/rule-of-three/`. App Store Connect points to them.
- This repository is public, and Cloudflare Pages serves its root. Do not run `factory vendor` here: it would publish the private factory. Never commit private notes.
- A push to `main` deploys to production. `factory task finish` pushes to `main`.
