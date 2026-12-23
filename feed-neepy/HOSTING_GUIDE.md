# Feed Neepy: hosting and editing guide

## What is in the package
- `index.html`: the game, for ages 3 to 5. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`, `img/`: styles, fonts, pictures, Neepy's recorded voice and the game code. Keep them next to `index.html`.
- `Feed_Neepy_printable_pack.pdf`: 15 pages with a Neepy box to feed, food cards, a rainbow plate, colouring pages, a tasting chart, certificates and tips for grown-ups.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts) and nothing is saved.

## Putting it on a website
Upload the folder as it is (for example to `/feed-neepy/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/feed-neepy/index.html" title="Feed Neepy game" style="width:100%;height:800px;border:0" allow="autoplay"></iframe>
```

## Changing the content
- `js/foods.js`: the 20 foods, with their pictures, colours and textures.
- `js/game.js`: the four games. `COUNT` sets how many foods are offered in each question, and `FEEL_OTHERS` sets which wrong answers are fair in the crunchy, soft and juicy game.
- `js/voice.js`: every line Neepy says, as words (`t`) and sound (`a`, an MP3). If you change the words, the sound needs to be recorded again. Any short MP3 in base64 works, so a real voice can replace the synthetic one.
- `js/credit.js`: the authorship line. Change it once and it changes on the start screen, the grown-ups page and the printable pack.

After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

## Credit to keep
Neepy's voice is synthetic: Piper TTS, trained on the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0). The credit is on the "For grown-ups" page.
