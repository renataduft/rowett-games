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
      { protein: "Nebulin",    peptide: "SQTEEDCFLHAR" },
      { protein: "Galectin",   peptide: "LNLEAINYDFK" },
      { protein: "Hemoglobin", peptide: "KPEAEQGTGEAK" }
    ]},
  chicken: { name: "Chicken", animal: "chicken", img: "assets/chicken.jpg", colour: "#e3a92b",
    looks: "Pale pink raw, white cooked", feel: "Tender, less fibrous, high shrinkage, juicy",
    markers: [
      { protein: "Hemoglobin",      peptide: "TYFPHFDLSPVR" },
      { protein: "Heat shock protein", peptide: "LLPSESAGSPYGR" },
      { protein: "Creatine kinase", peptide: "GTGGVDISNADR" }
    ]},
  pork:    { name: "Pork",    animal: "pig",     img: "assets/pork.jpg",    colour: "#4f9a6b",
    looks: "Light pink raw, pale grey cooked", feel: "Softer, grained, juicy, higher water loss",
    markers: [
      { protein: "Carbonic anhydrase", peptide: "HPDGVAVVGIFLK" },
      { protein: "Myoglobin",          peptide: "GHHEAELTPHATK" },
      { protein: "Albumin",            peptide: "TVLGNFAAFVQK" }
    ]},
  lamb:    { name: "Lamb",    animal: "sheep",   img: "assets/lamb.jpg",    colour: "#8a5a86",
    looks: "Darker red raw, rich brown cooked", feel: "Firm, fibrous, slightly oily, low water loss",
    markers: [
      { protein: "AHNAK",                    peptide: "LSIPDVDHVK" },
      { protein: "Galectin",                 peptide: "FEAHGDINTCNSK" },
      { protein: "Phosphopyruvate hydratase", peptide: "YITPDELADLYK" }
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
    explain: "The fingerprints only matched beef, so the animal is correct. But beef should lose little water, and this meat released lots of water when cooked. Adding water makes meat weigh more, so shoppers pay more for less meat."
  }
];

/* Levels */
var LEVELS = [
  { id: 1, name: "Rookie",          age: "Age 6+",  icon: "🔍", desc: "Match the colourful fingerprints to the right animal." },
  { id: 2, name: "Detective",       age: "Age 9+",  icon: "🕵️", desc: "Open the clues, test the peptides and solve 3 cases." },
  { id: 3, name: "Chief Inspector", age: "Age 12+", icon: "🏅", desc: "Read the letters, search the MEATiCode and name the fraud." }
];
