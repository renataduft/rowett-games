/* Wiggly Fats: every word and number. Change the content here. In each question the first answer is the right one; the game shuffles them.
   A line is [who_pose, words]. The first letter of its name is the level: e, m or s. */
var LEVELS = {
  e: {name: "Wiggle Explorer", age: "Ages 7 to 10", blurb: "Sort straight and wiggly fats, melt butter and find them in food."},
  m: {name: "Wiggle Builder", age: "Ages 11 to 14", blurb: "Build your own fats, race them to melt and try some kitchen swaps."},
  s: {name: "Lipid Scientist", age: "Ages 15 to adult", blurb: "Double bonds, cis and trans, membranes and real trials. Good for university students too."}
};

var ROOMS = [
  {id: "shape", topic: "The shape of fats", e: "Straight or wiggly?", m: "Build a fat", s: "Crack the code",
    learn: {e: "Some fats are straight and some are wiggly. The proper names are saturated and unsaturated.",
      m: "A double bond makes a bend. No double bond is saturated, one is monounsaturated, and two or more is polyunsaturated.",
      s: "The code 18:2 n-6 means 18 carbons, two double bonds, and the first one six carbons from the tail end."}},
  {id: "melt", topic: "Solid or runny", e: "Melt it!", m: "The melting race", s: "Cis or trans?",
    learn: {e: "Straight fats stack up and stay solid. Wiggly fats cannot stack, so they are runny.",
      m: "More bends make it harder to pack together, so the fat melts at a lower temperature.",
      s: "A cis double bond bends the chain. A trans double bond keeps it nearly straight, so it packs well and melts at a higher temperature."}},
  {id: "food", topic: "Fats in food", e: "Food detective", m: "Guess the mix", s: "The saturated fat trials",
    learn: {e: "Every food with fat has a mix. Oils, nuts and oily fish have lots of wiggly fats.",
      m: "Foods contain a mix of fats. Coconut oil comes from a plant, but most of its fat is saturated.",
      s: "Eating less saturated fat for two years or more lowered cardiovascular events by about 17%. No clear effect on deaths was seen."}},
  {id: "swap", topic: "In the kitchen", m: "Kitchen swaps",
    learn: {m: "Small swaps change the mix of fats. No food is bad. What you eat most often matters most."}},
  {id: "body", topic: "Fats in your body", e: "Fat has a job", m: "Fishy membranes", s: "The membrane lab",
    learn: {e: "Your body needs some fat. It stores energy, keeps you warm, carries vitamins and builds cells.",
      m: "Every cell has a thin membrane made of fats. Wiggly tails keep it bendy, even in the cold.",
      s: "Cells can change how unsaturated their membrane lipids are, to keep the membrane working when the temperature changes."}},
  {id: "blood", topic: "Exercise and lipids", s: "The training study",
    learn: {s: "After 16 weeks of training, the types of lipid in blood and fat tissue had changed, without a set diet. Blood and tissue did not always change in the same way."}}
];

/* total fat and saturated fat, g in 100 g: CoFID 2021, read at patient.info */
var FOODS = {
  butter: {name: "Butter", fat: 82, sat: 52},
  coconut: {name: "Coconut oil", fat: 100, sat: 87},
  lard: {name: "Lard", fat: 99, sat: 40},
  olive: {name: "Olive oil", fat: 100, sat: 14},
  sunflower: {name: "Sunflower oil", fat: 100, sat: 12},
  rapeseed: {name: "Rapeseed oil", fat: 100, sat: 6.6},
  walnut: {name: "Walnuts", fat: 69, sat: 7.5},
  salmon: {name: "Grilled salmon", fat: 14, sat: 2.6}
};
function share(id){ return Math.round(FOODS[id].sat / FOODS[id].fat * 100); }   /* % of the fat that is saturated */

/* double bonds counted from the head (carbon 1). mp = melting point in °C */
var FATTY = [
  {id: "stearic", name: "Stearic acid", code: "18:0", bonds: [], mp: 69.6, kind: "saturated"},
  {id: "oleic", name: "Oleic acid", code: "18:1 n-9", bonds: [9], mp: 13.4, kind: "monounsaturated"},
  {id: "linoleic", name: "Linoleic acid", code: "18:2 n-6", bonds: [9, 12], mp: -5, kind: "polyunsaturated"},
  {id: "ala", name: "Alpha-linolenic acid", code: "18:3 n-3", bonds: [9, 12, 15], mp: -11, kind: "polyunsaturated"}
];

var SORT = [   /* Explorer, room 1 */
  {b: [], say: "This one is straight. It has tiny zigzags, but no big bend."},
  {b: [6], say: "This one has a bend in the middle."},
  {b: [5, 8], say: "This one has two bends. Very wiggly!"},
  {b: [], say: "Straight again! It would fit in a neat pile."},
  {b: [4, 7, 10], say: "Three bends! This one is the wiggliest."},
  {b: [], say: "No big bends at all, so it is straight."}
];
var PLACES = [   /* Explorer, room 2 */
  {id: "fridge", name: "Fridge", t: 4, butter: "hard", oil: "thick", say: "In the fridge, the butter is hard. The olive oil goes cloudy and thick."},
  {id: "table", name: "Kitchen table", t: 20, butter: "soft", oil: "runny", say: "On the table, the butter goes soft, but it keeps its shape. The oil is runny."},
  {id: "pan", name: "Warm pan", t: 60, butter: "runny", oil: "runny", say: "In a warm pan, the butter melts! Heat makes the straight fats jiggle apart."}
];
var PAIRS = [   /* Explorer, room 3: the first one has more wiggly fats */
  {a: ["olive", "butter"], ok: "Yes! Olive oil is runny, and that is a good clue."},
  {a: ["salmon", "lard"], ok: "Yes! Salmon is an oily fish. Most of its fats are wiggly."},
  {a: ["rapeseed", "coconut"], ok: "Yes! Coconut oil comes from a plant, but it is full of straight fats. Tricky!"},
  {a: ["walnut", "butter"], ok: "Yes! Walnuts are crunchy, but the fat inside them is very wiggly."}
];
var CLAIMS = [   /* Explorer, room 5 */
  {pic: "energy", t: "Can fat store energy for later?", yes: true, say: "Yes! Fat is like a battery for your body."},
  {pic: "warm", t: "Can fat help to keep you warm?", yes: true, say: "Yes! It works a bit like a cosy coat under your skin."},
  {pic: "ghost", t: "Can fat make you invisible?", yes: false, say: "No! That would be fun, but it is not real."},
  {pic: "vitamins", t: "Can fat help you use vitamins from food?", yes: true, say: "Yes! Vitamins A, D, E and K need some fat to get into your body."},
  {pic: "cell", t: "Can fat help to build your cells?", yes: true, say: "Yes! Every tiny cell in you has a thin skin made of fats. It is called a membrane."},
  {pic: "bone", t: "Is fat only good for storing energy?", yes: false, say: "No, it has lots of jobs! Your brain needs fats too."}
];

var ORDERS = [   /* Builder, room 1 */
  {b: [], t: "Order one: a saturated fat. It has no double bonds.", ok: "It is straight! Saturated means full. It is full of hydrogen.", hint: "A saturated fat has no double bonds. Take them all away."},
  {b: [9], t: "Order two: a monounsaturated fat. Mono means one. Put the double bond at number 9.", ok: "One bend! This is oleic acid, the main fat in olive oil.", hint: "You need one double bond only, at number 9."},
  {b: [9, 12], t: "Order three: a polyunsaturated fat. Poly means many. Use numbers 9 and 12.", ok: "Two bends! This is linoleic acid. There is a lot of it in sunflower oil.", hint: "You need two double bonds, at numbers 9 and 12."},
  {b: [9, 12, 15], t: "Last order: an omega-3 fat. Count from the tail. The first double bond must be three steps in.", ok: "Three bends! Omega-3 means that the first double bond is three steps from the tail. Walnuts and rapeseed oil have this one.", hint: "Keep 9 and 12, and add the one that is nearest to the tail."}
];
var RACE = [   /* Builder, room 2 */
  {t: "Mission one: make all four fats solid.", test: function(T){ return T < -11; }, ok: "So cold! Even the wiggliest fat is solid now. That is as cold as a freezer.", hint: "Go colder! The fat with three bends is still runny."},
  {t: "Mission two: make a warm kitchen. Only the straight fat should be solid.", test: function(T){ return T >= 14 && T < 69; }, ok: "At room temperature, the straight fat is solid and the others are runny. Think of butter and oil!", hint: "Look at the jars. Only the first one should be a solid block."},
  {t: "Mission three: melt them all.", test: function(T){ return T >= 70; }, ok: "The straight fat needed nearly 70 degrees! Its chains pack tightly, so it takes more heat to pull them apart.", hint: "The straight fat is still solid. Turn up the heat!"}
];
var GUESS = [   /* Builder, room 3 */
  {id: "butter", say: "Butter is about two thirds saturated. The rest is mostly wiggly fats."},
  {id: "olive", say: "Only about one seventh is saturated. Most of the fat in olive oil has one bend."},
  {id: "coconut", say: "Surprise! It comes from a plant, but nearly nine tenths of the fat is saturated."},
  {id: "lard", say: "Did you guess higher? Less than half of the fat in lard is saturated. Real foods are always a mix."}
];
var SWAPS = [   /* Builder, room 4. The first option adds the most unsaturated fat in place of saturated fat. */
  {pic: "egg", q: "I am frying an egg, and I use butter. What could I try?", o: [["Rapeseed oil"], ["Coconut oil", "Coconut oil has even more saturated fat than butter."], ["Lard", "Lard has a bit less than butter, but there is a better swap here."]], ok: "Yes! Two teaspoons of butter have about 5 grams of saturated fat. The same weight of rapeseed oil has less than 1 gram."},
  {pic: "toast", q: "I want something tasty on my toast. Which one has the most wiggly fats?", o: [["Mashed avocado"], ["Butter", "Butter is lovely sometimes, but most of its fat is straight."], ["Cream cheese", "Cheese and cream have more straight fats."]], ok: "Yes! Most of the fat in avocado has one bend. A spread made from olive oil works too."},
  {pic: "dinner", after: "fish", q: "It is dinner time. Which one gives us omega-3?", o: [["Salmon or mackerel"], ["Sausages", "Sausages have more saturated fat, and hardly any omega-3."], ["A cheese toastie", "Yummy, but not a good place to find omega-3."]], ok: "Yes! Try to eat fish twice a week, and make one of them an oily fish. Walnuts and rapeseed oil have a plant omega-3."},
  {pic: "snack", q: "I need a snack for my walk. Which one swaps straight fats for wiggly ones?", o: [["A small handful of plain nuts"], ["A pastry", "Pastry is often made with butter or palm oil."], ["A chocolate bar", "Chocolate has more straight fats. Keep it for a treat."]], ok: "Yes! Nuts also give you fibre and protein. Seeds are a good choice if somebody has a nut allergy."},
  {pic: "treat", q: "It is a birthday, and there is butter cake! What should we do?", o: [["Enjoy it! It is a treat"], ["Throw it away", "Oh no, please do not! No food is bad."], ["Feel guilty", "Never! Food is for enjoying too."]], ok: "Hooray for cake! What you eat most days matters much more than one party."}
];
var SEAS = [   /* Builder and Scientist, membrane: a simple model */
  {name: "Warm sea", t: 28}, {name: "Cool sea", t: 14}, {name: "Icy sea", t: 2}
];

/* words to know, shown before each room and in the word list. pic = a drawing in wordPic (js/art.js); who = the speaker, Neepy if left out */
var WORDS = {
  e: {
    shape: [
      {w: "Fat", pic: "fat", t: "Fat is a part of many foods. Butter and oil are nearly all fat."},
      {w: "Molecule", pic: "molecule", who: "dougie_explain", t: "A molecule is a very, very tiny piece of something. Fat molecules have long chains."}],
    melt: [
      {w: "Solid and liquid", pic: "solid", t: "A solid keeps its shape, like a brick. A liquid flows, like water."},
      {w: "Melt", pic: "melt", t: "When a solid gets warm and turns into a liquid, it melts. Think of an ice lolly!"}],
    food: [
      {w: "Oily fish", pic: "oily", t: "Oily fish have more fat than other fish. Salmon, sardines and mackerel are oily fish."},
      {w: "Lard", pic: "lard", t: "Lard is a fat that comes from pigs. Some people cook with it."}],
    body: [
      {w: "Cell", pic: "cells", who: "dougie_wave", t: "Your body is made of cells. They are tiny living parts, much too small to see."},
      {w: "Vitamin", pic: "vitamin", t: "Vitamins are in your food. Your body needs a tiny bit of each one to stay well."}]
  },
  m: {
    shape: [
      {w: "Atom", pic: "atom", who: "dougie_explain", t: "Atoms are the tiny parts that everything is made of. Fats are made of carbon, hydrogen and oxygen atoms."},
      {w: "Double bond", pic: "bond", who: "dougie_idea", t: "A bond holds two atoms together. A double bond has two links. In natural oils, it makes the chain bend."},
      {w: "Saturated and unsaturated", pic: "satunsat", t: "A saturated fat has no double bonds in its tail. An unsaturated fat has one or more."}],
    melt: [
      {w: "Melting point", pic: "mp", who: "dougie_think", t: "The melting point is the temperature where a solid turns into a liquid. For ice, it is zero degrees."}],
    food: [
      {w: "Saturates", pic: "label", t: "Saturates means saturated fat. Look for this word on a food label, just under fat."}],
    swap: [
      {w: "Cholesterol", pic: "vessel", who: "dougie_explain", t: "Cholesterol is a waxy fat in your blood. Your body makes it, and your cells need some. But too much can slowly build up inside the blood vessels."},
      {w: "Omega-3", pic: "omega", t: "Omega-3 is a family of wiggly fats. Your body needs some, and you get it from food."}],
    body: [
      {w: "Cell", pic: "cells", who: "dougie_wave", t: "All living things are made of cells. You have trillions of them, so tiny that you need a microscope to see them."},
      {w: "Membrane", pic: "memb", who: "dougie_present", t: "A membrane is the thin skin around a cell. It has two layers of fats, and it controls what goes in and out."}]
  },
  s: {
    shape: [
      {w: "Fatty acid", pic: "acid", who: "dougie_explain", t: "A fatty acid is a chain of carbon atoms with an acid group at the head. The tail end is called the methyl end."},
      {w: "Enzyme", pic: "enzyme", who: "dougie_idea", t: "Enzymes are proteins that speed up chemical reactions. Desaturases are enzymes that add double bonds to fatty acids."},
      {w: "Essential fatty acid", pic: "essential", t: "Essential means that the body needs it but cannot make it, so it must come from food."}],
    melt: [
      {w: "Cis and trans", pic: "cistrans", t: "At a double bond, the chain can go on along the same side, called cis, or on opposite sides, called trans."},
      {w: "LDL and HDL cholesterol", pic: "ldl", who: "dougie_explain", t: "Cholesterol travels in the blood inside particles. High LDL cholesterol raises the risk of heart disease. HDL carries cholesterol back to the liver."},
      {w: "Cholesterol ratio", pic: "ratio", who: "dougie_think", t: "The cholesterol ratio is total cholesterol divided by HDL cholesterol. A lower ratio means a lower risk."}],
    food: [
      {w: "Randomised trial", pic: "trial", who: "dougie_explain", t: "In a randomised trial, chance decides who goes into each group. This helps to make the groups alike at the start."},
      {w: "Cardiovascular event", pic: "heart", who: "dougie_think", t: "A cardiovascular event is a sudden problem of the heart or blood vessels, such as a heart attack or a stroke."},
      {w: "Risk ratio", pic: "rr", t: "A risk ratio compares the risk in two groups. One means the same risk. Below one means a lower risk in the group that tried something new, such as a new diet."},
      {w: "Confidence interval", pic: "ci", who: "dougie_idea", t: "A confidence interval is a range of values that fit well with the data. A narrow range means a more precise result."}],
    body: [
      {w: "Phospholipid", pic: "phospho", who: "dougie_explain", t: "A phospholipid has a head that mixes with water, and two fatty acid tails that do not. Membranes have two layers of them."},
      {w: "Membrane fluidity", pic: "fluidity", who: "dougie_idea", t: "Fluidity means how easily the lipids move about in the membrane. The proteins in it need the right fluidity to work well."}],
    blood: [
      {w: "Lipidomics", pic: "omics", who: "dougie_present", t: "Lipidomics means measuring hundreds of different lipids in the same sample."},
      {w: "Chromatography and mass spectrometry", pic: "lcms", who: "dougie_explain", t: "Chromatography separates the lipids. Then mass spectrometry measures their mass, to find out which ones they are."},
      {w: "Blood plasma", pic: "plasma", who: "dougie_think", t: "Plasma is the yellow liquid part of blood, without the cells. It carries lipids around the body."},
      {w: "Fat tissue", pic: "tissue", who: "dougie_explain", t: "Fat tissue is made of cells that store fat. It also sends signals to the rest of the body."}]
  }
};

var QUESTIONS = {
  e_names: {q: "What do scientists call the straight fats?", o: [["Saturated fats"], ["Unsaturated fats", "The letters U and N come before the wiggly ones."], ["Ruler fats", "Good name, but no!"]], ok: "Yes! Straight fats are saturated. Wiggly fats are unsaturated."},
  e_why: {q: "Why is olive oil runny?", o: [["Its wiggly fats cannot stack up"], ["It has water in it", "There is no water in olive oil. Think about the shapes."], ["It is always hot", "It was runny on the table too."]], ok: "Yes! The bends get in the way, so the fats slide past each other."},
  e_mix: {q: "Does butter have any wiggly fats?", o: [["Yes, some. Every fatty food is a mix"], ["No, none at all", "Look at the bars again. Butter has some wiggly ones."]], ok: "Yes! About 6 parts in every 10 are straight, and the rest are mostly wiggly."},
  m_hyd: {q: "Each double bond changes the number of hydrogen atoms. How?", o: [["It takes two away"], ["It adds two", "Look at the counter. Did it go up or down?"], ["Nothing changes", "Watch the hydrogen counter when you add a double bond."]], ok: "Yes! With fewer hydrogens the fat is not full, so we call it unsaturated."},
  m_first: {q: "You put all four fats in the freezer, then let them warm up. Which one melts first?", o: [["The one with three bends"], ["The straight one", "The straight one was the last to melt."], ["They all melt together", "Look at the melting temperatures under the jars."]], ok: "Yes! It has the most bends, so it is the hardest to pack."},
  m_coco: {q: "Coconut oil is solid on a cool day. Why?", o: [["Most of its fat is saturated"], ["It has bits of coconut in it", "The oil has no bits. Think about the shape of its fats."], ["All plant oils are solid", "Olive and sunflower oil are runny."]], ok: "Yes! Solid at room temperature is a good clue for a lot of saturated fat."},
  m_cold: {q: "Why do fish in icy water need more wiggly fats?", o: [["To keep their membranes bendy in the cold"], ["To taste better", "The fish does not think so!"], ["To swim in a wiggly line", "Funny, but no. Think about butter in the fridge."]], ok: "Yes! Straight fats would go stiff in the cold, a bit like butter in the fridge. And when we eat oily fish, we get those omega-3 fats too."},

  s_epa: {q: "EPA is a fat found in oily fish. Its code is 20:5 n-3. What does that tell you?", o: [["20 carbons and 5 double bonds, the first at carbon 3 from the tail end"], ["20 double bonds and 5 carbons", "The first number is always the carbons."], ["20 carbons and 3 double bonds", "The number after the colon counts the double bonds."]], ok: "Yes. EPA is a long-chain omega-3 fatty acid with five double bonds."},
  s_essential: {q: "Why must we eat linoleic acid and alpha-linolenic acid?", o: [["Human enzymes cannot add double bonds that close to the tail end"], ["They melt inside the body", "Melting is not the problem. Think about making the double bonds."], ["They are the only fats that give energy", "All fats give energy, about 9 kilocalories per gram."]], ok: "Yes. We lack the enzymes that add double bonds at n-6 and n-3, so these two are called essential fatty acids."},
  s_trans: {q: "Elaidic acid is unsaturated. Why does it behave more like a saturated fat?", o: [["Its trans double bond keeps the chain nearly straight"], ["It has no double bond", "It has one, but the shape is different."], ["It has more carbons", "Both have 18 carbons."]], ok: "Yes. Shape matters, not only the number of double bonds."},
  s_mensink: {q: "In 60 feeding trials, replacing trans fat improved the cholesterol ratio almost twice as much as replacing saturated fat. What does this support?", o: [["Keeping industrial trans fats out of food"], ["Eating trans fats in place of saturated fats", "That would go the wrong way. Read the result again."], ["Avoiding all unsaturated fats", "Cis unsaturated fats were the helpful replacement."]], ok: "Yes. Most UK supermarkets have already removed partially hydrogenated oils from their own foods."},
  s_ci: {q: "For deaths from any cause, the risk ratio was 0.96, with an interval from 0.90 to 1.03. What can you say?", o: [["The interval includes 1, so there is no clear effect on deaths here"], ["Saturated fat prevents deaths", "The estimate does not point that way, and it is not clear either."], ["Deaths fell by 96%", "A ratio of 0.96 is a 4% lower estimate, not 96%."]], ok: "Yes. An interval that includes 1 is compatible with no effect. It does not prove that there is no effect."},
  s_replace: {q: "If you cut saturated fat, what you eat in its place matters. What did this review find?", o: [["Polyunsaturated fat or carbohydrate both looked useful. For monounsaturated fat it was unclear"], ["Only coconut oil works", "Coconut oil is mostly saturated fat."], ["Monounsaturated fat was proven best", "There were very few data on monounsaturated fat."]], ok: "Yes. The data on monounsaturated fat were very limited, so the review could not tell."},
  s_adapt: {q: "The water gets colder. What could a cell do to keep its membrane fluid?", o: [["Make its lipids more unsaturated, using desaturase enzymes"], ["Remove all the double bonds", "That would make the membrane even stiffer."], ["Stop making membranes", "A cell cannot live without its membrane."]], ok: "Yes. This is called homeoviscous adaptation. It has been studied in bacteria, fungi and fish."},
  s_diet: {q: "The volunteers had no set diet, and kept food records. Why does this matter?", o: [["It helps to separate the effect of training from the effect of food"], ["Food has no effect on lipids", "Food does affect lipids. That is why they checked."], ["It proves that diet never matters", "One study of training cannot show that."]], ok: "Yes. Diet changes lipids too, so the researchers checked it. The food records showed no significant change."},
  s_corr: {q: "Some lipids were linked to better fitness. Can we say that those lipids caused the better fitness?", o: [["No. A correlation does not show the cause"], ["Yes, because the change was significant", "Significant means unlikely to be chance. It does not tell you the cause."], ["Yes, because they measured many lipids", "Measuring many things makes chance findings more likely."]], ok: "Right. It is a good clue for the next experiment."}
};

var LINES = {
  e_sh1: ["neepy_wave", "Fats are tiny chains, much too small to see. Let's zoom in!"],
  e_sh2: ["neepy_talk", "Some are straight, with tiny zigzags. Some have big bends, so I call them wiggly!"],
  e_shq: ["neepy_talk", "Is this fat straight or wiggly?"],
  e_me1: ["neepy_talk", "Here is some butter and some olive oil. Let's take them to three places!"],
  e_mep: ["neepy_think", "Tap a place. What will happen?"],
  e_me2: ["neepy_excited", "Straight fats stack up like bricks. Wiggly fats make a messy pile!"],
  e_fo1: ["neepy_wave", "Time to be a food detective! Which food has more wiggly fats?"],
  e_foq: ["neepy_think", "Which one has more wiggly fats?"],
  e_foh: ["neepy_talk", "Look closely. That one has more straight fats."],
  e_bo1: ["dougie_wave", "Fat is not a baddie! Your body needs some every day. Do you know what it does?"],

  m_sh1: ["dougie_explain", "This is a fatty acid. It has a head and a long tail made of 18 carbon atoms."],
  m_sh2: ["dougie_idea", "Tap a number to add a double bond, and watch the shape of the tail."],
  m_try2: ["neepy_excited", "It bends! Now tap the same number again, to take the double bond away."],
  m_try3: ["neepy_talk", "Straight again! Now you know how to build a fat."],
  m_me1: ["dougie_explain", "Four jars, four fats. They all have 18 carbons. Only the number of bends is different."],
  m_fo1: ["neepy_talk", "Real foods have a mix of straight and wiggly fats. How well can you guess the mix?"],
  m_sw1: ["neepy_wave", "Welcome to my kitchen! Help me to swap some straight fats for wiggly ones."],
  m_sw2: ["dougie_explain", "Why swap? Too much saturated fat can raise the cholesterol in your blood. Over many years, that can harm the heart."],
  m_bo1: ["neepy_talk", "This is a membrane, very close up. Each fat in it has one head and two tails."],
  m_bo2: ["neepy_think", "The membrane must be bendy, but not leaky. Can you keep this fish's cells just right?"],
  m_bohint: ["neepy_talk", "Move the slider until the membrane is just right."],

  s_sh1: ["dougie_explain", "Scientists use a short code for fatty acids. First the number of carbons, then the number of double bonds."],
  s_sh2: ["dougie_idea", "The n number tells you where the first double bond is, counting from the tail end. Build each code."],
  s_tr1: ["dougie_explain", "These two fatty acids have the same atoms: 18 carbons and one double bond at number 9. Only the geometry is different."],
  s_trp: ["neepy_think", "Cis oleic acid melts at about 13 degrees. Where do you think the trans form melts?"],
  s_tr2: ["dougie_idea", "About 45 degrees! The straighter chain packs tightly, so the trans form is solid at room temperature."],
  s_tr3: ["neepy_talk", "Factories used to add hydrogen to oils to make them solid. When this was only partly done, it also made trans fats."],
  s_fo1: ["dougie_explain", "A Cochrane review put together 15 randomised trials, with more than 56,000 people. They ate less saturated fat for at least two years."],
  s_fop: ["neepy_think", "What do you predict? What happened to heart attacks, strokes and other cardiovascular events, taken together?"],
  s_fo2: ["dougie_think", "Each dot is a risk ratio. The line is the 95% confidence interval. Left of 1 means a lower risk."],
  s_pyes: ["neepy_dance", "Your prediction matches the result!"],
  s_pno: ["neepy_talk", "The result is different from your prediction. That happens a lot in science, and it is how we learn."],
  s_bo1: ["dougie_explain", "A membrane has two layers of lipids. Their tails face each other. Warm tails move more, and bent tails leave more space."],
  s_bo2: ["neepy_talk", "Keep the membrane working in three temperatures. Change how many tails are unsaturated."],
  s_bl1: ["dougie_explain", "In this study, adults aged 40 to 60 trained three times a week for 16 weeks. They did strength and aerobic exercise."],
  s_bl2: ["dougie_idea", "The researchers used liquid chromatography and mass spectrometry to measure hundreds of lipids in blood and in fat tissue."],
  s_blp: ["neepy_think", "What do you predict happened to the lipids?"],
  s_bl3: ["neepy_talk", "Look at both columns. In blood, most phospholipids with polyunsaturated tails went up. In fat tissue, they went down."]
};
var HUB = {
  e: ["Welcome! Choose a door, and let's meet some wiggly fats.", "Good job! Choose the next door.", "All the doors are done! Your badge is ready."],
  m: ["Time to build some fats! Every star adds more wigglers to your bottle.", "Nice work! Choose the next room.", "Every room is done! Your badge is ready."],
  s: ["Start with the code, then follow the evidence. Predict first, then test.", "Good work. Which room is next?", "Every room is complete. Your badge is waiting."]
};
var BADGE = {
  e: "You sorted straight and wiggly fats, melted butter and found them in food.",
  m: "You built four fats, raced them to melt and kept a fish's cells just right.",
  s: "You cracked the code, compared cis and trans, and read real trials with care. That is how scientists work."
};
var HUB_WHO = {e: "neepy", m: "dougie", s: "dougie"};

/* risk ratios, Hooper 2020 */
var TRIALS = [
  {t: "Cardiovascular events", r: .83, lo: .70, hi: .98, n: "12 trials"},
  {t: "Death from any cause", r: .96, lo: .90, hi: 1.03, n: "11 trials"},
  {t: "Cardiovascular death", r: .95, lo: .80, hi: 1.12, n: "10 trials"}
];
var TRAINING = [   /* Duft 2024, in plain words: long-chain lipids that changed, by type of tail */
  ["Lipids with saturated tails", "Mostly down", "Mostly down"],
  ["Lipids with monounsaturated tails", "Mixed", "Mixed"],
  ["Phospholipids with polyunsaturated tails", "Most types up", "Down"]
];

var WHY = [
  {room: "shape", h: "Shape changes everything", p: "One small bend turns a solid fat into a runny oil. It is a simple way to see how the shape of a molecule decides what it does."},
  {room: "food", h: "Reading food labels", p: "UK labels show fat and “of which saturates”. The rest of the fat is mostly unsaturated. Now you know what those words mean."},
  {room: "swap", h: "Small swaps for the heart", p: "In the UK, most people eat too much saturated fat. Swapping some of it for unsaturated fat helps to lower cholesterol."},
  {room: "body", h: "Fat is not the enemy", p: "We all need some fat for our cells, our brain and vitamins A, D, E and K. The type of fat and the amount both matter."},
  {room: "blood", h: "Lipids tell a story", p: "Scientists measure hundreds of lipids in blood to learn how food, exercise and illness affect the body. This is called lipidomics."}
];
var TALK = [
  {q: "Why is butter solid and oil runny?", ideas: ["Butter has more straight, saturated fats. They stack neatly.", "Oils have more bent, unsaturated fats. They cannot stack well.", "Temperature matters too. Butter melts in a warm pan."], more: "What happens to olive oil in the fridge? Try it overnight!"},
  {q: "Which foods at home have lots of unsaturated fats?", ideas: ["Olive, rapeseed and sunflower oil.", "Nuts, seeds and avocado.", "Salmon, mackerel, sardines and other oily fish."], more: "Find “of which saturates” on three labels. Which one is lowest?"},
  {q: "Is any food bad?", ideas: ["No. Foods do different jobs, and some are for enjoying at parties.", "What we eat most days matters more than one meal.", "Foods are a mix. Even butter has some unsaturated fat."], more: "Which small swap would you like to try this week?"},
  {q: "Why does the body need fat?", ideas: ["To build cell membranes and the brain.", "To take in vitamins A, D, E and K.", "To store energy and keep warm."], more: "What do you think would happen with no fat at all in our food?"},
  {q: "A headline says “Coconut oil is healthy because it is natural”. What would you ask?", ideas: ["How much of its fat is saturated? Nearly nine tenths.", "What did they compare it with?", "Who did the study, and how many people took part?"], more: "Can something be natural and still best in small amounts?"}
];
var TALK_TIPS = ["There is no wrong answer. Let everyone share before you show the ideas.", "In this game, fat is a word for food and molecules. Please do not use it to talk about anybody's body.", "Whole nuts are a choking risk for children under five. Check for allergies before you share any food."];
var FACTS_NOTE = "The faces and colours are just for fun, and the membrane is a simple model, not real data. In food, three fatty acids are usually joined together in a triglyceride. Fat that is not saturated is mostly unsaturated.";
var SOURCES = [
  {use: "Fat and saturated fat in foods", t: "Composition of foods integrated dataset (CoFID), 2021, read at patient.info.", url: "https://patient.info/nutrition/fats-and-oils", site: "patient.info"},
  {use: "Types of fat, foods and swaps", t: "NHS. Fat: the facts.", url: "https://www.nhs.uk/live-well/eat-well/food-types/different-fats-nutrition/", site: "nhs.uk"},
  {use: "Oily fish and omega-3", t: "Food Standards Scotland. Fats.", url: "https://foodstandards.gov.scot/consumers/healthy-eating/nutrition/fats", site: "foodstandards.gov.scot"},
  {use: "Melting points", t: "Table 1 in OCL, 2012, volume 19. The value for elaidic acid, 45 °C, is from Wikipedia.", url: "https://www.ocl-journal.org/articles/ocl/full_html/2012/02/ocl2012192p83/T1.html", site: "ocl-journal.org"},
  {use: "Why bent chains melt sooner", t: "McMurry J. Organic Chemistry, section 27.1. OpenStax.", url: "https://openstax.org/books/organic-chemistry/pages/27-1-waxes-fats-and-oils", site: "openstax.org"},
  {use: "The saturated fat trials", t: "Hooper L and others. Reduction in saturated fat intake for cardiovascular disease. Cochrane Database of Systematic Reviews, 2020.", doi: "10.1002/14651858.CD011737.pub3"},
  {use: "Trans fat and cholesterol", t: "Mensink RP and others. Effects of dietary fatty acids and carbohydrates on the ratio of serum total to HDL cholesterol: a meta-analysis of 60 controlled trials. American Journal of Clinical Nutrition, 2003.", doi: "10.1093/ajcn/77.5.1146"},
  {use: "Membranes in the cold", t: "Ernst R and others. Homeoviscous adaptation and the regulation of membrane lipids. Journal of Molecular Biology, 2016.", doi: "10.1016/j.jmb.2016.08.013"},
  {use: "The training study", t: "Duft RG and others. Moderate-intensity combined training induces lipidomic changes in individuals with obesity and type 2 diabetes. Journal of Clinical Endocrinology and Metabolism, 2024.", doi: "10.1210/clinem/dgae177"}
];
if (typeof module !== "undefined") module.exports = {LEVELS: LEVELS, ROOMS: ROOMS, QUESTIONS: QUESTIONS, LINES: LINES, HUB: HUB, SORT: SORT, PLACES: PLACES, PAIRS: PAIRS, CLAIMS: CLAIMS, ORDERS: ORDERS, RACE: RACE, GUESS: GUESS, SWAPS: SWAPS, WORDS: WORDS};
