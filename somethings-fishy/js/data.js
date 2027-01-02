/* Something's Fishy!: every word and number in the game. The first option of a question is always the right one; the game shuffles them.
   A line is spoken by Dougie or Neepy only if there is a recording with exactly the same words (js/voices.js). */
var LEVELS = {
  e: {name: "Market Detective", age: "Ages 8 to 12", blurb: "Six stalls, six customers. Find the clues, pick the right test and fix the label."},
  s: {name: "Food Inspector", age: "Age 13 to adult", blurb: "Eight stalls, four lab tests, only one test token at each, percentages and real surveys."}
};
var TOKENS = {e: 2, s: 1};

/* The four tests. "asks" is the question that each test can answer. */
var TESTS = {
  pep:  {name: "Peptide test", use: "Use the peptide test to find out which animal or plant is in a food. It also works well on cooked food.", asks: "Which animal or plant is in here?", how: "It looks for tiny pieces of protein that belong to just one animal or plant."},
  dna:  {name: "DNA test", use: "Use the DNA test to find out which animal or plant is in a food. A lot of cooking can break DNA into bits.", asks: "Which animal or plant is in here?", how: "It reads the DNA and matches it to a species."},
  all:  {name: "Allergen test", use: "Use the allergen test to find out if a food has something that can make an allergic person ill.", asks: "Is there peanut, milk or egg in here?", how: "It looks for the proteins that can cause an allergic reaction."},
  chem: {name: "Chemical fingerprint", use: "Use the chemical fingerprint to get clues about where a food is from, or how an animal lived.", asks: "Where is it from, or how did it live?", how: "It measures tiny chemical clues from food, water and place."}
};
var TEST_ORDER = ["pep", "dna", "all", "chem"];
var VERDICTS = {
  honest:  {name: "Honest", t: "The food matches the label."},
  mistake: {name: "Mistake", t: "The label is wrong, but a clue shows it was an accident."},
  fraud:   {name: "Food fraud", t: "The label is wrong, and a clue shows it was done to make money."},
  more:    {name: "I need more evidence", t: "The label is wrong, but no clue shows why."}
};
var VERDICT_ORDER = ["honest", "mistake", "fraud", "more"];
var MATTERS = {
  health: {name: "Health", pic: "heart"}, faith: {name: "Faith", pic: "star"}, choice: {name: "Choice", pic: "leaf"}, money: {name: "Money", pic: "coin"}
};
var CLUE_ORDER = ["sign", "price", "note", "kitchen", "seller"];
var CLUE_NAME = {sign: "The sign", price: "The price", note: "The supplier's note", kitchen: "Behind the counter", seller: "The seller"};

/* ---------- the cases ----------
   best = the tests that answer the question. res[test] = what that test shows (sPct = bars for Food Inspector; the numbers are invented).
   inside = what is in the food (first is right). why = the verdict; proof = the clue that shows why (only for mistake and fraud).
   fix = the new label (first is right). deep = the extra Food Inspector question. */
var CASES = {
  kebab: {
    newSign: "BEEF, CHICKEN AND LAMB KEBAB",
    title: "The lamb kebab", stall: "Kebab stall", sign: "100% LAMB KEBAB", priceTag: "£7", food: "kebab",
    who: {name: "Priya", look: {skin: "#b97a4e", hair: "#2a1b16", style: "long", top: "#7b4fa0"}, matter: "faith", says: "I'm Hindu, and I don't eat beef. Is this kebab really lamb?"},
    clues: {
      sign: "The sign says: 100% lamb kebab.",
      price: "£7. That is normal for a lamb kebab.",
      note: "Bought this week: lamb 10 kg, beef 30 kg, chicken 20 kg. Sold this week: 60 kg of \"lamb\" kebab.",
      kitchen: "One big kebab is turning on the grill. All the meat is the same brown colour.",
      seller: "The seller says: \"Lamb, lamb, it's all lamb!\""
    },
    best: ["pep", "dna"],
    res: {
      pep: {t: "We found lamb peptides. We also found beef and chicken peptides!", bars: [["Beef", 50, "#c8613a"], ["Chicken", 32, "#e3a92b"], ["Lamb", 18, "#8a5a86"]]},
      dna: {t: "The DNA matches three animals: sheep, cow and chicken.", dna: ["Sheep", "Cow", "Chicken"]},
      all: {t: "No peanut, milk or egg. That is good to know, but it does not tell us which meat this is.", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "The pattern is a muddle. This test works best when we already know which animal it is.", dot: "mid", clouds: ["Group A", "Group B"]}
    },
    inside: [["Lamb, beef and chicken"], ["Only lamb", "Look at the result again. Lamb is not alone in there."], ["Only chicken", "There is chicken, but it is not the only meat."]],
    why: "fraud", proof: "note",
    whyOk: "Yes. The stall bought only 10 kg of lamb, but sold 60 kg of \"lamb\" kebab. The seller knew, and lamb costs more.",
    notProof: {sign: "The sign shows what was promised. It does not show why it is wrong.", price: "The price looks normal. It does not show what happened.", kitchen: "You can't tell the meat by looking at it.", seller: "People can say anything. Find a clue that we can check."},
    not: {honest: "The test found beef and chicken. The sign says 100% lamb.", mistake: "An accident? Look again at what the stall bought and what it sold.", more: "We do have a clue. Look again at the supplier's note."},
    fix: [["Mixed kebab: beef, chicken and lamb"], ["Tasty meat kebab", "Priya still can't tell that there is beef in it."], ["Lamb-style kebab", "That sounds like lamb. It is still not clear."]],
    thanks: "Now I can see that there is beef in it, so I'll choose something else. Thank you!",
    learn: {e: "Peptides showed what was in the kebab. The supplier's note showed why. You need both to say that it is fraud.", s: "The test shows that beef and chicken are present. The gap between the meat bought and the \"lamb\" sold is what points to fraud."},
    deep: {q: "In a UK survey, 65 of 307 lamb takeaway meals had meat that was not declared. In 23 of them it was less than 1%. What can we say?", o: [["About 1 in 5 had undeclared meat, but not all of them were fraud"], ["1 in 5 takeaways are run by cheats", "The survey shows what was in the food, not why. Traces under 1% are more likely to be poor handling."], ["Undeclared meat under 1% does not matter to anyone", "It can still matter to someone with a religious rule or an allergy."]], ok: "Right. 65 of 307 is about 21%. A number tells us how often it happens, not why."}
  },
  salmon: {
    newSign: "RAINBOW TROUT",
    title: "The expensive salmon", stall: "Fish stall", sign: "WILD SALMON", priceTag: "£24", food: "fillet",
    who: {name: "Neepy", char: "nTalk", matter: "money", says: "I saved up for wild salmon! Is this the real thing?"},
    clues: {
      sign: "The sign says: wild salmon.",
      price: "£24. That is a high price, but a high price does not mean that it is real.",
      note: "Delivered today: rainbow trout, 20 kg, £6 a kilo. Salmon: none.",
      kitchen: "A box of pink fillets on ice. Farmed trout can be as pink as salmon.",
      seller: "The seller says: \"Pink fish is pink fish. Who will notice?\""
    },
    best: ["pep", "dna"],
    res: {
      pep: {t: "The peptides match one fish: rainbow trout. There is no salmon.", bars: [["Rainbow trout", 100, "#d9728a"], ["Atlantic salmon", 0, "#7189a0"]]},
      dna: {t: "The DNA matches one fish: rainbow trout. There is no salmon.", dna: ["Rainbow trout"]},
      all: {t: "No peanut, milk or egg. Fish is an allergen too, but this test does not say which fish it is.", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "It looks like a farmed fish. But which fish? This test can't tell us.", dot: "farm", clouds: ["Wild", "Farmed"]}
    },
    inside: [["Rainbow trout"], ["Wild salmon", "The test did not match salmon."], ["A mix of salmon and trout", "The test matched only one fish."]],
    why: "fraud", proof: ["note", "seller"],
    whyOk: "Yes. The stall bought trout for £6 a kilo and sold it as wild salmon. The seller knew.",
    notProof: {sign: "The sign shows what was promised. It does not show why it is wrong.", price: "A high price can be honest too. Find a clue that shows what the seller knew.", kitchen: "Pink fillets prove nothing. Trout can be pink too."},
    not: {honest: "The sign says salmon. The test says trout.", mistake: "An accident? Look again at what was delivered.", more: "We do have a clue. Look again at the supplier's note."},
    fix: [["Rainbow trout"], ["Pink fish", "Which fish? Neepy still can't tell."], ["Salmon trout special", "That still sounds like salmon."]],
    thanks: "Trout is tasty too. I just want to pay the trout price!",
    learn: {e: "Trout is a good fish. It just needs the right name and the right price.", s: "Peptides or DNA can answer \"which species?\". Price tells you nothing about what is inside: a high price did not protect Neepy."},
    deep: {q: "In one study, 21 of 119 salmon samples in Seattle had the wrong name. Can we say that 18% of all salmon is mislabelled?", o: [["No. It tells us about those shops, in that city, at that time"], ["Yes. 21 of 119 is 18%", "The sum is right, but other places may be very different."], ["No. 119 samples can't tell us anything", "They tell us a lot about those shops. We just can't stretch it to the whole world."]], ok: "Right. Always ask where the samples came from before you use a percentage."}
  },
  curry: {
    newSign: "PEANUT CURRY",
    title: "The almond curry", stall: "Curry stall", sign: "ALMOND CURRY", priceTag: "£8", food: "curry",
    who: {name: "Ava", look: {skin: "#f2c9a5", hair: "#b5552b", style: "bob", top: "#2e8b57"}, matter: "health", says: "I'm allergic to peanuts. Even a little could make me very ill. Is this curry safe for me?"},
    clues: {
      sign: "The sign says: almond curry. It does not say peanut.",
      price: "£8, the same as last month.",
      note: "Almond powder: cancelled, too expensive. New order: peanut powder, half the price.",
      kitchen: "A tub of pale brown powder. The lid has no name on it.",
      seller: "The seller says: \"It tastes the same, so I didn't change the menu.\""
    },
    best: ["all", "pep", "dna"],
    res: {
      pep: {t: "We found peanut peptides, and no almond peptides! Peptides are pieces of protein, and the protein in peanuts is what makes Ava ill.", nopct: 1, bars: [["Peanut", 100, "#c98a3a"], ["Almond", 0, "#8a5a1e"]]},
      dna: {t: "We found peanut DNA and no almond. DNA shows that peanut is in there. It is the protein in peanuts that makes Ava ill.", dna: ["Peanut"]},
      all: {t: "Positive for peanut! Ava must not eat this.", strip: [["Peanut", 1], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "We get a pattern, but it does not tell us if there is peanut. Ava still doesn't know.", dot: "mid", clouds: ["Group A", "Group B"]}
    },
    inside: [["Peanut"], ["Only almond, like the sign says", "The test was positive for peanut."], ["No nuts at all", "The test was positive for peanut."]],
    why: "fraud", proof: ["note", "seller"],
    whyOk: "Yes. The stall swapped almond for cheaper peanut and did not tell anyone. For Ava, this is very dangerous.",
    notProof: {sign: "The sign shows what was promised. It does not show why it is wrong.", price: "The same price as before. That alone does not show what happened.", kitchen: "A tub with no name is bad practice, but it does not show who swapped the powder, or why."},
    not: {honest: "The sign says almond, and the test found peanut.", mistake: "Look again at the supplier's note. Did this happen by accident?", more: "We do have a clue. Look again at the supplier's note."},
    fix: [["Peanut curry. Contains: PEANUT"], ["Nutty curry", "Which nut? Ava needs the word peanut."], ["Almond curry. May contain traces of nuts", "There is a lot of peanut in it, and no almond at all."]],
    thanks: "You kept me safe. I always tell the staff about my allergy, every single time.",
    learn: {e: "A wrong label can put someone in danger. Never taste food to test it. Ask, and use the right test.", s: "For Ava the danger is the same if it was a cheat or an accident. That is why allergens must be declared, whatever the reason."},
    deep: {q: "What if the swap had been an honest mistake? Would Ava be safer?", o: [["No. The peanut is just as dangerous"], ["Yes, because nobody meant to hurt her", "Her body reacts to the peanut, not to the reason."], ["Yes, mistakes only leave tiny amounts", "A mistake can put a lot of peanut in a meal. And even a little can be enough."]], ok: "Right. The reason matters for the law. The peanut matters for Ava."}
  },
  pie: {
    newSign: "NOT HALAL: BEING FIXED", show: "dna",
    title: "The halal pie", stall: "Pie stall", sign: "HALAL BEEF PIE", priceTag: "£4", food: "pie",
    who: {name: "Yusuf", look: {skin: "#c58a5c", hair: "#1e1a18", style: "short", top: "#2f6fb3"}, matter: "faith", says: "I'm Muslim, and I don't eat pork. Can I trust this pie?"},
    clues: {
      sign: "The sign says: halal beef pie.",
      price: "£4. The pork pie costs £4 too.",
      note: "Halal beef from a halal butcher, 15 kg. The order is correct.",
      kitchen: "One pie machine. The list on the wall says: 9:00 pork pies. 9:30 halal pies. Cleaning in between: not ticked.",
      seller: "The seller says: \"Oh no! I ordered the right meat. How did this happen?\""
    },
    best: ["pep", "dna"],
    res: {
      pep: {t: "Nearly all beef, with a small trace of pork.", bars: [["Beef", 99.2, "#c8613a"], ["Pork", .8, "#4f9a6b"]]},
      dna: {t: "The DNA matches cow, and a weak trace of pig.", dna: ["Cow", "Pig (trace)"]},
      all: {t: "No peanut, milk or egg. That does not tell us if there is pork.", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "This test can't pick out a little bit of pork in a beef pie.", dot: "mid", clouds: ["Group A", "Group B"]}
    },
    inside: [["Beef, with a trace of pork"], ["Only beef", "Look at the small signal. It is not only beef."], ["Mostly pork", "The pork is there, but it is a very small part."]],
    why: "mistake", proof: "kitchen",
    whyOk: "Yes. The same machine made pork pies first, and nobody cleaned it. It was not on purpose, but Yusuf must be told, and it must not happen again.",
    notProof: {sign: "The sign shows what was promised. It does not show how the pork got in.", price: "Both pies cost the same. Nobody makes money from this.", note: "The order was right. So how did the pork get in?", seller: "The seller looks surprised, but we need a clue that we can check."},
    not: {honest: "There is a trace of pork in a halal pie. The label is not true.", fraud: "Nobody makes money from a trace of pork. Look again behind the counter.", more: "We do have a clue. Look again behind the counter."},
    fix: [["Stop selling it as halal, tell customers, and clean the machine"], ["Keep the sign. It is only a trace", "A trace still matters to Yusuf."], ["Write \"nearly halal\"", "Yusuf needs a clear answer, yes or no."]],
    thanks: "Thank you for telling me the truth. Now I can decide.",
    learn: {e: "Even a mistake can hurt someone's trust. It still has to be fixed.", s: "A low level fits with a dirty machine, but the level alone does not prove it. The cleaning list does that job."},
    deep: {q: "The peptide test can see down to about 0.5%. What does \"not found\" mean in this test?", o: [["There is none, or less than the test can see"], ["There is none at all", "No test can see zero. It can only see down to its limit."], ["The test did not work", "It worked. Every test has a limit."]], ok: "Right. This is called the limit of detection."}
  },
  veggie: {
    newSign: "NOT FOR SALE: BEING CHECKED",
    title: "The veggie dumplings", stall: "Dumpling stall", sign: "VEGETABLE DUMPLINGS", priceTag: "£5", food: "dumpling",
    who: {name: "Sam", look: {skin: "#8a5a3a", hair: "#3a2a20", style: "curly", top: "#e0822b"}, matter: "choice", says: "I'm vegetarian. I choose not to eat animals. Are these dumplings really just vegetables?"},
    clues: {
      sign: "The sign says: vegetable dumplings.",
      price: "£5. The same as at other stalls.",
      note: "Bought frozen from a factory. The box says: vegetable dumplings.",
      kitchen: "A clean steamer. This stall sells only vegetable dumplings.",
      seller: "The seller says: \"I just steam them. I don't know what happened.\""
    },
    best: ["pep", "dna"],
    res: {
      pep: {t: "We found wheat and cabbage peptides, like we expected. But we also found chicken peptides!", nopct: 1, bars: [["Wheat", 90, "#d9a520"], ["Cabbage", 40, "#6fa03f"], ["Chicken", 55, "#e3762b"]]},
      dna: {t: "The DNA matches cabbage, carrot and wheat. It also matches chicken!", dna: ["Cabbage", "Carrot", "Wheat", "Chicken"]},
      all: {t: "No peanut, milk or egg. But is there meat? This test can't tell us.", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "We get a pattern, but it does not tell us if there is meat inside.", dot: "mid", clouds: ["Group A", "Group B"]}
    },
    inside: [["Vegetables and chicken"], ["Only vegetables", "The test found chicken."], ["Only chicken", "There are vegetables too."]],
    why: "more", proof: null,
    whyOk: "Yes! We know what is inside, but not why. It could be a mistake or a cheat, at the factory or on the way. A good detective says: I don't know yet.",
    not: {honest: "The test found chicken in vegetable dumplings. The label is not true.", mistake: "Maybe. But which clue shows that it was an accident? We don't have one yet.", fraud: "Maybe. But which clue shows that somebody did it on purpose? We don't have one yet."},
    next: {q: "What should we check next?", o: [["Test a sealed box from the same factory"], ["Ask the seller to say sorry", "That does not tell us where the chicken came from."], ["Close the stall for ever", "We don't know yet who made the mistake, or if it was a cheat."]], ok: "Good plan. If the sealed box has chicken too, the problem started before the stall."},
    fix: [["Stop selling them until we know more"], ["Vegetable dumplings (probably)", "Sam needs a clear answer."], ["Keep selling. It is only a little chicken", "It matters to Sam, and we don't know how it got there."]],
    thanks: "Not eating animals is my choice. Thanks for taking it seriously.",
    learn: {e: "A test tells us what is in the food. It can't tell us why. Sometimes the best answer is: I need more evidence.", s: "Presence is not intent. Without a clue about how the chicken got in, calling it fraud would be a guess."},
    deep: {q: "You tested one dumpling. What would make your result stronger?", o: [["Test more dumplings from different boxes"], ["Test the same dumpling until you get a zero", "That is choosing the answer you like."], ["Ask more people to taste them", "Tasting can't find a little chicken, and it is not safe for everyone."]], ok: "Right. One sample can be unlucky. Several samples show a pattern."}
  },
  trout: {
    newSign: "FARMED RAINBOW TROUT",
    title: "The cheap trout", stall: "Loch fish stall", sign: "FARMED RAINBOW TROUT", priceTag: "£5", food: "trout",
    who: {name: "Isla", look: {skin: "#f6d7bd", hair: "#e0b14a", style: "long", top: "#1d6f6b"}, matter: "money", says: "This trout is so cheap! Is something wrong with it?"},
    clues: {
      sign: "The sign says: farmed rainbow trout. It names the fish farm.",
      price: "£5. That is cheaper than last week.",
      note: "Rainbow trout, 40 kg, from the same fish farm that is on the sign.",
      kitchen: "Whole trout on fresh ice. You can see the spots and the pink stripe on the side.",
      seller: "The seller says: \"The farm had lots of fish this week, so it's cheaper today.\""
    },
    best: ["none"],
    res: {
      pep: {t: "The peptides match rainbow trout, just like the sign. But did we have a reason to test?", bars: [["Rainbow trout", 100, "#d9728a"], ["Atlantic salmon", 0, "#7189a0"]]},
      dna: {t: "The DNA matches rainbow trout, just like the sign. But did we have a reason to test?", dna: ["Rainbow trout"]},
      all: {t: "No peanut, milk or egg. And did we have a reason to test?", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "It looks like a farmed fish, just like the sign. But did we have a reason to test?", dot: "farm", clouds: ["Wild", "Farmed"]},
      none: {t: "We did not need a test. The sign, the note, the fish and the reason for the price all match."}
    },
    why: "honest", proof: null,
    whyOk: "Yes! A low price can have an honest reason. A good detective does not accuse anyone without evidence.",
    not: {mistake: "What is wrong with the label? The sign, the note and the fish all match.", fraud: "Be careful! A low price is not evidence. All the clues match.", more: "All five clues match, and the seller has explained the price. There is nothing that we need to explain."},
    fix: [["Keep the label. It is true"], ["Take the trout away to be safe", "There is nothing wrong with it. That would hurt an honest seller."], ["Write \"suspicious trout\"", "There is no evidence for that!"]],
    thanks: "Great, trout for my birthday dinner!",
    learn: {e: "Honest sellers need fair detectives. No evidence means no blame.", s: "Tests cost time and money, so inspectors look for a reason first. And a cheap price on its own is not evidence."},
    deep: {q: "Why don't inspectors test every food?", o: [["Tests cost time and money, so they go where the risk is higher"], ["Because food fraud never happens", "It does happen. That is why there are food crime teams."], ["Because tests are always wrong", "Good tests work well. But each one takes time and money."]], ok: "Right. This is called risk-based sampling. It also means that the results can't be used as an average for all food."}
  },
  goat: {
    newSign: "NOT FOR SALE: BEING CHECKED",
    title: "The goat curry", stall: "Goat curry stall", sign: "GOAT CURRY", priceTag: "£9", food: "stew", only: "s",
    who: {name: "Grace", look: {skin: "#6b4028", hair: "#1b1412", style: "bun", top: "#c0392b"}, matter: "money", says: "Goat curry is my gran's recipe. I pay extra for real goat. Is this goat?"},
    clues: {
      sign: "The sign says: goat curry.",
      price: "£9. The lamb curry costs £7.",
      note: "From a wholesaler: \"diced goat, 25 kg\", at the normal price for goat.",
      kitchen: "Sealed packs from the wholesaler. The labels say: goat.",
      seller: "The seller says: \"I paid for goat! If this isn't goat, I was cheated too.\""
    },
    best: ["pep", "dna"],
    res: {
      pep: {t: "The peptides match sheep. There is no goat.", bars: [["Sheep", 100, "#8a5a86"], ["Goat", 0, "#9a7b55"]]},
      dna: {t: "The DNA matches sheep. There is no goat.", dna: ["Sheep"]},
      all: {t: "No peanut, milk or egg. That does not tell us which animal this is.", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "We get a pattern, but we need to know the animal first.", dot: "mid", clouds: ["Group A", "Group B"]}
    },
    inside: [["Sheep, and no goat"], ["Goat, like the sign says", "The result did not match goat."], ["Half goat, half sheep", "Only one animal was found."]],
    why: "more", proof: null,
    whyOk: "Yes. The stall paid for goat and the packs say goat. So the swap may have happened before the stall. We can't say who did it, or why, yet.",
    not: {honest: "The sign says goat. The result says sheep.", mistake: "Maybe. But no clue shows an accident yet.", fraud: "Maybe. But by whom? The papers say that this stall paid for goat."},
    next: {q: "What should we check next?", o: [["Test a sealed pack, then ask the wholesaler for its records"], ["Test the cooked curry again", "We already know that it is sheep. The question now is where the swap happened."], ["Report the stall for fraud today", "The stall may be a victim too. Follow the supply chain first."]], ok: "Good plan. This is called following the supply chain: farm, factory, wholesaler, stall."},
    fix: [["Stop selling it as goat until we know more"], ["Goat-style curry", "That still sounds like goat."], ["Keep the sign. The seller is honest", "The seller may be honest, but the sign is still wrong."]],
    thanks: "I'd like to know where my food comes from, all the way back.",
    learn: {e: "", s: "The person who sells the food is not always the person who swapped it. Follow the supply chain."},
    deep: {q: "In a UK survey in 2025, 20 of 40 goat samples were only sheep. The survey looked at foods with a higher risk. What can we say?", o: [["Goat is worth checking, but we can't say that half of all goat is fake"], ["Half of all goat meat in the UK is fake", "The samples were picked because the risk was higher, so they are not an average."], ["The survey is useless", "It is very useful. It shows inspectors where to look."]], ok: "Right. Targeted samples find problems. They do not measure how common a problem is everywhere."}
  },
  wild: {
    found: ["Farmed salmon"],
    newSign: "FARMED ATLANTIC SALMON",
    title: "Wild or farmed?", stall: "Salmon stall", sign: "WILD ATLANTIC SALMON", priceTag: "£32", food: "fillet", only: "s",
    who: {name: "Callum", look: {skin: "#eec19c", hair: "#7a4a2a", style: "beard", top: "#4a5568"}, matter: "choice", says: "I care how my fish lived, so I pay more for wild salmon. Was this one wild?"},
    clues: {
      sign: "The sign says: wild Atlantic salmon.",
      price: "£32. Farmed salmon costs about half of that here.",
      note: "Delivered today: Atlantic salmon, farmed, 30 kg. The word \"farmed\" is crossed out in pen.",
      kitchen: "Fillets on ice. They have no skin, so there is not much to look at.",
      seller: "The seller says: \"Salmon is salmon.\""
    },
    best: ["chem"],
    res: {
      pep: {t: "The peptides match Atlantic salmon, like the sign. But wild and farmed Atlantic salmon are the same species, so this test can't tell us how it lived.", bars: [["Atlantic salmon", 100, "#7189a0"], ["Rainbow trout", 0, "#d9728a"]]},
      dna: {t: "The DNA matches Atlantic salmon, like the sign. But wild and farmed Atlantic salmon are the same species, so this test can't tell us how it lived.", dna: ["Atlantic salmon"]},
      all: {t: "No peanut, milk or egg. That does not tell us how the fish lived.", strip: [["Peanut", 0], ["Milk", 0], ["Egg", 0]]},
      chem: {t: "The fingerprint sits with the farmed fish. There is a lot of linoleic acid, a fat that comes from plant oils in fish feed. This points to a farm.", dot: "farm", clouds: ["Wild", "Farmed"]}
    },
    inside: [["Atlantic salmon, most likely farmed"], ["Atlantic salmon, certainly wild", "Look at where the dot is."], ["A different species of fish", "The fingerprint does not tell us that it is another species."]],
    why: "fraud", proof: "note",
    whyOk: "Yes. Somebody crossed out the word \"farmed\" and sold the fish at the wild price. The fingerprint and the note agree.",
    notProof: {sign: "The sign shows what was promised. It does not show why it is wrong.", price: "A high price can be honest. It is not enough on its own.", kitchen: "There is nothing behind the counter that shows what happened.", seller: "That is not an answer, and it is not evidence. Find a clue that we can check."},
    not: {honest: "The fingerprint points to a farm, and so does the note.", mistake: "Look again at the supplier's note. What happened to the word \"farmed\"?", more: "We do have a clue. Look again at the supplier's note."},
    fix: [["Farmed Atlantic salmon"], ["Atlantic salmon, fresh from the sea", "Callum still can't tell if it was farmed."], ["Semi-wild salmon", "There is no such thing on this note."]],
    thanks: "Farmed salmon is fine for some people. I just want to choose for myself.",
    learn: {e: "", s: "Pick the test that answers your question. Peptides and DNA give the species. A chemical fingerprint gives clues about how or where an animal lived. Clues, not proof."},
    deep: {q: "Why do we say that a chemical fingerprint \"points to\" a farm, and not that it \"proves\" it?", o: [["We compare it with known fish, and the groups can overlap"], ["Because chemistry is only a guess", "It is a careful measurement. But we still compare it with other samples."], ["Because the machine is broken", "The machine is fine. The limit is in the comparison."]], ok: "Right. The more reference fish we have, the stronger the clue."}
  }
};
var ORDER = ["salmon", "kebab", "curry", "pie", "trout", "veggie", "goat", "wild"];
var ROOMS = ORDER.map(function(id){ var c = CASES[id]; return {id: id, e: c.only === "s" ? "" : c.title, s: c.title, topic: "for " + c.who.name, learn: c.learn}; });

var W = {
  auth: {w: "Food authenticity", pic: "auth", t: "Food is authentic when it really is what it says it is: what's in it, where it came from, and how it was made."},
  fraud: {w: "Food fraud", pic: "fraud", t: "Food fraud is when someone lies about food on purpose, to make more money."},
  dna: {w: "DNA", pic: "dna", t: "DNA is a long code inside living things. Each species has its own code."},
  pep: {w: "Peptides", pic: "pep", t: "Meat, fish, nuts and many other foods have proteins. We can cut them into tiny pieces called peptides. Some peptides belong to just one animal or plant."},
  pepS: {w: "Peptides", pic: "pep", t: "We can cut the proteins in food into tiny pieces called peptides and weigh them. Cooking can break DNA into bits, but marker peptides can still show the species."},
  allergen: {w: "Allergen", pic: "all", t: "An allergen is a food, like peanut, that can make some people ill. For some, even a little is dangerous."},
  halal: {w: "Halal", pic: "halal", t: "Halal means allowed for Muslims to eat. Pork is not halal. Halal meat also has other rules."},
  evid: {w: "Evidence", pic: "evid", t: "Evidence is something that we can check, like a note, a list or a test result."},
  veg: {w: "Vegetarian", pic: "veg", t: "A vegetarian is a person who chooses not to eat meat or fish."},
  chain: {w: "Supply chain", pic: "chain", t: "The supply chain is every step that food takes, from the farm to your plate."},
  chem: {w: "Chemical fingerprint", pic: "chem", t: "What an animal eats and where it lives leaves tiny chemical clues in its body. Together they make a pattern."},
  lod: {w: "Limit of detection", pic: "lod", t: "The limit of detection is the smallest amount that a test can see."}
};
var WORDS = {
  e: {salmon: [W.auth, W.fraud], kebab: [], curry: [W.allergen], pie: [W.halal], trout: [W.evid], veggie: [W.veg], goat: [], wild: [], tests: [W.pep, W.dna]},
  s: {salmon: [W.auth, W.fraud], kebab: [], curry: [W.allergen], pie: [W.halal, W.lod], trout: [W.evid], veggie: [W.veg], goat: [W.chain], wild: [], tests: [W.pepS, W.dna, W.chem]}
};
/* lines for Dougie and Neepy */
var LINES = {
  clues: ["dStand", "Something may be wrong here. Tap a question mark to see a clue."],
  testE: ["dStand", "What do we need to find out to help our customer?"],
  testS: ["dStand", "You have one token. Which test answers the customer's question?"],
  other: ["dStand", "That test can't answer our question. Try another one."],
  lend: ["dStand", "No tokens left! Here, take one of mine."],
  inside: ["dStand", "So, what is really in the food?"],
  why: ["dStand", "They don't match! Which clue tells us why?"],
  whyH: ["dStand", "Now look at all the clues together. What do you think?"],
  proof: ["dStand", "Good clue! So, was it an accident, or did somebody do it on purpose?"],
  fix: ["nTalk", "Let's write a new label. Which one tells the truth?"],
  fixH: ["nTalk", "What should we do with this label?"],
  school: ["dStand", "An inspector has four tests. Let's see what each one can do."],
  deep: ["dStand", "One more question for a Food Inspector."]
};
var HUB = {
  e: ["Something's fishy at the harbour market! Every customer has a question about their food. Choose a stall.", "Good work, Detective! That label tells the truth now.", "Every label in the market tells the truth. Your badge is ready!"],
  s: ["The market needs a Food Inspector. Find out what is in the food, then ask why. Choose a stall.", "Good work, Inspector! That label tells the truth now.", "Every stall is checked. Your badge is ready!"]
};
var BADGE = {
  e: "You found out what was in the food, and you looked for evidence before you said why.",
  s: "You chose tests that fit the question, kept presence apart from intent, and followed the supply chain."
};
var WHY = [
  {pic: "heart", h: "It can be dangerous", p: "For a person with an allergy, a hidden ingredient can be an emergency. In the UK, food businesses must tell you about 14 allergens."},
  {pic: "star", h: "It can go against someone's faith", p: "For many people, food is part of their faith. A secret swap takes away their choice."},
  {pic: "leaf", h: "It takes away a choice", p: "Some people don't eat meat, or care how an animal lived. They need labels that they can trust."},
  {pic: "coin", h: "It is not fair", p: "You pay for one thing and get another. Honest farmers, fishers and shops lose out to the cheats."},
  {pic: "pep", h: "Science can help", p: "Peptides, DNA, allergen tests and chemical fingerprints show what is in food. People still have to find out why."},
  {pic: "evid", h: "What you can do", p: "Read the label and ask questions. If you have an allergy, tell the staff every time. In Scotland, a grown-up can report food crime on 0800 028 7926, free and with no name."}
];
var TALK = [
  {q: "Neepy got trout and paid for salmon. Trout is healthy and tasty. So what is the problem?", ideas: ["Neepy paid a salmon price.", "Neepy didn't get to choose.", "Honest fish sellers lose customers."], more: "Would it be fine if the trout cost the same as the salmon?"},
  {q: "Which is worse: a mistake or a cheat?", ideas: ["A cheat is done on purpose, so people lose trust.", "For a person with an allergy, both can be just as dangerous.", "Both must be fixed."], more: "Should the seller get the same punishment for both?"},
  {q: "Priya, Yusuf, Sam and Ava all avoid a food. Are their reasons the same?", ideas: ["Ava's reason is health.", "Priya's and Yusuf's reason is faith.", "Sam's reason is a choice about animals.", "All of them need a label that tells the truth."], more: "Do you or your family avoid any food? You only need to share if you want to."},
  {q: "Why was it fair not to blame the cheap trout stall?", ideas: ["All the clues matched.", "There was a good reason for the low price.", "Blaming an honest seller could hurt them."], more: "Can you think of a time when something looked wrong but was fine?"},
  {q: "What can a test tell us, and what can't it tell us?", ideas: ["It can show what is in the food.", "It can't show why it is there.", "It can only see what it is made to look for."], more: "Which clue in the game told you why?"}
];
var TALK_TIPS = ["There is no wrong answer. Let everyone share before you show the ideas.", "Food, faith and health are personal. Nobody has to talk about their own.", "Please do not taste or swap real food as a test. Someone may have an allergy."];
var FACTS_NOTE = "The stalls, the people and the numbers in the tests are invented. So are the bead patterns and the DNA codes. The kinds of swap are real. The bars do not show amounts unless they have a percentage. Two more things are simplified: real labs often use more than one test, and they test more than one sample.";
var SOURCES = [
  {use: "Peptides can show beef, pork, chicken and lamb, raw and cooked, down to 0.5%", t: "Duft RG, Griffin JL, Stead DA (2025). MEATiCode. Food Chemistry 483, 144231.", doi: "10.1016/j.foodchem.2025.144231"},
  {use: "Peptides can also tell fish species apart, in processed and precooked food too (shown with hake)", t: "Carrera M and others (2011). Analytical Chemistry 83, 5688-5695.", doi: "10.1021/ac200890w"},
  {use: "Peptides that belong to peanut, almond and other nuts, raw and roasted", t: "Sealey-Voyksner J and others (2016). Food Chemistry 194, 201-211.", doi: "10.1016/j.foodchem.2015.07.043"},
  {use: "Undeclared meat in 65 of 307 lamb takeaway meals, under 1% in 23 of them", t: "Food Standards Agency lamb takeaway survey, 2015.", url: "https://www.wired-gov.net/wg/news.nsf/print/FSA+lamb+takeaway+survey+10022015110500", site: "wired-gov.net"},
  {use: "Goat meat that was only sheep, 20 of 40 samples (foods with a higher risk)", t: "Food Standards Agency, Retail Surveillance Survey 2025-26.", url: "https://science.food.gov.uk/article/162217-retail-surveillance-survey-sampling-programme-2025-26", site: "science.food.gov.uk"},
  {use: "Salmon with the wrong name, 21 of 119 samples in Seattle", t: "PLoS ONE, 2024.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11540171/", site: "pmc.ncbi.nlm.nih.gov"},
  {use: "Wild and farmed Atlantic salmon have different chemical patterns, including linoleic acid", t: "Thomas F and others (2008). Journal of Agricultural and Food Chemistry.", url: "https://agris.fao.org/search/en/records/65dfb33b7c7033e84beed1f4", site: "agris.fao.org"},
  {use: "Farmed trout get their pink colour from a pigment in their feed", t: "Seafish, rainbow trout profile.", url: "https://www.seafish.org/responsible-sourcing/aquaculture/aquaculture-species-profiles-web-tool/aquaculture-profiles/rainbow-trout/feed/", site: "seafish.org"},
  {use: "Pork traces in halal pies", t: "FoodNavigator, 2013.", url: "https://www.foodnavigator.com/Article/2013/02/04/Pork-DNA-found-in-halal-pies-and-pasties-by-3663", site: "foodnavigator.com"},
  {use: "Allergen rules and advice", t: "Food allergy and intolerance: advice for consumers.", url: "https://www.gov.uk/government/publications/food-allergy-and-intolerance-advice-for-consumers/food-allergy-and-intolerance-advice-for-consumers", site: "gov.uk"},
  {use: "How to report food crime in Scotland", t: "Food Standards Scotland.", url: "https://www.foodstandards.gov.scot/consumer-advice/food-safety/food-crime/report-food-crime", site: "foodstandards.gov.scot"}
];
