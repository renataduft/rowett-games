/* =====================================================================
   MEAT ID LAB  -  game content
   Edit this file to change the reference card, the cases and the clues.
   Everything the game shows comes from here.
   ===================================================================== */

/* The MEATiCode (from Renata's "Detective Toolkit Guide"): each animal, what its meat
   looks and feels like, and its peptide "fingerprints".
   A peptide in a case must appear here EXACTLY (same letters) to be matched. */
var SPECIES = {
  beef:    { name: "Beef",    animal: "cow",     img: "assets/beef.jpg",    colour: "#c8613a",
    looks: "Darker red raw, brown-grey cooked", feel: "Dense, fibrous, firm, low water loss",
    markers: [
      { protein: "Nebulin",    peptide: "SQTEEDCFLHAR" , fact: "Nebulin is a giant protein that works like a ruler inside muscle. It helps each muscle fibre grow to the right length." },
      { protein: "Galectin",   peptide: "LNLEAINYDFK" , fact: "Galectins are proteins that stick to sugars on the outside of cells, a bit like Velcro." },
      { protein: "Hemoglobin", peptide: "KPEAEQGTGEAK" , fact: "Hemoglobin is the protein that makes blood red. It carries oxygen from your lungs to the rest of your body." }
    ]},
  chicken: { name: "Chicken", animal: "chicken", img: "assets/chicken.jpg", colour: "#e3a92b",
    looks: "Pale pink raw, white cooked", feel: "Tender, less fibrous, high shrinkage, juicy",
    markers: [
      { protein: "Hemoglobin",      peptide: "TYFPHFDLSPVR" , fact: "Every animal has hemoglobin, but the letters are slightly different in each one. That's why it works as a fingerprint!" },
      { protein: "Heat shock protein", peptide: "LLPSESAGSPYGR" , fact: "Heat shock proteins help other proteins keep their shape when a cell gets too hot or stressed." },
      { protein: "Creatine kinase", peptide: "GTGGVDISNADR" , fact: "Creatine kinase gives muscles a quick burst of energy, like when a chicken flaps its wings." }
    ]},
  pork:    { name: "Pork",    animal: "pig",     img: "assets/pork.jpg",    colour: "#4f9a6b",
    looks: "Light pink raw, pale grey cooked", feel: "Softer, grained, juicy, higher water loss",
    markers: [
      { protein: "Carbonic anhydrase", peptide: "HPDGVAVVGIFLK" , fact: "Carbonic anhydrase is one of the fastest proteins we know. It helps the body get rid of carbon dioxide." },
      { protein: "Myoglobin",          peptide: "GHHEAELTPHATK" , fact: "Myoglobin stores oxygen inside muscles. More myoglobin makes meat look redder." },
      { protein: "Albumin",            peptide: "TVLGNFAAFVQK" , fact: "Albumin is the most common protein in blood. Egg white has a similar protein called ovalbumin." }
    ]},
  lamb:    { name: "Lamb",    animal: "sheep",   img: "assets/lamb.jpg",    colour: "#8a5a86",
    looks: "Darker red raw, rich brown cooked", feel: "Firm, fibrous, slightly oily, low water loss",
    markers: [
      { protein: "AHNAK",                    peptide: "LSIPDVDHVK" , fact: "AHNAK is a huge protein that helps keep the walls of cells strong." },
      { protein: "Galectin",                 peptide: "FEAHGDINTCNSK" , fact: "Galectin is in lamb too, but its letters are a little different from beef galectin. Tiny differences reveal the animal!" },
      { protein: "Phosphopyruvate hydratase", peptide: "YITPDELADLYK" , fact: "Phosphopyruvate hydratase (also called enolase) helps cells turn sugar into energy." }
    ]}
};
var SPECIES_ORDER = ["beef", "chicken", "pork", "lamb"];

/* Kinds of food fraud (used in the hardest level). */
var FRAUD_TYPES = {
  hidden:  { label: "A hidden meat that is not on the label", icon: "🕵️" },
  swapped: { label: "A meat on the label was swapped for a different meat", icon: "🔄" },
  water:   { label: "Extra water was added",                  icon: "💧" },
  honest:  { label: "The label is honest",                    icon: "✅" }
};

/* The cases. Clue text comes from Renata's clue cards.
   "say" = short text the read-aloud voice may speak. Long facts are never read aloud. */
var CASES = [
  {
    id: "meatballs", title: "The Mysterious Meatballs", product: "Meatballs", img: "assets/meatballs.jpg",
    label: ["beef", "pork"],
    clues: [
      { type: "ingredients", title: "Ingredients",      text: "Beef, wheat flour, pork, onion, water, salt, parsley, garlic purée." },
      { type: "colour",      title: "Colour evidence",  text: "Raw meatballs have a darker red colour, but they appear lighter once cooked." },
      { type: "texture",     title: "Texture",          text: "Firm and juicy. Released a little water." },
      { type: "note",        title: "Sherlocow's note", text: "The meatballs were firm and juicy, but interestingly, they shrank." },
      { type: "lab",         title: "Lab results",      text: "Proteins nebulin and albumin showed high intensity. Hemoglobin levels were low." }
    ],
    peptides: ["LNLEAINYDFK", "GHHEAELTPHATK", "TYFPHFDLSPVR"],
    answer: { present: ["beef", "pork", "chicken"], fraud: ["hidden"] },
    verdict: "Chicken was hiding in the meatballs! The label only says beef and pork.",
    talk: ["Why do you think someone would add cheaper chicken to meatballs?", "Who might be upset to find chicken in food that says beef and pork?"],
    why: "Someone who doesn't eat chicken, or can't eat it, would eat it without knowing. And shoppers paid for beef and pork, but got cheaper meat.",
    explain: "We found beef and pork fingerprints, just like the label says, but also a chicken hemoglobin fingerprint. That is why the meatballs shrank: chicken shrinks a lot when cooked. Cheaper chicken was mixed in without telling anyone."
  },
  {
    id: "doner", title: "The Doubtful Doner", product: "Doner kebab", img: "assets/doner.jpg",
    label: ["chicken", "lamb"],
    clues: [
      { type: "ingredients", title: "Ingredients",      text: "Water, chicken, spices, chicken fat, lamb, garlic powder, colourings." },
      { type: "colour",      title: "Colour evidence",  text: "Raw meat appears pinkish. Cooked meat becomes darker." },
      { type: "texture",     title: "Texture",          text: "Juicy, tender and fatty." },
      { type: "note",        title: "Sherlocow's note", text: "The texture and colour indicate that there is lamb." },
      { type: "lab",         title: "Lab results",      text: "Proteins creatine kinase, hemoglobin and albumin were detected." }
    ],
    peptides: ["GTGGVDISNADR", "TYFPHFDLSPVR", "TVLGNFAAFVQK"],
    answer: { present: ["chicken", "pork"], fraud: ["swapped"] },
    verdict: "The lamb was swapped for pork! The label promises chicken and lamb, but there is no lamb at all.",
    talk: ["Why could this swap be a big problem for someone who doesn't eat pork?", "Sherlocow thought the colour and texture showed lamb. Why is it good to check with science too?"],
    why: "Many people, such as Muslim and Jewish people, do not eat pork because of their religion. A swap like this means they could eat pork without knowing. Shoppers also paid for lamb and didn't get it.",
    explain: "Colour and texture can trick even a detective. The protein fingerprints matched chicken and pork, but not lamb. The lamb on the label was swapped for pork."
  },
  {
    id: "cottagepie", title: "The Soggy Cottage Pie", product: "Cottage pie", img: "assets/cottagepie.jpg",
    label: ["beef"],
    clues: [
      { type: "ingredients", title: "Ingredients",      text: "Mashed potato, water, butter, salt, beef, carrots, peas, onion." },
      { type: "colour",      title: "Colour evidence",  text: "After cooking, the meat has a darker colour." },
      { type: "texture",     title: "Texture",          text: "Firm and fibrous. Released water when cooked." },
      { type: "note",        title: "Sherlocow's note", text: "The label states \"beef\", but what is this water?" },
      { type: "lab",         title: "Lab results",      text: "High-intensity protein hemoglobin was detected." }
    ],
    peptides: ["SQTEEDCFLHAR", "KPEAEQGTGEAK"],
    answer: { present: ["beef"], fraud: ["water"] },
    verdict: "It really is beef, but extra water was pumped in to make the meat heavier.",
    talk: ["Is adding water to meat fair? Why or why not?", "How could a shopper notice that meat has extra water in it?"],
    why: "Water costs much less than meat. Shoppers pay meat prices for water, and their dinner has less of the protein they need to grow.",
    explain: "The fingerprints only matched beef, so the animal is correct. But beef should lose little water, and this meat released lots of water when cooked. Adding water makes meat weigh more, so shoppers pay more for less meat."
  }
];

/* "Why does it matter?" briefing from Sherlocow. Shown before the cases and from the home page.
   "say" is the short line read aloud; "text" is shown only. */
var WHY_IT_MATTERS = [
  { icon: "🏷️", title: "Labels should tell the truth", say: "Labels should tell the truth.",
    text: "When you buy food, you can't see every ingredient inside. You trust the label. Food fraud is when someone changes the food or the label on purpose to trick people, usually to make more money." },
  { icon: "🤧", title: "Keeping people safe", say: "Keeping people safe.",
    text: "Some people get ill from certain foods. If a hidden ingredient is not on the label, they cannot avoid it. Meat from an unknown place may also not have been checked for safety." },
  { icon: "🕌", title: "Respecting beliefs and choices", say: "Respecting beliefs and choices.",
    text: "Many people do not eat some meats because of their religion or beliefs. For example, Muslim and Jewish people do not eat pork, Hindus usually do not eat beef, and vegetarians eat no meat at all. A wrong label takes away their choice." },
  { icon: "💷", title: "Paying a fair price", say: "Paying a fair price.",
    text: "Cheap meat, or water, sold as expensive meat means shoppers pay too much. Honest farmers and shops also lose out." },
  { icon: "🐴", title: "It really happened", say: "It really happened.",
    text: "In 2013, scientists in Ireland tested beef burgers and found horse meat in some of them. More tests in the UK and Europe found horse meat in other foods labelled as beef. Since then, food testing has become much stronger." },
  { icon: "🔬", title: "Scientists to the rescue", say: "Scientists to the rescue.",
    text: "Scientists like the ones at the Rowett Institute use mass spectrometry to read protein fingerprints, even in cooked and mixed food. That helps make sure the food on our plates is what the label says." }
];

/* General questions for grown-ups to talk through with children (end of game and printable pack). */
var TALK_GENERAL = [
  "Why might someone sell the wrong meat on purpose?",
  "Who could be harmed if a food label is wrong?",
  "How would you feel if your food was not what the label said?",
  "Why are proteins better clues than colour or texture in cooked food?",
  "What could shops and food companies do to make sure their labels are true?"
];

/* Levels */
var LEVELS = [
  { id: 1, name: "Rookie",          age: "Age 6+",  icon: "🔍", desc: "Match the colourful fingerprints to the right animal." },
  { id: 2, name: "Detective",       age: "Age 9+",  icon: "🕵️", desc: "Open the clues, test the peptides and solve 3 cases." },
  { id: 3, name: "Chief Inspector", age: "Age 12+", icon: "🏅", desc: "Read the letters, search the MEATiCode and name the fraud." }
];
