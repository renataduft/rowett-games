# A Day in the Lab: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, game code and the Dougie and Neepy pictures. Keep them next to `index.html`.
- `Day_in_the_Lab_printable_pack.pdf`: 21 pages with a guide, five real experiments, primary and secondary worksheets, answers, a talk guide and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Stars are saved only on the player's own device. The name on the badge is not saved.

## Putting it on a website
Upload the folder as it is (for example to `/day-in-the-lab/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/day-in-the-lab/index.html" title="A Day in the Lab game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Voices
Dougie and Neepy speak short lines stored in `js/voices.js`, so they sound the same on every device. The speaker button turns them off, and the game remembers the choice. If a line has no recording, the game carries on without it.
Credit: Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). Dougie is an AI-generated voice.

## Changing the content
Most words and numbers are in `js/data.js`:
- `MISSIONS`: names, times, notebook definitions and the "real world" links.
- `QUESTIONS` and `QUIZ`: every question. The first option is always the right one; the game shuffles them.
- `DYES`, `PENS`, `SLIDES`, `JUICES`, `TITRE`, `SAMPLES`, `PH_COL`, `DNA_STEPS`: the science behind each experiment.
- `TALK`: the talk guide.

What Dougie and Neepy say between questions is in `js/missions.js`, and the drawings are in `js/art.js`.
If you change `TITRE`, also change the worked calculations in `QUESTIONS` (`molesNaOH`, `concAcid`, `original`).
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

A speech balloon finds its recording by its words, so a balloon whose text you change is silent until it is recorded again.

Designed by Renata Garbellini Duft with Claude (AI), for the Rowett Institute.
