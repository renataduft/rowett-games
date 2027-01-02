# Something's Fishy!: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`: styles, fonts, game code, voices and drawings. Keep them next to `index.html`.
- `Somethings_Fishy_printable_pack.pdf`: 26 pages with a guide, words to know, how to play on paper, how the tests work, eight case sheets, 32 lab cards to cut out, a label to design, inspector questions, answers, a talk guide, the sources and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Stars and sound settings are saved only on the player's own device. The name on the badge is not saved. The game links to Meat ID Lab, Honey Detectives and its sources. Those links need the internet; the game does not.

## The two levels
Every case has five steps, shown in a bar at the top: customer, clues, test, why, label. Each clue opens in a window in front of the game. The first time a test is used, three pictures explain it, and then the player reads the result by hand.
- Market Detective (8 to 12): six cases. The player chooses the question, and the lab explains the test that can answer it. There are no tokens on screen; the printed game uses two.
- Food Inspector (13 to adult): eight cases, one test token in each, a tour of the four tests, percentages and an extra question about real surveys.

## Putting it on a website
Upload the folder as it is (for example to `/somethings-fishy/`) and link to `index.html`, or show it in an iframe.

## Links to a level or a case
Add `#detective` or `#inspector` to the address to open a level, or for example `#detective-kebab` to open a case. Case names: salmon, kebab, curry, pie, trout, veggie, goat, wild (the last two only in Food Inspector).

## Voices
The recorded lines go in `js/voices.js`. A clip is found by its words, so if you change a line, it needs a new recording. A line without a recording is shown as a plain card, and the game carries on.

## Changing the content
- `js/data.js`: every word and number, with the sources. The first option of a question is always the right one; the game shuffles them.
- `js/rooms.js`: the steps of a case. `js/lab.js`: how each test works, and the activity where players read a result. `js/art.js`: the drawings. `js/chars.js`: Dougie and Neepy.

Please keep the main idea: a test shows what is in the food, not why it is there. "Mistake" and "fraud" always need a clue.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

Created by Renata Garbellini Duft with Claude (AI), for the community. An independent project.
