# The Great Chip Chase: hosting and editing guide

## What is in the package
- `index.html`: the game. Open it in any browser, or upload the whole folder to a website.
- `css/`, `js/`: styles, fonts, game code, voices and drawings. Keep them next to `index.html`.
- `The_Great_Chip_Chase_printable_pack.pdf`: 19 pages with a guide, words to know, a talk test poster, a board game with training cards, a classroom experiment, a four-week puff diary, worksheets, two quizzes, answers, a talk guide, the sources and badges.
- `print.html`: the page that makes the PDF.

Nothing is loaded from other websites (no CDNs, no tracking, no accounts). Stars and sound settings are saved only on the player's own device. The name on the badge is not saved. The game links to the games website (the video, Move-o-Meter and Mito Power Station) and to the research papers. Those links need the internet; the game does not.

## The two levels
- Puff Explorer (8 to 12): no units. The name "VO2 max" is revealed at the end.
- Puff Scientist (13 to adult): the same seven stops with units, percentages and research.

## Putting it on a website
Upload the folder as it is (for example to `/chip-chase/`) and link to `index.html`.
To embed it in another page:

```html
<iframe src="/chip-chase/index.html" title="The Great Chip Chase game" style="width:100%;height:850px;border:0" allow="autoplay"></iframe>
```

## Links to a level or a stop
Add `#explorer` or `#scientist` to the address to open a level, or for example `#explorer-train` to open a stop. Stop names: chase, treadmill, moves, oxygen, train, again, quiz.

## Controls
The race works with the buttons on the screen or with the keyboard: left and right arrows change the speed, and the up arrow or the space bar jumps. On a touch screen, tap anywhere on the picture to jump. The race waits at the first puddle until the player jumps. "Skip to the finish" goes on without the race.

## Voices
The recorded lines are in `js/voices.js` and `js/voices-scientist.js`. A clip is found by its words, so if you change a line, it needs a new recording. If a line has no recording, the game carries on without it. The recordings of Dougie and Neepy were supplied by Renata Garbellini Duft.

## Changing the content
- `js/data.js`: every word and number, with the sources. The first option of a question is always the right one; the game shuffles them.
- `js/rooms.js`: what happens at each stop. `js/art.js`: the drawings. `js/chars.js`: Dougie and Neepy.

Dougie's and Neepy's numbers are invented, and the game says so on "The science" page.
After editing, open `print.html` in Chrome and choose Print > Save as PDF to make a new printable pack.

Created by Renata Garbellini Duft with Claude (AI), for the community. An independent project.
