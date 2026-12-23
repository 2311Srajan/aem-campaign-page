# AEM campaign page

A practice marketing page for **Adobe Experience Manager (AEM) Edge Delivery Services**, by Srajan Mishra. It starts from Adobe's [aem-boilerplate](https://github.com/adobe/aem-boilerplate) and adds three custom blocks. Pedalpur Cycles is an invented shop. The blocks were written with an AI coding assistant.

**Live demo:** https://2311srajan.github.io/aem-campaign-page/

It runs on Adobe's local AEM dev server. The live demo is a static copy on GitHub Pages that uses the same blocks. It is not published on an AEM site and does not use the AEM Author page editor.

## Run it

Needs Node.js and Git. The `git` lines are only for a downloaded ZIP; skip them after a `git clone`.

```sh
git init -b main
git remote add origin https://github.com/2311Srajan/aem-campaign-page.git
git add .
git commit -m "Add AEM campaign page"
npm install
npx -y @adobe/aem-cli up --html-folder drafts
```

Open http://localhost:3000/drafts/

## Custom blocks

| Block | What an author types | What the page shows |
|---|---|---|
| `offer` | Heading, text and link, then an end date (YYYY-MM-DD) | Campaign banner with days left. A wrong date is hidden |
| `compare` | Rows of cells, first row is the column names | Accessible table. Empty cells say "Not available" |
| `faq` | A question and an answer in each row | Questions that open with a click or the keyboard |

## How a block works

1. An author writes a table named after the block, such as `offer`.
2. AEM turns it into `<div class="offer">` with one `div` per row and cell.
3. AEM loads `blocks/offer/offer.css` and `offer.js`.
4. The `decorate(block)` function in the JS file changes that HTML into the final design.

`index.html` is the static page for GitHub Pages.

The sample content is in `drafts/index.plain.html`. Change the date or a cell there, then refresh.

## Checks

`npm run lint` checks the code style. `python tests/check.py` runs 13 browser checks at phone and desktop width while the dev server is running (needs `pip install playwright`, then `playwright install chromium`).

## Licence

Apache 2.0, the same as Adobe's boilerplate. The files in `scripts/`, `styles/` and the other blocks are Adobe's.
