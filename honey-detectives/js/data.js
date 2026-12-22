/* Honey Detectives: all the words and numbers. Edit here; the game and the printable pack both read this file.
   j = Junior Detective (primary, about 7 to 11). s = Senior Detective (secondary, about 11 to 16).
   QUESTIONS: the first option is always the right one (the game shuffles them).
   A wrong option can carry its own hint: ["option text", "hint shown if picked"]. */

var LEVELS = {
  j: {name: "Junior Detective", age: "Primary, about 7 to 11", blurb: "Fly with the bee, run the lab and catch the fake labels."},
  s: {name: "Senior Detective", age: "Secondary, about 11 to 16", blurb: "The same case with real compounds, real measurements and harder evidence."}
};

var STUDY = {
  title: "Phenolic-focused untargeted ion mobility LC-MS metabolomics reveals season-associated chemical signatures in Scottish honey",
  authors: "Renata Garbellini Duft and Julian L Griffin", journal: "Food Chemistry, volume 532, 151465 (2026)", doi: "10.1016/j.foodchem.2026.151465"
};

var MISSIONS = [
  {id: "meadow", name: "Follow the bee", topic: "Flowers and seasons", short: "Flowers", phases: ["Spring", "Summer", "Late summer", "Think"],
   j: {word: "Nectar and pollen", def: "nectar is the sweet juice bees collect from flowers. Pollen is the fine powder flowers make. Both leave clues in honey."},
   s: {word: "Phenolic compounds", def: "a large family of natural chemicals made by plants. In honey, they come largely from nectar, pollen and the plant's own chemistry."},
   why: "Different flowers open at different times and in different places. That is why honey from one hive can change through the year."},
  {id: "hive", name: "Ask the beekeeper", topic: "Honey and honest labels", short: "Honey", phases: ["Dry", "Label", "Think"],
   j: {word: "Authentic", def: "real. Authentic food is exactly what its label says it is."},
   s: {word: "Food fraud", def: "misleading buyers on purpose to make money, for example with a false origin or a hidden ingredient."},
   why: "Honest labels protect shoppers, and they protect beekeepers who do the hard work of making real local honey."},
  {id: "prep", name: "Prepare the sample", topic: "Getting the clues out", short: "Sample", phases: ["Weigh", "Extract", "Think"],
   j: {word: "Extract", def: "to pull out the part you want. We pulled the flower clues out of the sticky, sugary honey."},
   s: {word: "Extraction", def: "moving the compounds you want into a solvent and leaving the rest behind. Here, most of the sugar stays in the watery layer."},
   why: "This is a simple version of the recipe used at the Rowett. It needs less than half a gram of honey and only a little solvent."},
  {id: "lcms", name: "Meet the LC-MS", topic: "The clue machine", short: "LC-MS", phases: ["Separate", "Shape", "Mass", "Identify"],
   j: {word: "LC-MS", def: "a machine that splits a mixture up and then weighs the tiny molecules inside it."},
   s: {word: "LC-IM-MS", def: "liquid chromatography, ion mobility and mass spectrometry together. They give a retention time, a size and shape (CCS) and a mass-to-charge ratio (m/z)."},
   why: "The Rowett uses this kind of machine to study food, blood and other samples. One run can detect thousands of signals."},
  {id: "cases", name: "Crack the cases", topic: "Fingerprints and fake labels", short: "Cases", phases: [],
   j: {word: "Chemical fingerprint", def: "the pattern of peaks that a honey makes. Its flowers, its place and its season all help to shape it."},
   s: {word: "Reference library", def: "fingerprints from samples whose origin we trust. An unknown is only as easy to judge as the library is good."},
   why: "Tests like this could help to protect Scottish honey. Scientists still need many more samples before the test can be used as proof."}
];

/* ---- Mission 1 ---- months and places are typical for Scotland and change with the weather */
var FLOWERS = {
  dandelion: {name: "Dandelion", short: "Dandelion", when: "from April", get: "Yellow pollen all over me! And some nectar too."},
  rape: {name: "Oilseed rape", short: "Oilseed rape", when: "from late April", get: "A whole yellow field! Farmers grow this plant for its oil."},
  sycamore: {name: "Sycamore tree", short: "Sycamore", when: "April and May", get: "Trees have flowers too! These ones hang down like green chains."},
  clover: {name: "White clover", short: "Clover", when: "from June", get: "Lots of tiny flowers in one ball. Each one hides a drop of nectar."},
  bramble: {name: "Bramble", short: "Bramble", when: "from June", get: "Mind the thorns! When I carry pollen here, brambles can grow."},
  lime: {name: "Lime tree", short: "Lime tree", when: "June and July", get: "What a lovely smell! This tree is not the one that grows green limes."},
  ling: {name: "Ling heather", short: "Ling heather", when: "August and September", get: "The hills are purple! This heather gives Scotland its most famous honey."},
  bell: {name: "Bell heather", short: "Bell heather", when: "July to September", get: "Little purple bells. I have to push my tongue right inside."}
};
var ROUNDS = [
  {season: "spring", month: "May", show: ["dandelion", "clover", "rape", "ling", "sycamore"], open: ["dandelion", "rape", "sycamore"]},
  {season: "summer", month: "July", show: ["lime", "ling", "clover", "sycamore", "bramble"], open: ["lime", "clover", "bramble"]},
  {season: "late", month: "Late August", show: ["dandelion", "ling", "lime", "bell", "rape"], open: ["ling", "bell"]}
];

/* ---- Fingerprints ----
   Peak heights (0 to 10) are INVENTED for teaching. What follows the 2026 study:
   - heather honey had more abscisic acid, 3-phenyllactic acid and 4-hydroxycinnamaldehyde than spring and summer honey
   - blends and the China-labelled honey had a stronger sugar signal and less galangin
   - the spiced honey product contained curcumin
   - summer honey had more tricoumaroyl spermidine, sebacic acid and gluconic acid than spring honey (confirmed by Renata Duft)
   "Origin marker" has no real name on purpose: the study found compounds that differ, but this game does not say which way. */
var FAMILY = {
  sugar: {name: "Sugars", col: "#f0b400"}, place: {name: "Place", col: "#2f7fd6"}, heather: {name: "Heather", col: "#a24fc0"},
  season: {name: "Season", col: "#2f9e58"}, flower: {name: "Plant", col: "#e8685a"}, spice: {name: "Spice", col: "#8a4b14"}
};
var MARKERS = [
  {id: "A", fam: "sugar", name: "Sugar signal (such as fructose)"},
  {id: "B", fam: "place", name: "Origin marker 1"},
  {id: "C", fam: "heather", name: "3-phenyllactic acid"},
  {id: "D", fam: "heather", name: "4-hydroxycinnamaldehyde"},
  {id: "E", fam: "season", name: "Tricoumaroyl spermidine"},
  {id: "F", fam: "heather", name: "Abscisic acid"},
  {id: "G", fam: "place", name: "Origin marker 2"},
  {id: "H", fam: "season", name: "Sebacic acid"},
  {id: "I", fam: "flower", name: "Galangin"},
  {id: "J", fam: "spice", name: "Curcumin (from turmeric)"}
];
var REFS = {
  spring:  {name: "Scottish spring",  fp: [3.0, 4.0, 2.0, 1.5, 1.5, 2.0, 3.0, 1.5, 6.0, 0]},
  summer:  {name: "Scottish summer",  fp: [3.0, 4.0, 2.5, 1.5, 7.5, 3.0, 3.0, 8.5, 5.0, 0]},
  heather: {name: "Scottish heather", fp: [3.0, 3.5, 9.0, 6.5, 2.0, 9.0, 3.0, 3.5, 5.0, 0]},
  greek:   {name: "Greek",            fp: [3.5, 8.5, 2.0, 1.0, 4.0, 2.0, 8.0, 4.0, 5.0, 0]},
  china:   {name: "Labelled China",   fp: [8.5, 1.0, 1.0, 0.8, 1.5, 1.0, 4.5, 1.5, 1.5, 0]},
  blend:   {name: "Supermarket blend", fp: [8.0, 2.5, 1.5, 1.0, 2.0, 1.5, 2.0, 2.5, 2.0, 0]}
};
var REF_KEYS = {j: ["spring", "summer", "heather", "greek", "china"], s: ["spring", "summer", "heather", "greek", "china", "blend"]};
/* ref = the closest reference, ok = does the label match?, extra = a peak added on top [marker number, height] */
var CASES = {
  heatherReal: {label: ["Scottish", "Heather Honey"], ref: "heather", ok: true, col: "#c9711c", tell: "All three purple peaks (C, D and F) are tall, just like our heather reference.", end: "This jar fits its label. Well done, bees!"},
  wrongSeason: {label: ["Scottish", "Summer Honey"], ref: "spring", ok: false, col: "#f7c64a", tell: "The green season peaks (E and H) are short. In summer honey, both should be tall.", end: "It fits Scottish honey, but from spring. Was it a trick or a mix-up in the shed? The machine cannot tell us that. We ask the beekeeper."},
  fakeHeather: {label: ["Scottish", "Heather Honey"], ref: "china", ok: false, col: "#d98a2b", tell: "The purple heather peaks are tiny and the sugar peak (A) is huge.", end: "This does not look like heather honey at all. It is closest to our jar labelled China. It is time for more tests and a look at the paperwork."},
  greekReal: {label: ["Product of", "Greece"], ref: "greek", ok: true, col: "#b9701d", tell: "The blue place peaks (B and G) are both tall, as in our Greek reference.", end: "This jar fits its label. Honey from another country is not fake honey. It just needs an honest label."},
  greekFake: {label: ["Scottish", "Summer Honey"], ref: "greek", ok: false, col: "#eab03a", tell: "The blue place peaks (B and G) are far too tall for Scottish honey.", end: "It is real honey, but it is closest to our Greek jar. The place on the label does not fit."},
  blendReal: {label: ["Blend of honeys", "from more than", "one country"], ref: "blend", ok: true, col: "#e9a42c", tell: "The sugar peak is high and the other peaks are low, as in our supermarket blend.", end: "The label says it is a blend, and it looks like one. A blend is not fraud when the label is honest."},
  spiced: {label: ["Pure Scottish", "Summer Honey"], ref: "summer", ok: false, extra: [9, 8], col: "#f0a020", tell: "Peak J is there. That is curcumin, which comes from turmeric, a spice.", end: "The base honey fits Scottish summer, but someone added turmeric. That is fine to sell with a clear label. It is not fine to call it pure honey."}
};
var CASE_ORDER = {j: ["heatherReal", "wrongSeason", "greekFake", "fakeHeather"], s: ["heatherReal", "wrongSeason", "greekReal", "fakeHeather", "blendReal", "spiced"]};

/* ---- Mission 3: steps in the right order ---- */
var PREP_STEPS = [
  {id: "water", name: "Add water with a little acid, and shake", done: "The thick honey dissolves. Now the solvent can reach everything inside it.", early: ""},
  {id: "acn", name: "Add solvent (acetonitrile), and shake", done: "The flower compounds like this solvent more than most of the sugar does.", early: "The honey is still thick and sticky. Dissolve it in water first."},
  {id: "spin", name: "Spin it very fast in a centrifuge", done: "Two layers! Most of the sugar is in the watery layer at the bottom. Many flower compounds are in the solvent on top.", early: "Nothing to separate yet. We need water and solvent in the tube first."},
  {id: "top", name: "Take the top layer and filter it", done: "We leave most of the sugar behind. The filter stops tiny bits from blocking the machine.", early: "There are no layers yet. Spin the tube first."},
  {id: "dry", name: "Dry it, then dissolve it in a small drop", done: "A gentle flow of nitrogen dries it. In a smaller drop, the clues are stronger.", early: "If we dry it now, we keep all the sugar too. Get the clean top layer first."}
];
var PREP_TRAP = {id: "bottom", name: "Take the bottom layer", hint: "The bottom layer is watery and full of sugar. The flower clues we want are mostly in the solvent. Where is it?"};

/* ---- Mission 4: four compounds from the study ----
   mz = calculated m/z of the [M-H]- ion. ccs = value reported in the study, in square ångströms. */
var LIBRARY = [
  {id: "pla", name: "3-phenyllactic acid", mz: 165.0557, ccs: 137.8, note: "In the study, heather honey had more of it than spring or summer honey."},
  {id: "seb", name: "Sebacic acid", mz: 201.1132, ccs: 144.3, note: "In the study, summer honey had more of it than spring honey."},
  {id: "aba", name: "Abscisic acid", mz: 263.1289, ccs: 176.5, note: "Plants use it as a hormone, for example in dry weather. In the study, heather honey had more of it."},
  {id: "tcs", name: "Tricoumaroyl spermidine", mz: 582.2610, ccs: 229.2, note: "Yes, that is its real name! In the study, summer honey had more of it than spring honey."}
];

var QUESTIONS = {
  whyDiff: {q: "Same hive, same bees, but each season has a different fingerprint. Why?", o: [["Different flowers were open"], ["The bees got older", "The age of a bee does not change what is in the flowers."], ["The jars were a different shape", "The jar does not matter. Think about what Bonnie visited."]], ok: "Yes! New flowers bring new nectar and pollen, and new clues."},
  bothWin: {q: "What does the flower get from Bonnie's visit?", o: [["She carries its pollen to other flowers, so seeds can grow"], ["She waters it", "Bees do not water plants. What powder sticks to her fuzzy body?"], ["Nothing at all", "Look at that powder on her body. Where does it go next?"]], ok: "Right. That is pollination, and many of our foods need it."},
  sameHive: {q: "The study compared spring and summer honey from the same nine apiaries (bee yards). Why is that clever?", o: [["The place stays the same, so the season stands out"], ["It saves on jars", "It is about a fair test. What stays the same, and what changes?"], ["Bees only live in nine places", "There are many more apiaries! Think about a fair test."]], ok: "Exactly. A paired comparison controls for location, so differences are more likely to come from the season."},
  fromWhere: {q: "Where do the phenolic compounds in honey mostly come from?", o: [["Nectar, pollen and the chemistry of the plants"], ["Only from the pollen", "Pollen is part of the story, but bees bring home something sweet as well."], ["The bees make them from sugar", "Bees do change the sugars in nectar. Phenolic compounds are mainly plant chemicals."]], ok: "Yes. That is why flowers leave a chemical trace in honey."},
  samePlant: {q: "Oilseed rape grows in Scotland and also in China. Can one compound from it prove where a honey is from?", o: [["No. We need a pattern of many compounds, and trusted samples to compare"], ["Yes. One compound is always enough", "The same plant can give the same compound in both countries."], ["Yes, because plants stop at borders", "If only! The same plant can grow on both sides of the world."]], ok: "Right. One clue is weak. A whole pattern is much stronger."},

  honestBlend: {q: "A shop mixes honey from Scotland and Greece. Which label is honest?", o: [["Blend of honeys from more than one country"], ["Pure Scottish honey", "Only part of it is Scottish."], ["Greek honey", "Only part of it is Greek."]], ok: "Yes. Mixing honey is allowed. Hiding it is not."},
  nothingAdded: {q: "Which of these can be sold as “honey” in Scotland?", o: [["Honey with nothing added"], ["Honey mixed with rice syrup", "Bees did not make that syrup. It is an added ingredient."], ["Honey with added flavouring", "Tasty, perhaps, but something was added. It needs a different name."]], ok: "Right. If anything is added, the product must not be called just “honey”."},
  whyCheat: {q: "Why might a cheat write “Scottish heather honey” on a cheaper honey?", o: [["To sell it for more money"], ["To help the bees", "Fake labels do not help bees. Who gains from the lie?"], ["To make it sweeter", "A label cannot change the taste."]], ok: "Yes. That is food fraud. It cheats shoppers and honest beekeepers."},
  suspicious: {q: "In 2021 and 2022, 147 of 320 honeys entering the EU were “suspicious” in lab tests. What does that tell us?", o: [["About 46% needed a closer look, but suspicious is not the same as proven"], ["46% of all honey in the world is fake", "The tests looked at 320 imports into the EU. That is not all the honey in the world."], ["Every imported honey is fake", "More than half of the samples raised no suspicion."]], ok: "Good reading. A test can raise a red flag. Then investigators check the paperwork and the supply chain."},

  whySugar: {q: "Honey is mostly sugar. Why do we leave the sugar behind?", o: [["There is so much that it hides the tiny flower clues"], ["Sugar is bad for the scientist", "We are not eating it! Think about finding a whisper in a noisy room."], ["Sugar has no smell", "Smell is not the problem. How much sugar is there compared with the clues?"]], ok: "Yes. It is like turning down loud music to hear a whisper."},
  whyLabel: {q: "We have 39 honeys to test. What must we do with every tube?", o: [["Label it carefully"], ["Taste it", "Never taste anything in a lab!"], ["Shake it all day", "A few minutes is enough. What if the tubes get mixed up?"]], ok: "Yes! If the tubes get mixed up, the whole test is spoiled."},
  conc: {q: "We collected 1.5 mL of extract, dried it and dissolved it again in 0.5 mL. How much stronger is it?", o: [["3 times"], ["0.75 times", "That is 1.5 × 0.5. We need to know how many times 0.5 fits into 1.5."], ["1 time (no change)", "The same amount of compound is now in a smaller volume."]], ok: "1.5 ÷ 0.5 = 3. The same compounds in a third of the volume."},
  whyQC: {q: "The scientists mixed a little of every extract into one “quality control” sample and tested it again and again. Why?", o: [["To check that the machine gives the same answer all day"], ["To use up the leftovers", "It has a real job. What should happen if you test the same thing twice?"], ["To make a new kind of honey", "Nobody is eating this one! Think about repeat measurements."]], ok: "Yes. If the control changes, the machine has drifted, not the honey."},
  whyBlank: {q: "They also tested blanks: water that went through every step with no honey. What for?", o: [["To spot signals that come from the tubes and chemicals, not the honey"], ["To clean the floor", "Not this time! What should a blank contain?"], ["To dilute the honey", "The blank never touches the honey. That is the point."]], ok: "Right. Anything found in the blank did not come from honey."},

  lcFirst: {q: "The column is packed with tiny greasy beads, and water flows through it. Which molecule comes out first?", o: [["Sugar, because it likes water and does not stick"], ["The greasy one, because it is slippery", "Greasy molecules like the greasy beads, so they stop there more often."], ["They all come out together", "Then we could not tell them apart. Which one likes the beads the least?"]], ok: "Let's test it. Press Start and watch the peaks appear."},
  imFirst: {q: "These two have the same mass but different shapes. They fly through a tunnel full of gas. Which one gets through first?", o: [["The compact one, because it bumps into less gas"], ["The spread-out one, because it can glide", "Think of running with an open umbrella. All that gas gets in the way."], ["They tie, because they weigh the same", "The gas does not care only about mass. Shape matters here."]], ok: "Let's check. This part is called ion mobility."},
  msFirst: {q: "Now each one gets the same push into a tube with almost no air. Which one reaches the detector first?", o: [["The light one"], ["The heavy one", "Push a football and a bowling ball equally hard. Which one goes faster?"], ["They tie", "The same push does not give the same speed when the masses are different."]], ok: "Let's see. The time of flight tells us the mass."},
  whyThree: {q: "Why use three measurements and not just one?", o: [["Each clue rules out more suspects"], ["Three is a lucky number", "Science needs more than luck! What if two molecules have the same mass?"], ["To make the machine bigger", "It is quite big enough! What if two molecules have the same mass?"]], ok: "Yes. Good detectives never rely on one clue."},
  ppm: {q: "Our peak has m/z 263.1302. The library says 263.1289. The difference is 0.0013. What is the mass error in parts per million?", o: [["About 5 ppm"], ["About 0.0013 ppm", "That is the difference itself. Divide it by the library mass, then multiply by one million."], ["About 1,300 ppm", "You multiplied by a million but forgot to divide by the library mass."]], ok: "0.0013 ÷ 263.1289 × 1,000,000 = 4.9 ppm. The study accepted matches within 5 ppm, so this one only just gets in."},
  ion: {q: "The machine can only steer particles with a charge. In this study, molecules lost one H⁺. What charge does that leave?", o: [["1−"], ["1+", "H⁺ is positive. If a positive thing leaves, what is left behind?"], ["No charge", "The molecule was neutral before it lost a positive H⁺."]], ok: "Yes. That is negative mode. The charged molecule is called an ion."},

  oneJar: {q: "The study had only one jar from Greece. Can we now say what all Greek honey looks like?", o: [["No. We need many jars from many places in Greece"], ["Yes. One jar is enough", "Imagine meeting one person from Greece. Do you now know them all?"], ["Yes, if the jar is big", "A bigger jar is still only one honey."]], ok: "Right. One jar gives us an idea. Many jars give us evidence."},
  needMore: {q: "The study had 28 Scottish honeys, but only one each from Greece, Spain, Italy and the Czech Republic. What can we conclude?", o: [["The method can show differences, but country fingerprints need many more samples"], ["We now know the fingerprint of every country", "One sample cannot show how much honey varies inside a country."], ["The method does not work", "It clearly separated spring, summer and heather honey. The limit here is the number of foreign samples."]], ok: "Yes. The scientists call their origin results preliminary. Saying what you do not know yet is part of good science."},
  dilution: {q: "The fake heather honey had high sugar and low plant compounds. Does that prove syrup was added?", o: [["No. It fits dilution, but other tests are needed to prove it"], ["Yes, it is certain", "Some real honeys are naturally milder. What else could give this pattern?"], ["No, because sugar is never in honey", "Honey is mostly sugar! The question is how strong the pattern is as proof."]], ok: "Exactly. The study says the same: the pattern fits dilution, but it is not proof of added syrup."}
};

/* Final quiz: one question from each pair, so every mission is covered */
var QUIZ = {
  j: [
    [{q: "Why does spring honey differ from summer honey?", o: [["Different flowers are open"], ["The bees change colour"], ["The hive is painted"]]}, {q: "What do bees collect from flowers?", o: [["Nectar and pollen"], ["Honey in jars"], ["Leaves"]]}],
    [{q: "What does “authentic” mean?", o: [["It is what the label says"], ["It is expensive"], ["It is very sweet"]]}, {q: "Bees fan their wings over the nectar. What does that do?", o: [["Dries it, so it turns into honey"], ["Makes it cold"], ["Adds colour"]]}],
    [{q: "Why do we take most of the sugar out of the sample?", o: [["It hides the tiny flower clues"], ["It tastes bad"], ["It is too heavy to lift"]]}, {q: "Which is a lab rule?", o: [["Never taste the samples"], ["Share your spoon"], ["Work without goggles"]]}],
    [{q: "What does the MS part of LC-MS do?", o: [["Weighs molecules"], ["Cooks the honey"], ["Takes photos of bees"]]}, {q: "What does the LC part of LC-MS do?", o: [["Separates a mixture"], ["Prints labels"], ["Grows flowers"]]}],
    [{q: "A honey's fingerprint does not fit its label. What should we do?", o: [["Do more tests and ask questions"], ["Call the police at once"], ["Eat the evidence"]]}, {q: "Which peaks were tall in heather honey?", o: [["The purple heather peaks"], ["The sugar peak only"], ["The spice peak"]]}]
  ],
  s: [
    [{q: "Which is the best control for location when you compare seasons?", o: [["Spring and summer honey from the same apiaries"], ["Spring honey from Spain, summer honey from Scotland"], ["Two jars from one shop"]]}, {q: "Phenolic compounds in honey come largely from…", o: [["nectar, pollen and plant chemistry"], ["the beehive paint"], ["enzymes in the jar lid"]]}],
    [{q: "“Blend of honeys from more than one country” is…", o: [["legal, if it is true"], ["always fraud"], ["a kind of syrup"]]}, {q: "Nectar changes as it becomes honey. What is one key change?", o: [["It loses most of its water"], ["It gains pollen only"], ["It turns into beeswax"]]}],
    [{q: "2.0 mL of extract is dried and dissolved again in 0.4 mL. How much stronger is it?", o: [["5 times"], ["0.8 times"], ["2.4 times"]]}, {q: "What is a blank used for?", o: [["Finding signals that did not come from the sample"], ["Making the honey sweeter"], ["Warming up the column"]]}],
    [{q: "What does ion mobility add to LC-MS?", o: [["Information about size and shape"], ["The colour of the ion"], ["The country of origin"]]}, {q: "A greasy molecule goes through a column with greasy beads. When does it come out?", o: [["Later than sugar"], ["Before sugar"], ["Never"]]}],
    [{q: "Why do scientists need many reference samples from one country?", o: [["Honey varies a lot within a country"], ["One jar is too heavy"], ["The machine only works with big numbers"]]}, {q: "Which markers were higher in Scottish heather honey in the study?", o: [["Abscisic acid and 3-phenyllactic acid"], ["Curcumin and fructose"], ["Caffeine and salt"]]}]
  ]
};

var STUDY_CARDS = [
  {pic: "cases", h: "Who did it?", t: "Dr Renata Garbellini Duft and Professor Jules Griffin developed this method at the Rowett Institute, University of Aberdeen. It was published in the journal Food Chemistry in 2026."},
  {pic: "hive", h: "What did they test?", t: "39 honeys. Most were Scottish: 11 spring, 12 summer and 5 heather. The rest were supermarket blends, honeys with added flavours, one labelled as from China, and one each from Greece, Spain, Italy and the Czech Republic."},
  {pic: "lcms", h: "How?", t: "They pulled plant compounds out of less than half a gram of honey. Then they measured each one in three ways: how long it takes to pass through a column, its size and shape, and its mass."},
  {pic: "meadow", h: "What did they find?", t: "Spring and summer honey from the same apiaries had different chemical patterns. Summer honey had more sebacic acid, gluconic acid and tricoumaroyl spermidine. Heather honey stood out from both. Blends had more sugar signal and less of some plant compounds."},
  {pic: "prep", h: "What don't we know yet?", t: "There were very few honeys from other countries, so the results about origin are a first look. More samples are needed before a test like this can prove where a honey is from."},
  {pic: "quiz", h: "What is made up in this game?", t: "The peak heights, the jars, the characters and the simple charts. Real fingerprints have thousands of signals. The idea and the named compounds come from the study."}
];

var TALK_TIPS = ["Do one mission in 5 to 10 minutes, or the whole case in about 40 minutes.", "Let everyone guess first. A wrong guess is good science, because it gives you something to find out.", "Bring in two honey jars and read the labels together. No tasting is needed. Honey is not suitable for babies under one year old."];
var TALK = [
  {q: "Why does it matter if a honey label is wrong?", ideas: ["Shoppers pay for something they did not get.", "Honest beekeepers lose sales to cheaper fakes.", "If one label is wrong, people may stop trusting other labels too."], more: "Which other foods might people fake, and why?"},
  {q: "A jar does not match its label. Does that prove someone cheated?", ideas: ["No. Jars can get mixed up by accident.", "The weather can change which flowers open, so honey varies from year to year.", "The test is a clue. People still need to check records and ask questions."], more: "What evidence would convince you?"},
  {q: "Is honey from another country worse than Scottish honey?", ideas: ["No. Greek, Chinese and Scottish honey can all be real and delicious.", "The problem is a false label, not the country.", "Different flowers simply give different honeys."], more: "Why might someone want to buy local honey?"},
  {q: "What would happen to the fingerprint if the heather stopped flowering?", ideas: ["Bees would visit other flowers, so the pattern would change.", "There might be no heather honey that year.", "Heat, drought and changes to the land can all affect flowers and bees."], more: "What could we do to help bees where we live?"},
  {q: "If you had this machine for a day, what would you test?", ideas: ["Think of foods with a special place or season, such as olive oil, tea or whisky.", "What would you compare it with? You need samples you can trust.", "How many samples would you need before you were sure?"], more: "How would you share what you found?"}
];
