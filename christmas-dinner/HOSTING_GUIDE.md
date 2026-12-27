# Light Up Christmas Dinner: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, game code, the voices and the pictures. Keep them next to `index.html`.
- `Christmas_Dinner_printable_pack.pdf`: guide, two plates, 28 food cards, tree to colour, swap cards, cracker questions, answers, talk guide, sources and certificate.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts).

## How it works
1. The player fills a plate for Neepy or Dougie, with at least 3 vegetables and as many as they like. Each dish adds nutrients, and the baubles on the tree light up.
2. If a bauble needs more light, the player looks for the vegetable that helps the most.
3. The player gets swaps for the dishes on that plate, and can always keep a dish as it is.
4. The player can then fill the other plate and compare the two trees.

Little helper (5 to 7) has fewer choices and no numbers. Head chef (8 and over) shows the numbers. There is also a short cracker quiz.

## Putting it on a website
Upload the folder as it is (for example to `/christmas-dinner/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/christmas-dinner/index.html" title="Light Up Christmas Dinner game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Changing the content
All words and numbers are in `js/data.js`: `TABLE` (food values per 100g), `FOODS` (dishes and portions), `SWAPS`, `QUIZ`, `TALK` and `SOURCES`. The first option of a swap or question is always the right one; the game shuffles them. Drawings are in `js/art.js`.
A voice clip is found by its words, so a changed line is silent until it has a new recording.
Dougie's words for his own plate are in `DOUGIE` in `js/data.js`, and his recordings go in `js/voices-dougie.js`. While a line has no recording, Neepy says her matching line.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

## Where the numbers come from
Food values: McCance and Widdowson's Composition of Foods Integrated Dataset (CoFID) 2021. Full list on the sources page of the printable pack. A bauble lights at a third of an adult's day and shines at two thirds: these marks were chosen for the game.

## Voices
Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0).

Designed by Renata Garbellini Duft with Claude (AI), for the Rowett Institute.
Dougie is an AI-generated voice, supplied by Renata Duft.
