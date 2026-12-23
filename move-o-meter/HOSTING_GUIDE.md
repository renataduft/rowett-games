# Move-o-Meter: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/` and `js/`: styles, fonts (Andika and Fredoka, built in) and game code. Keep them next to `index.html`.
- `img/`: pictures of Dougie the Seagull Scientist and Neepy. Keep this folder next to `index.html` too.
- `print.html`: makes the printable pack from the same data.
- `Move_o_Meter_printable_pack.pdf`: teacher guide, activity and food cards, guess sheet, answers, discussion points, sources and certificate.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Animated people (js/anim.js) and food pictures are drawn in SVG, so they show on any modern tablet. Read-aloud uses the voices built into the player's own device and only reads the questions; facts are shown, not read.

## Putting it on a website
Upload the folder as it is (for example to `/move-o-meter/`) and link to `index.html`. To embed it:

```html
<iframe src="/move-o-meter/index.html" title="Move-o-Meter game" style="width:100%;height:820px;border:0"></iframe>
```

## Voices
Dougie and Neepy speak short lines stored in `js/voices.js`, so they sound the same on every device. The speaker button turns them off, and the game remembers the choice. If a line has no recording, the game carries on without it.
Credit: Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). Dougie is an AI-generated voice.

## Changing the content
Everything is in `js/data.js`:
- `REF_KG`: reference body weight (70 kg). kcal per hour = MET x REF_KG.
- `ACTIVITIES`: name, level, MET value and Compendium code, the food to compare with, the fact and the bonus benefit.
- `FOODS`: name, portion and kcal (same values as the Higher or Lower game).
- `WHY` and `TALK`: the "Why does it matter?" cards and discussion questions.

MET values come from the 2024 Adult Compendium of Physical Activities (pacompendium.com). After editing, open `print.html` in Chrome and choose Print > Save as PDF (A4, background graphics on) to make a new printable pack.

Designed by Renata Garbellini Duft with Claude (AI), for the Rowett Institute.
