# Personal page

The source of [ggasbarri.com](https://ggasbarri.com). The page asks how much time you have and shows what fits.

- [PRODUCT.md](PRODUCT.md): what the page is for, and the copy rules
- [DESIGN.md](DESIGN.md): how it looks and behaves
- [DEPLOY.md](DEPLOY.md): Cloudflare Pages

## Run it

There is no build step and nothing to install.

```bash
npm start
```

Then open <http://localhost:8000>.

## Change the text

All the text is in `index.html`. Each passage has two attributes:

- `data-at`: the first stop that shows it, from 1 (5 seconds) to 4 (2 minutes)
- `data-name`: what the page calls it while the reader is skipping it

## Checks

| Change | Check |
| --- | --- |
| Copy or markup | `npm test`: reading times, copy rules, links, and app pages |
| `page.css` or `page.js` | `npm test`, then look at all four stops at 1440×900 and 390×844, with the keyboard and with reduced motion |
| Markdown | `factory check docs` |

## Factory

The project uses the factory through `factory.config.json`. On a new machine, run these from this folder:

```bash
factory projects add --apply
```

```bash
factory hook install --apply
```

```bash
factory doctor
```

Do not vendor the factory here. This repository is public and the factory is not.
