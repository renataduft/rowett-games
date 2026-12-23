# Mito Power Station: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, game code, voices and the Dougie and Neepy pictures. Keep them next to `index.html`.
- `Mito_Power_Station_printable_pack.pdf`: 17 pages with a guide, worksheets for the three levels, move cards, the Mito Race board game, activities to try for real, answers, a talk guide, the sources and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Stars are saved only on the player's own device. The name on the badge is not saved.

## The three levels
- Mito Explorer (4 to 7): colours, moves and sparks. Neepy reads everything.
- Mito Coach (8 to 12): fuel, oxygen, ATP, training plans, ageing and brown fat.
- Mito Scientist (13 to adult, including university students): a model of the inner membrane, and real data from published studies.

## Putting it on a website
Upload the folder as it is (for example to `/mito-power-station/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/mito-power-station/index.html" title="Mito Power Station game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Voices
The recorded lines are in `js/voices.js` (Explorer), `js/voices-coach.js` and `js/voices-scientist.js`, so they sound the same on every device. The speaker button turns them off, and the game remembers the choice. If a line has no recording, the game carries on without it. A clip is found by its words, so if you change a line, it needs a new recording.
Credit: Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). Dougie is an AI-generated voice.

## Changing the content
- `js/data.js`: the levels, rooms, questions, study results, talk guide and sources. The first option of a question is always the right one; the game shuffles them.
- `js/rooms.js`: what happens in each room, and what Dougie and Neepy say.
- `js/art.js` and `js/anim.js`: the drawings.

Two things are simple models, not data: the number of Mitos in the Coach level, and the membrane in "Run a mitochondrion". The game says so on screen.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.
