# Honey Detectives: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, game code and pictures. Keep them next to `index.html`.
- `Honey_Detectives_printable_pack.pdf`: 18 pages with three hands-on activities, primary and secondary worksheets, a card game, answers, a talk guide and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). The only outside link is to the published study. Stars are saved only on the player's own device. The name on the badge is not saved.

## Putting it on a website
Upload the folder as it is (for example to `/honey-detectives/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/honey-detectives/index.html" title="Honey Detectives game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Voices
Dougie and Neepy speak short lines stored in `js/voices.js`, so they sound the same on every device. The speaker button turns them off, and the game remembers the choice. If a line has no recording, the game carries on without it.
Credit: Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). Bonnie (p265) and Morag (p262) come from the same source. Dougie is an AI-generated voice.

## Changing the content
Most words and numbers are in `js/data.js`:
- `FLOWERS` and `ROUNDS`: the flowers, when they open, and which ones the bee can visit.
- `MARKERS` and `REFS`: the peaks and the reference fingerprints. Peak heights are invented, from 0 to 10.
- `CASES` and `CASE_ORDER`: the jars, their labels and which level gets which jar.
- `LIBRARY`: the four compounds with their m/z and CCS values.
- `QUESTIONS` and `QUIZ`: every question. The first option is always the right one; the game shuffles them.
- `STUDY` and `STUDY_CARDS`: the page about the real study.
- `TALK`: the talk guide.

What the characters say between questions is in `js/missions.js`, and the drawings are in `js/art.js`.
"Origin marker 1" and "Origin marker 2" can be given real compound names in `MARKERS`. If you do that, check that the heights in `REFS` go the right way.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

A speech balloon finds its recording by its words, so a balloon whose text you change is silent until it is recorded again.

Designed by Renata Garbellini Duft with Claude (AI), for the Rowett Institute.
