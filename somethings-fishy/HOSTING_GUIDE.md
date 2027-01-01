# Something's Fishy!: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`: styles, fonts, game code, voices and drawings. Keep them next to `index.html`.
- `Somethings_Fishy_printable_pack.pdf`: 25 pages with a guide, words to know, how to play on paper, eight case sheets, 32 lab cards to cut out, a label to design, inspector questions, answers, a talk guide, the sources and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Stars and sound settings are saved only on the player's own device. The name on the badge is not saved. The game links to Meat ID Lab, Honey Detectives and its sources. Those links need the internet; the game does not.

## The two levels
- Market Detective (8 to 12): six cases, two test tokens in each.
- Food Inspector (13 to adult): eight cases, one test token in each, percentages and an extra question about real surveys.

## Putting it on a website
Upload the folder as it is (for example to `/somethings-fishy/`) and link to `index.html`, or show it in an iframe.

## Links to a level or a case
Add `#detective` or `#inspector` to the address to open a level, or for example `#detective-kebab` to open a case. Case names: salmon, kebab, curry, pie, trout, veggie, goat, wild (the last two only in Food Inspector).

## Voices
The recorded lines go in `js/voices.js`. A clip is found by its words, so if you change a line, it needs a new recording. A line without a recording is shown as a plain card, and the game carries on.

## Changing the content
- `js/data.js`: every word and number, with the sources. The first option of a question is always the right one; the game shuffles them.
- `js/rooms.js`: the steps of a case. `js/art.js`: the drawings. `js/chars.js`: Dougie and Neepy.

Please keep the main idea: a test shows what is in the food, not why it is there. "Mistake" and "fraud" always need a clue.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

Created by Renata Garbellini Duft with Claude (AI), for the community. An independent project.
