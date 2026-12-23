# Meat ID Lab: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `assets/`: styles, game code, fonts and pictures. Keep them next to `index.html`.
- `Meat_ID_Lab_printable_pack.pdf`: teacher guide, MEATiCode, cut-out cards, case files, answer key, comic and certificate.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Sherlocow's read-aloud lines are recorded in `js/voices.js`. A changed text with no recording uses the device's own voice.
Credit: synthetic voice made with Piper TTS, voice p264 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0).

## Putting it on a website
Upload the folder as it is (for example to `/meat-id-lab/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/meat-id-lab/index.html" title="Meat ID Lab game" style="width:100%;height:820px;border:0" allow="autoplay"></iframe>
```

## Changing the content
All words, peptides, clues and answers are in `js/data.js`:
- `SPECIES`: the MEATiCode (colour, texture, proteins and peptides for each animal).
- `CASES`: each product, its label, its clue cards, the peptides found, and the answer.
- `LEVELS`: level names and suggested ages.

A peptide in a case must be spelled exactly as in `SPECIES`, or the game cannot match it.
After editing, open `print.html` (in the source folder) in Chrome and choose Print > Save as PDF to make a new printable pack.

Designed by Renata Garbellini Duft with Claude (AI), for the Rowett Institute.
