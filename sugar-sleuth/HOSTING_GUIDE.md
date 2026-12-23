# Sugar Sleuth: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, game code and Dougie pictures. Keep them next to `index.html`.
- `Sugar_Sleuth_printable_pack.pdf`: guide, food cards, sugar cubes, label cases, colour-in sheet, answers, talk guide and certificate.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Read-aloud uses the voices in the player's own browser. Stars are saved only on the player's own device.

## Putting it on a website
Upload the folder as it is (for example to `/sugar-sleuth/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/sugar-sleuth/index.html" title="Sugar Sleuth game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Voices
Dougie and Neepy speak short lines stored in `js/voices.js`, so they sound the same on every device. The speaker button turns them off, and the game remembers the choice. If a line has no recording, the game carries on without it.
Credit: Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). Dougie is an AI-generated voice.

## Changing the content
All words and numbers are in `js/data.js`:
- `FOODS`: each food, its portion size, its values per 100g or 100ml, its clue and its fact.
- `CASES`: the Label Detective pairs.
- `WHY`, `LIMITS`, `TALK`: the "why it matters" cards, NHS daily limits and talk guide.

Sugar cubes, label numbers and traffic light colours are worked out from `FOODS` by `js/label.js`, so they update by themselves. Check that the words in `fact` and `why` still match if you change a number.
Food pictures are in `js/pics.js`. A new food needs a picture with the same id.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

## Where the numbers come from
Food values: McCance and Widdowson's Composition of Foods Integrated Dataset (CoFID) 2021. Label colours: UK front of pack nutrition labelling guidance, 2016. Full list on the sources page of the printable pack.

Designed by Renata Garbellini Duft with Claude (AI), for the Rowett Institute.
