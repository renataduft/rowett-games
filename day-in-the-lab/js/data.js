/* A Day in the Lab: all the words and numbers. Edit here; the game and the printable pack both read this file.
   j = Junior Scientist (primary, about 7 to 11). s = Senior Scientist (secondary, about 11 to 16).
   QUESTIONS: the first option is always the right one (the game shuffles them).
   A wrong option can carry its own hint: ["option text", "hint shown if picked"]. */

var LEVELS = {
  j: {name: "Junior Scientist", age: "Primary, about 7 to 11", blurb: "Hands-on missions with short words and lots of help."},
  s: {name: "Senior Scientist", age: "Secondary, about 11 to 16", blurb: "The same experiments with measurements, calculations and the reasons why."}
};

var MISSIONS = [
  {id: "chroma", time: "9:30", hour: 9, min: 30, name: "The mystery note", topic: "Chromatography", phases: ["Set up", "Run", "Read", "Think"],
   j: {blurb: "Split black ink into its secret colours and find out who wrote a note.", word: "Chromatography", def: "a way to separate a mixture. Water carries the colours up the paper, and some travel further than others."},
   s: {blurb: "Run a chromatogram, calculate an Rf value and identify a dye.", word: "Rf value", def: "distance moved by the spot ÷ distance moved by the solvent. It helps identify a substance."},
   why: "At the Rowett, scientists use chromatography machines to separate the many substances in food, blood and urine, so each one can be measured."},
  {id: "micro", time: "10:45", hour: 10, min: 45, name: "The tiny world", topic: "Microscopes and cells", phases: ["Set up", "Slide 1", "Slide 2", "Slide 3", "Think"],
   j: {blurb: "Focus the microscope and work out what is on three slides with no labels.", word: "Cell", def: "a tiny building block of living things. You are made of trillions of them."},
   s: {blurb: "Choose the right lens, identify cell structures and work out real sizes.", word: "Magnification", def: "how many times bigger the image is than the real object. Total = eyepiece lens × objective lens."},
   why: "Microscopes let scientists see how food and nutrients change cells, and look at the microbes that live in our gut."},
  {id: "titra", time: "13:00", hour: 13, min: 0, name: "Drop by drop", topic: "Titration", phases: ["Set up", "Add", "Read", "Think"],
   j: {blurb: "Count the drops until the colour changes and find the juice with the most acid.", word: "Neutralise", def: "to cancel out an acid by adding just enough alkali."},
   s: {blurb: "Titrate vinegar, reach a perfect end point and check what the label says.", word: "Titration", def: "adding a solution of known concentration, bit by bit, to find out the concentration of another."},
   why: "Food labs use titration to check that foods such as vinegar, juice and yoghurt have the right acidity. That affects taste and safety."},
  {id: "ph", time: "14:15", hour: 14, min: 15, name: "Cabbage chemistry", topic: "Acids, alkalis and pH", phases: ["Predict", "Test", "Think"],
   j: {blurb: "Use purple cabbage juice to discover acids and alkalis in the kitchen.", word: "Indicator", def: "something that changes colour to show if a liquid is an acid or an alkali."},
   s: {blurb: "Read pH from a colour chart and find out what one step on the scale really means.", word: "pH scale", def: "shows how acidic or alkaline a solution is. Each step down has 10 times more hydrogen ions (H⁺)."},
   why: "Your stomach is very acidic, but most of your small intestine is close to neutral. pH changes how food is digested and which microbes can grow."},
  {id: "dna", time: "15:30", hour: 15, min: 30, name: "Strawberry secrets", topic: "DNA extraction", phases: ["Extract", "Look", "Think"],
   j: {blurb: "Do the steps in the right order to pull real DNA out of a strawberry.", word: "DNA", def: "the instructions inside cells that help make every living thing what it is."},
   s: {blurb: "Extract DNA, explain why each step works and crack the base-pairing code.", word: "Base pairs", def: "the partners that join the two strands of DNA. A pairs with T, and C pairs with G."},
   why: "Scientists read DNA to find out which microbes live in our gut, and why people respond differently to the same food."}
];

/* Example Rf values for this pretend paper and solvent. Real values change with the paper, solvent and temperature. */
var DYES = {B: {name: "blue", col: "#1d6fd1", rf: 0.90}, Y: {name: "yellow", col: "#f0b400", rf: 0.70}, R: {name: "red", col: "#dc2f45", rf: 0.50}, P: {name: "purple", col: "#7b3fb5", rf: 0.30}};
var PENS = [
  {id: "A", owner: "Dougie", dyes: ["B", "R"], out: "It was Dougie! “It was a very wee oatcake,” he says."},
  {id: "B", owner: "Neepy", dyes: ["B", "Y", "P"], out: "It was Neepy! “I was testing it. For science!”"},
  {id: "C", owner: "Skye, the lab technician", dyes: ["Y", "R", "P"], out: "It was Skye, the lab technician! She has promised to bring a new packet."},
  {id: "D", owner: "Professor Ross", dyes: ["B", "Y", "R"], out: "It was Professor Ross! Even professors get hungry."}
];

/* Microscope slides. need = lowest objective lens that shows enough detail. */
var SLIDES = {
  onion: {name: "Onion skin", clue: "Looks like a brick wall. Long boxes with straight edges.", need: 10},
  cheek: {name: "Cheek cells", clue: "Looks like fried eggs. Soft, uneven shapes with a dark dot.", need: 10},
  yog: {name: "Yoghurt bacteria", clue: "Very tiny rods and dots in chains, even with the strongest lens.", need: 40,
    /* what the player is told when the picture is sharp but the lens is too weak */
    sharp: {4: "Sharp! You can see some clumps, but not what else is there. Something much smaller is hiding. Try ×10.", 10: "Sharp! Now there are tiny specks too, but they are too small to show their shape. You need ×40."}}
};

/* Junior titration: pretend drops, in proportion to typical amounts of acid. Real juices vary. */
var JUICES = [
  {id: "apple", name: "Apple juice", drops: 2, col: "#f3d98a"},
  {id: "orange", name: "Orange juice", drops: 5, col: "#ffc45c"},
  {id: "lemon", name: "Lemon juice", drops: 25, col: "#f7ec7d"}
];
/* Senior titration: 25.0 cm³ of vinegar (diluted 10 times) with 0.100 mol/dm³ sodium hydroxide. */
var TITRE = 20.8;

/* Cabbage tests */
var SAMPLES = {
  lemon: {name: "Lemon juice", ph: 2, fact: "Lemon juice contains citric acid. That is why it tastes so sour."},
  vinegar: {name: "Vinegar", ph: 3, fact: "Vinegar contains ethanoic acid, also called acetic acid."},
  fizzy: {name: "Fizzy water", ph: 5, fact: "The bubbles are carbon dioxide. Some of it reacts with the water to make a weak acid."},
  water: {name: "Pure water", ph: 7, fact: "Pure water is neutral. It is our control: it shows what the indicator looks like when nothing changes it."},
  bicarb: {name: "Bicarbonate of soda in water", ph: 8, fact: "Bicarbonate of soda is a weak alkali. It helps some cakes rise when it reacts with an acid."},
  magnesia: {name: "Milk of magnesia", ph: 10, fact: "This medicine is an alkali. It neutralises extra stomach acid."}
};
var PH_COL = {1: "#d3203f", 2: "#e23a68", 3: "#de4f8b", 4: "#c350a0", 5: "#a852ab", 6: "#8d50b2", 7: "#7449b0", 8: "#3f62c8", 9: "#2380c0", 10: "#1b9a9c", 11: "#2aa578", 12: "#4fae4c", 13: "#a0bd34", 14: "#e2c52a"};

/* DNA steps, in the right order */
var DNA_STEPS = [
  {id: "mash", name: "Mash the strawberry", done: "Squish! Mashing breaks the fruit apart so the next mixture can reach the cells.", early: ""},
  {id: "mix", name: "Add salt, water and washing-up liquid", done: "The washing-up liquid breaks open the cells, and the DNA floats out.", early: "Mash the strawberry first, so the soapy mixture can reach all the cells."},
  {id: "filter", name: "Pour it through a filter", done: "The lumps stay behind. The red liquid that drips through has the DNA in it.", early: "The DNA is still locked inside the cells. If you filter now, you will throw it away."},
  {id: "alcohol", name: "Slowly add ice-cold alcohol", done: "DNA does not dissolve in cold alcohol, so it clumps together where the two layers meet.", early: "Not yet. First we need a clear liquid with the DNA floating in it."},
  {id: "scoop", name: "Lift out the white strands", done: "Those white, stringy clumps are DNA, with some protein stuck to it.", early: "There is nothing to lift out yet. The DNA is too thin to see until it clumps together."}
];

var QUESTIONS = {
  /* ---- mission questions ---- */
  pencil: {q: "What should we use to draw the start line?", o: [["A pencil"], ["A black pen", "Pen ink would dissolve and run up the paper too. Then we would not know which colours came from our dots."], ["A felt-tip", "Felt-tip ink would dissolve and run too. We need something that stays still."]], ok: "Yes! Pencil does not dissolve in water, so the line stays where it is."},
  bestDissolve: {q: "Why do some colours travel further up the paper?", o: [["They dissolve well in water and stick less to the paper"], ["They are brighter", "How bright a colour looks does not change how far it goes."], ["They were put on first", "All the dots started at the same time on the same line."]], ok: "Exactly. Each colour moves in its own way, so the mixture splits up."},
  blackInk: {q: "So what is black ink?", o: [["A mixture of colours"], ["One single colour", "Look at the paper again. Each black dot split into two or three colours."], ["Burnt paper", "Not this time! Look at what came out of each black dot."]], ok: "Right! A mixture can often be separated again. That is what chromatography does."},
  phases: {q: "In this experiment, what are the two phases?", o: [["Mobile phase: water. Stationary phase: paper."], ["Mobile phase: paper. Stationary phase: water.", "Mobile means it moves. Which one moved, the water or the paper?"], ["Mobile phase: ink. Stationary phase: pencil line.", "The ink is the sample. What carries it, and what does it travel through?"]], ok: "Yes. The water moves and carries the dyes. The paper stays still."},
  whyFar: {q: "Blue travelled furthest. What does that tell you?", o: [["It is more soluble in the water and less attracted to the paper"], ["It is more attracted to the paper", "A strong attraction to the paper would hold it back near the start line."], ["Its molecules must be the heaviest", "Paper chromatography does not simply sort by mass. Think about the pull of the water and the pull of the paper."]], ok: "Spot on. Every dye shares its time between the two phases, and that sets its speed."},
  lcms: {q: "A coloured spot is easy to see. How could a lab detect separated substances that have no colour?", o: [["Use a detector, such as a mass spectrometer"], ["It is impossible", "Scientists do this every day. They use instruments that can detect what our eyes cannot."], ["Colour them in with a pen", "Then you would only detect the pen!"]], ok: "Yes! In LC-MS, liquid chromatography separates the substances and a mass spectrometer measures their mass-to-charge ratio."},

  firstLens: {q: "Which lens should we start with?", o: [["The weakest one (×4)"], ["The strongest one (×40)", "The strongest lens shows such a tiny area that it is hard to find anything. It can also bump into the slide."], ["It does not matter", "It does! Start where you can see the biggest area."]], ok: "Yes. The weakest lens shows the biggest area, so it is easier to find what you want."},
  totalMag: {q: "The eyepiece is ×10 and the objective lens is ×40. What is the total magnification?", o: [["×400"], ["×50", "That is 10 + 40. The two lenses multiply each other."], ["×4,000", "Check your zeros: 10 × 40."]], ok: "Correct: 10 × 40 = 400. The image is 400 times bigger than the real thing."},
  cellBlocks: {q: "What did all three slides have in common?", o: [["They were all made of cells"], ["They were all plants", "Onion is a plant, but you are not, and bacteria are not plants either."], ["They were all the same size", "Remember how tiny the bacteria were next to the others."]], ok: "Yes! All living things are made of cells. Bacteria are just one cell each."},
  whyBrick: {q: "Why do onion cells have straight, stiff edges?", o: [["Plant cells have a strong cell wall"], ["Onions are cut with a knife", "The knife does not shape the cells. They grow like this."], ["They are frozen", "They are not frozen. Think about what holds a plant up."]], ok: "Right. The cell wall helps to hold a plant up. Animal cells do not have one."},
  noChloro: {q: "Onion skin cells are plant cells, but they have no chloroplasts. Why?", o: [["The bulb grows underground, so it does not photosynthesise"], ["Only animals have chloroplasts", "It is the other way round: chloroplasts are found in plants and algae."], ["They fell out when we cut the onion", "They were never there. Think about where an onion bulb grows."]], ok: "Yes. Chloroplasts are for photosynthesis, which needs light."},
  cheekSize: {q: "At ×400 the field of view is 450 µm wide. About 7 cheek cells would fit across it. How wide is one cell?", o: [["About 64 µm"], ["About 3,150 µm", "You multiplied. If 7 cells share 450 µm, each one gets a part of it."], ["About 443 µm", "You subtracted. Share the width equally between the cells."]], ok: "450 ÷ 7 = 64 µm, about the width of a fine human hair."},
  bactSize: {q: "One rod-shaped bacterium looks 1.2 mm long at ×400. What is its real length?", o: [["3 µm"], ["480 µm", "Real size = image size ÷ magnification. You multiplied."], ["0.3 µm", "Nearly! 1.2 mm is 1,200 µm. Now divide by 400."]], ok: "1.2 mm = 1,200 µm, and 1,200 ÷ 400 = 3 µm."},
  noNucleus: {q: "Which structure do onion and cheek cells have that bacteria do not?", o: [["A nucleus"], ["DNA", "Bacteria do have DNA. It is just not kept inside a nucleus."], ["A cell membrane", "All three have a cell membrane."]], ok: "Yes. Onion and cheek cells are eukaryotic. Bacteria are prokaryotic: their DNA sits free in the cytoplasm."},

  mostAcid: {q: "Which juice had the most acid?", o: [["Lemon juice"], ["Orange juice", "Look at the drops. Which juice needed the most alkali to cancel its acid?"], ["Apple juice", "Apple juice needed the fewest drops, so it had the least acid."]], ok: "Yes! More acid needs more drops of alkali."},
  fairTest: {q: "We used the same amount of each juice. Why?", o: [["To make it a fair test"], ["To make it taste better", "We never taste things in a lab! Think about comparing the juices."], ["To fill the flask", "The flask was never full. Think about comparing the juices."]], ok: "Exactly. If one flask had more juice, it would need more drops anyway."},
  whatHappens: {q: "What did the alkali do to the acid?", o: [["It neutralised it"], ["It froze it", "Nothing got cold enough to freeze. The two liquids reacted."], ["It made it more sour", "The other way round: there was less and less acid as we added drops."]], ok: "Yes. When just enough alkali is added, the acid is cancelled out. That is neutralisation."},
  meniscus: {q: "Practise first. What does this burette read?", o: [["13.40 cm³"], ["14.60 cm³", "Careful: a burette is numbered from the top down. Count down from 13."], ["13.04 cm³", "Each small line is 0.10 cm³. The liquid is four lines below 13."]], ok: "Yes. Read the bottom of the curve (the meniscus) at eye level."},
  molesNaOH: {q: "We used {v} cm³ of 0.100 mol/dm³ sodium hydroxide. How many moles is that?", o: [["0.00208 mol"], ["2.08 mol", "Change cm³ to dm³ first: divide the volume by 1,000."], ["0.208 mol", "Change cm³ to dm³ first: divide the volume by 1,000."]], ok: "0.100 × 20.8 ÷ 1,000 = 0.00208 mol."},
  concAcid: {q: "The acid and alkali react 1:1, so the flask held 0.00208 mol of acid in 25.0 cm³. What is its concentration?", o: [["0.0832 mol/dm³"], ["0.000052 mol/dm³", "Concentration = moles ÷ volume. You multiplied."], ["0.100 mol/dm³", "That is the concentration of the alkali."]], ok: "0.00208 ÷ 0.0250 = 0.0832 mol/dm³ of ethanoic acid."},
  original: {q: "We diluted the vinegar 10 times before we started. So the vinegar in the bottle is…", o: [["0.832 mol/dm³"], ["0.00832 mol/dm³", "The bottle is stronger than our diluted sample, not weaker."], ["0.0832 mol/dm³", "That is the diluted sample. The bottle was 10 times stronger."]], ok: "0.832 mol/dm³ × 60 g/mol = 50 g in every dm³, or 5 g in 100 cm³. The label says 5% acidity, so it is right!"},
  concordant: {q: "Why do we repeat the titration?", o: [["To get results that agree closely, then take a mean"], ["To use up the vinegar", "Wasting chemicals is never the aim!"], ["To make the acid stronger", "Repeating does not change the vinegar. It changes how sure we are."]], ok: "Yes. Results within 0.10 cm³ of each other are called concordant."},

  mystery: {q: "Neepy found a cup with no label. The cabbage juice turned it pink. What do we know?", o: [["It is an acid"], ["It is an alkali", "Alkalis turned the juice blue or green."], ["It is pure water", "Water left the juice purple."]], ok: "Yes! But we still do not know which acid. That is why labels matter, and why we never taste things in a lab."},
  backPurple: {q: "We have a pink cup of vinegar and cabbage juice. How can we turn it purple again?", o: [["Slowly add a little bicarbonate of soda"], ["Add more vinegar", "That adds more acid, so it stays pink."], ["Wait until tomorrow", "Waiting will not remove the acid."]], ok: "Yes! The alkali cancels the acid, and you get lots of fizz too. The bubbles are carbon dioxide."},
  tenTimes: {q: "Solution A has pH 3 and solution B has pH 5. How do their H⁺ concentrations compare?", o: [["A has 100 times more H⁺ than B"], ["A has 2 times more H⁺ than B", "Each pH step is a factor of 10, and there are two steps."], ["B has 100 times more H⁺ than A", "Lower pH means more H⁺, not less."]], ok: "Two steps on the scale: 10 × 10 = 100 times more."},
  probe: {q: "Which gives a more precise result: cabbage juice or a pH meter?", o: [["A pH meter, because it gives a number to 1 or 2 decimal places"], ["Cabbage juice, because it is natural", "Natural does not mean precise. How exactly can you read a colour?"], ["They are the same", "Two people can read the same colour differently. A calibrated meter gives a number."]], ok: "Yes. Colours are quick and cheap, but people see and match them differently."},
  dilute: {q: "You add water to lemon juice, again and again. What happens to its pH?", o: [["It rises towards 7"], ["It falls towards 0", "Water makes the acid more dilute, so there are fewer H⁺ in each drop."], ["It goes up to 14", "Adding water can never make an acid turn into an alkali."]], ok: "Yes. It gets closer and closer to 7, but water alone never makes it alkaline."},

  dnaWhat: {q: "What does DNA do?", o: [["It carries the instructions for a living thing"], ["It makes strawberries sweet", "Sugar makes them sweet. DNA has the instructions for making the whole plant."], ["It keeps food fresh", "Not this one. Think about what makes a strawberry a strawberry."]], ok: "Yes. Your DNA helps to make you who you are."},
  dnaWhere: {q: "Where else could you find DNA?", o: [["In all living things, including you"], ["Only in strawberries", "Strawberries are easy to use, but they are not the only ones."], ["Only in people", "We just found it in a fruit!"]], ok: "Yes: in you, in bananas, in bees and in bacteria. You eat DNA every day!"},
  whySoap: {q: "Why does washing-up liquid release the DNA?", o: [["It breaks up the fatty membranes around the cell and nucleus"], ["It cuts the DNA into bases", "The strands stay long. Think about what washing-up liquid does to grease."], ["It makes the DNA clean and white", "It is not about cleaning. Think about what the cell membrane is made of."]], ok: "Yes. Membranes are made of fatty molecules (lipids), and detergents break up fats."},
  whySalt: {q: "And what does the salt do?", o: [["Its positive ions shield the negative charges on DNA, so strands can clump"], ["It adds flavour", "Nobody is eating this one! DNA has a negative charge. What does salt have?"], ["It kills the DNA", "DNA is a molecule, so it is not alive."]], ok: "Right. DNA strands are negatively charged and push each other apart. Sodium ions (Na⁺) reduce that push."},
  whyAlcohol: {q: "Why does DNA appear when we add cold alcohol?", o: [["DNA is not soluble in alcohol, so it comes out of solution"], ["Alcohol makes new DNA", "No new DNA is made. It was already there, dissolved in the water."], ["The alcohol dyes it white", "Alcohol has no colour. The DNA was dissolved, and now it is not."]], ok: "Yes. It precipitates: it changes from dissolved to solid strands."},
  whyStrawb: {q: "Garden strawberries are octoploid. What does that mean?", o: [["Their cells have 8 sets of chromosomes"], ["They have 8 chromosomes", "It is about sets. Humans have 2 sets, with 23 chromosomes in each."], ["They have 8 seeds", "Count again: a strawberry has far more than that!"]], ok: "Yes. Eight sets in each cell gives lots of DNA to collect. Your body cells have two sets."},
  percent: {q: "In a piece of DNA, 20% of the bases are A. How much is C?", o: [["30%"], ["20%", "T is 20%, because it pairs with A. What is left for C and G?"], ["60%", "C and G share that 60% equally."]], ok: "A and T are 20% each, which leaves 60%. C and G share it: 30% each."}
};

/* Final quiz: one question from each pair, so every mission is covered */
var QUIZ = {
  j: [
    [{q: "What does chromatography do?", o: [["Separates a mixture"], ["Makes things bigger"], ["Measures the temperature"]]}, {q: "Two pens make the same pattern of colours. What might that tell us?", o: [["The ink could be the same"], ["The pens are the same size"], ["The paper is wet"]]}],
    [{q: "What are all living things made of?", o: [["Cells"], ["Bricks"], ["Bacteria"]]}, {q: "Your picture in the microscope is blurry. What do you do?", o: [["Turn the focus slowly"], ["Shake the slide"], ["Always pick the strongest lens"]]}],
    [{q: "Juice A needs 4 drops of alkali. Juice B needs 12. Which has more acid?", o: [["Juice B"], ["Juice A"], ["They are the same"]]}, {q: "Why add the last drops one at a time?", o: [["So we do not go past the colour change"], ["Because drops are heavy"], ["To make more juice"]]}],
    [{q: "Purple cabbage juice turns pink. What did you add?", o: [["An acid"], ["An alkali"], ["Pure water"]]}, {q: "Which of these is an alkali?", o: [["Bicarbonate of soda in water"], ["Lemon juice"], ["Vinegar"]]}],
    [{q: "What did the washing-up liquid do to the strawberry cells?", o: [["Broke them open"], ["Froze them"], ["Made them grow"]]}, {q: "Who has DNA?", o: [["All living things"], ["Only people"], ["Only strawberries"]]}]
  ],
  s: [
    [{q: "A spot moves 4.0 cm. The solvent moves 8.0 cm. What is the Rf value?", o: [["0.50"], ["2.0"], ["4.0"]]}, {q: "Why must the start line be above the solvent at the beginning?", o: [["So the samples do not dissolve into the beaker"], ["So the paper stays white"], ["So the solvent moves faster"]]}],
    [{q: "A cell is 50 µm wide. How wide is its image at ×100?", o: [["5 mm"], ["0.5 mm"], ["50 mm"]]}, {q: "Which is found in onion cells but not in cheek cells?", o: [["A cell wall"], ["A nucleus"], ["A cell membrane"]]}],
    [{q: "Two titres are 18.20 and 18.30 cm³. What is the mean?", o: [["18.25 cm³"], ["18.30 cm³"], ["36.50 cm³"]]}, {q: "In this titration with phenolphthalein, what is the end point?", o: [["The first pale pink that stays"], ["The darkest pink you can get"], ["The first bubble"]]}],
    [{q: "pH goes from 6 to 3. How has the H⁺ concentration changed?", o: [["1,000 times higher"], ["3 times higher"], ["1,000 times lower"]]}, {q: "Which pH could be a weakly alkaline solution?", o: [["8"], ["7"], ["3"]]}],
    [{q: "One strand reads A T G C. What is its partner?", o: [["T A C G"], ["A T G C"], ["G C A T"]]}, {q: "Why does DNA appear as white strands in cold alcohol?", o: [["It is not soluble in alcohol"], ["It reacts to make a white dye"], ["It freezes into ice"]]}]
  ]
};

var TALK_TIPS = ["Do one mission in 5 to 10 minutes, or the whole day in about 45 minutes.", "Let everyone predict first. A wrong prediction is good science, because it gives you something to find out.", "Follow up with a real experiment from the printable pack."];
var TALK = [
  {q: "Dougie got it wrong the first time and tried again. Is that bad science?", ideas: ["No. Scientists make mistakes all the time and learn from them.", "Repeating an experiment shows if a result can be trusted.", "Writing down what went wrong helps the next person."], more: "When did you learn something from a mistake?"},
  {q: "A pen matches the mystery note. Does that prove who wrote it?", ideas: ["It shows the ink is the same. It does not show who held the pen.", "Many people own the same kind of pen.", "Good detectives and good scientists look for more than one kind of evidence."], more: "What other evidence would you look for?"},
  {q: "Why do we never taste or smell things closely in a lab?", ideas: ["A clear liquid could be water, vinegar or something harmful.", "Tests such as indicators tell us more, and they are safer.", "Even food is not safe to eat once it has been in a lab."], more: "What other safety rules can you spot in the game?"},
  {q: "Would you want to know what your DNA says about your health?", ideas: ["It could help some people to take care of their health early.", "Some people would rather not know, and that is fine.", "Food, sleep, activity and where we live matter too, not only our genes."], more: "Who should be allowed to see that information?"},
  {q: "What would you investigate if you had this lab for a day?", ideas: ["Start with something you wonder about in your own kitchen or garden.", "Turn it into a question that you can test.", "Decide what you will change, what you will measure and what you will keep the same."], more: "How would you share what you found?"}
];
