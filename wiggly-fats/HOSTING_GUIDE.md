# Wiggly Fats: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, game code, voices and the Dougie and Neepy pictures. Keep them next to `index.html`.
- `Wiggly_Fats_printable_pack.pdf`: 19 pages with a guide, words to know, worksheets for the three levels, two kitchen experiments, food cards, answers, a talk guide, the sources and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Stars and sound settings are saved only on the player's own device. The game links to one outside page, the fats video on the games website. The name on the badge is not saved.

## The three levels
- Wiggle Explorer (7 to 10): straight and wiggly fats, melting butter, fats in food, what fat does in the body.
- Wiggle Builder (11 to 14): double bonds, melting points, guess the mix, kitchen swaps, cell membranes.
- Lipid Scientist (15 to adult, including university students): fatty acid codes, cis and trans, a Cochrane review, membranes, and a lipidomics study of exercise training.

## Putting it on a website
Upload the folder as it is (for example to `/wiggly-fats/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/wiggly-fats/index.html" title="Wiggly Fats game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Links to a level or a room
Add `#explorer`, `#builder` or `#scientist` to the address to open a level, or for example `#builder-melt` to open a room. Room names: shape, melt, food, swap (Builder only), body, blood (Scientist only).

## Voices
The recorded lines are in `js/voices.js` (Explorer), `js/voices-builder.js` and `js/voices-scientist.js`. A clip is found by its words, so if you change a line, it needs a new recording. If a line has no recording, the game carries on without it.
Credit: Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). Dougie is an AI-generated voice.

## Changing the content
- `js/data.js`: every word and number, with the sources. The first option of a question is always the right one; the game shuffles them.
- `js/rooms.js`: what happens in each room. `js/art.js`: the drawings.

The membrane game is a simple teaching model, not data. The game says so on "The science" page.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.
