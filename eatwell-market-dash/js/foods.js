/* =====================================================================
   FOOD DATA for "Eatwell Market Dash"
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding needed):
   - To change a fact or a name, edit the text between the quotes.
   - To move a food to another stall, change its group.
     Groups: fruitveg, starchy, protein, dairy, oils, lessoften
   - level says how hard a food is: 1 = everyday food every child knows,
     2 = a bit harder, 3 = tricky (only in the last levels).
   - To remove a food, delete its whole { ... }, line.
   - To add a food, copy a line, give it a new id and name.
     You can reuse another food's picture with  pic:"apple"
   - Save the file and refresh the game page to see the changes.
   ===================================================================== */

var GAME_SETTINGS = {
  title: "Eatwell Market Dash",
  readAloud: true          // read words aloud at the start (players can switch it off)
};

/* The six market stalls. Colours follow the UK Eatwell Guide.
   signPics: the pictures shown on the stall's sign, to help children who can't read yet.
   say: how the read-aloud voice names the stall. */
var GROUPS = [
  {id:"fruitveg",  name:"Fruit & veg", say:"fruit and vegetables", colour:"#3fa535", signPics:["apple","carrots"], amount:"Eat lots: at least 5 a day"},
  {id:"starchy",   name:"Bread, rice, potatoes & pasta", short:"Starchy foods", say:"bread, rice, potatoes and pasta", colour:"#f6a800", signPics:["bread","potato"], amount:"Eat lots: base meals on these"},
  {id:"protein",   name:"Beans, fish, eggs & meat", short:"Protein foods", say:"beans, fish, eggs and meat", colour:"#e8508a", signPics:["egg","fish"], amount:"Eat some"},
  {id:"dairy",     name:"Milk, cheese & yoghurt", short:"Dairy", say:"milk, cheese and yoghurt", colour:"#2e9bd6", signPics:["milk","cheese"], amount:"Eat some"},
  {id:"oils",      name:"Oils & spreads", say:"oils and spreads", colour:"#9b59c9", signPics:["oildrop"], amount:"Use only a little"},
  {id:"lessoften", name:"Eat less often", say:"eat less often", colour:"#7b8794", signPics:["cake","chocolate"], amount:"Treats: small amounts, now and then"}
];

/* The levels, from easiest to hardest. Finishing a level unlocks the next one.
   groups: which stalls are open.  foodsPerGroup: foods of each kind in the round.
   maxLevel: the hardest foods allowed (see "level" on each food).
   helpAfter: wrong tries before the arrow shows the right stall. */
var LEVELS = [
  {title:"Everyday or treat?",     groups:["fruitveg","lessoften"], foodsPerGroup:3, maxLevel:1, helpAfter:1},
  {title:"Fill your plate",        groups:["fruitveg","starchy","dairy"], foodsPerGroup:2, maxLevel:1, helpAfter:1},
  {title:"More stalls",            groups:["fruitveg","starchy","protein","dairy","lessoften"], foodsPerGroup:2, maxLevel:2, helpAfter:2},
  {title:"The whole Eatwell Guide",groups:["fruitveg","starchy","protein","dairy","oils","lessoften"], foodsPerGroup:2, maxLevel:3, helpAfter:2},
  {title:"Market master",          groups:["fruitveg","starchy","protein","dairy","oils","lessoften"], foodsPerGroup:3, maxLevel:3, helpAfter:2, trickyFirst:true}
];

var FOODS = [
  {id:"banana", name:"Banana", group:"fruitveg", level:1,
   fact:"One banana counts as one of your 5 A Day. Bananas have potassium, which helps your heart."},
  {id:"apple", name:"Apple", group:"fruitveg", level:1,
   fact:"Eat the skin too! That is where lots of the fibre is."},
  {id:"carrots", name:"Carrot sticks", group:"fruitveg", level:1,
   fact:"Crunchy carrot sticks are a great snack and count towards your 5 A Day."},
  {id:"broccoli", name:"Broccoli", group:"fruitveg", level:1,
   fact:"Broccoli has vitamin C and fibre. The little trees are packed with goodness!"},
  {id:"tomato", name:"Tomato", group:"fruitveg", level:2,
   fact:"Tomatoes are fruits! They count towards your 5 A Day, fresh or tinned."},
  {id:"peas", name:"Peas", group:"fruitveg", level:2,
   fact:"Frozen peas count too. Frozen vegetables are just as good for you as fresh."},
  {id:"raisins", name:"Raisins", group:"fruitveg", level:3,
   fact:"Dried fruit counts towards 5 A Day, but it is sticky and sugary, so eat it with meals to protect your teeth."},
  {id:"juice", name:"Orange juice", group:"fruitveg", level:3,
   fact:"Juice only counts as one of your 5 A Day once a day, and a small glass (150ml) is enough."},
  {id:"strawberries", name:"Strawberries", group:"fruitveg", level:1,
   fact:"Strawberries are full of vitamin C, which helps your body heal cuts."},
  {id:"bread", name:"Bread", group:"starchy", level:1,
   fact:"Wholemeal bread has more fibre than white bread. Fibre helps your tummy work well."},
  {id:"pasta", name:"Pasta", group:"starchy", level:1,
   fact:"Pasta gives you energy to run and play. Wholewheat pasta has extra fibre."},
  {id:"rice", name:"Rice", group:"starchy", level:1,
   fact:"Starchy foods like rice should make up about a third of what we eat."},
  {id:"potato", name:"Potato", group:"starchy", level:2,
   fact:"Potatoes are starchy foods. Leave the skin on for more fibre."},
  {id:"porridge", name:"Porridge oats", group:"starchy", level:2,
   fact:"Porridge is a warm, filling breakfast. Oats give you slow-release energy."},
  {id:"cereal", name:"Breakfast cereal", group:"starchy", level:2,
   fact:"Cereal gives you energy for the morning. Pick ones with less sugar."},
  {id:"beans", name:"Baked beans", group:"protein", level:3,
   fact:"Beans are full of protein and fibre. Lower-salt, lower-sugar tins are best."},
  {id:"egg", name:"Egg", group:"protein", level:1,
   fact:"Eggs have protein to help your body grow and repair itself."},
  {id:"fish", name:"Fish", group:"protein", level:1,
   fact:"Try to eat fish twice a week. Oily fish like salmon is good for your heart and brain."},
  {id:"chicken", name:"Chicken", group:"protein", level:1,
   fact:"Chicken is a protein food. Taking the skin off cuts down the fat."},
  {id:"peanuts", name:"Peanuts", group:"protein", level:3,
   fact:"Nuts give you protein, fibre and iron. Unsalted ones are the best choice."},
  {id:"milk", name:"Milk", group:"dairy", level:1,
   fact:"Milk has calcium, which helps build strong bones and teeth."},
  {id:"yoghurt", name:"Yoghurt", group:"dairy", level:1,
   fact:"Yoghurt has calcium and protein. Plain yoghurt with fruit has less added sugar."},
  {id:"cheese", name:"Cheese", group:"dairy", level:1,
   fact:"Cheese has calcium, but it can be salty and fatty, so a small piece is plenty."},
  {id:"oil", name:"Olive oil", group:"oils", level:2,
   fact:"Oils like olive and rapeseed oil are healthier fats, but we only need a little."},
  {id:"rapeseed", name:"Rapeseed oil", group:"oils", level:3,
   fact:"Rapeseed oil is grown in fields in Scotland! It is a healthier oil, but we only need a little."},
  {id:"spread", name:"Sunflower spread", group:"oils", level:3,
   fact:"Spreads made from plant oils are better than butter. Spread them thinly!"},
  {id:"crisps", name:"Crisps", group:"lessoften", level:1,
   fact:"Crisps are high in fat and salt. They are a treat, not an everyday snack."},
  {id:"cola", name:"Cola", group:"lessoften", level:1,
   fact:"A can of cola has about nine teaspoons of sugar. Water and milk are the best drinks."},
  {id:"chocolate", name:"Chocolate", group:"lessoften", level:1,
   fact:"Chocolate is high in sugar and fat, so enjoy it now and then, in small amounts."},
  {id:"digestives", name:"Biscuits", group:"lessoften", level:2,
   fact:"Biscuits are made with sugar and fat. They are not part of the Eatwell Guide plate."},
  {id:"sweets", name:"Lollipop", group:"lessoften", level:1,
   fact:"Lollipops are pure sugar, which is bad for teeth. Keep sweets for now and then."},
  {id:"cake", name:"Cake", group:"lessoften", level:1,
   fact:"Cake is a party food! Enjoy it on special days, in small amounts."}
];

/* Pictures (drawn in SVG, 100 x 100). You don't need to touch these. */
var PICTURES = {
  banana: "<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M18 30c4 30 26 48 56 44 6-1 9 3 6 6-34 12-66-8-70-46z\" fill=\"#f2c200\"/><path d=\"M18 30c8 26 30 40 58 42-30 8-54-12-58-42z\" fill=\"#ffe14d\"/><path d=\"M14 26l6 6 4-3-6-7z\" fill=\"#6b4a1e\"/><path d=\"M80 78l5 1-1 4-5-2z\" fill=\"#6b4a1e\"/>",
  juice: "<ellipse cx=\"50\" cy=\"90\" rx=\"24\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M28 18h44l-6 70H34z\" fill=\"#e9f4f7\" stroke=\"#9cc3cc\" stroke-width=\"2\"/><path d=\"M31 36h38l-4 50H35z\" fill=\"#ff9a1f\"/><path d=\"M31 36h38l-1 8H32z\" fill=\"#ffc04d\"/><circle cx=\"70\" cy=\"22\" r=\"11\" fill=\"#ff8a00\"/><circle cx=\"70\" cy=\"22\" r=\"7\" fill=\"#ffc04d\"/><path d=\"M70 15v14M63 22h14M65 17l10 10M75 17l-10 10\" stroke=\"#ff8a00\" stroke-width=\"1.2\"/>",
  raisins: "<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M26 30h48v54H26z\" fill=\"#d9332b\"/><path d=\"M26 30h48v10H26z\" fill=\"#b2241e\"/><circle cx=\"50\" cy=\"58\" r=\"13\" fill=\"#ffd84a\"/><ellipse cx=\"38\" cy=\"24\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M35 23q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"48\" cy=\"20\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M45 19q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"58\" cy=\"25\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M55 24q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"44\" cy=\"28\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M41 27q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"54\" cy=\"30\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M51 29q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"64\" cy=\"28\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M61 27q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"34\" cy=\"28\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M31 27q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/>",
  crisps: "<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M24 14l52 0-4 10 4 54-4 10H28l-4-10 4-54z\" fill=\"#2a7de1\"/><path d=\"M28 24h44v6H28zM28 72h44v6H28z\" fill=\"#1c5fb0\"/><ellipse cx=\"50\" cy=\"50\" rx=\"15\" ry=\"12\" fill=\"#ffd66b\"/><path d=\"M38 48q12-8 24 2M40 55q10-5 20 0\" stroke=\"#e0a92b\" stroke-width=\"2\" fill=\"none\"/>",
  milk: "<ellipse cx=\"50\" cy=\"90\" rx=\"22\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M30 16h40l-5 72H35z\" fill=\"#e9f4f7\" stroke=\"#9cc3cc\" stroke-width=\"2\"/><path d=\"M32 30h36l-4 56H36z\" fill=\"#fff\"/><path d=\"M32 30h36\" stroke=\"#d5e6ea\" stroke-width=\"3\"/><path d=\"M60 34l3 48\" stroke=\"#eef6f8\" stroke-width=\"3\"/>",
  yoghurt: "<ellipse cx=\"50\" cy=\"88\" rx=\"26\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M24 30h52l-7 56H31z\" fill=\"#fff\" stroke=\"#d8c9d6\" stroke-width=\"2\"/><path d=\"M27 48h46l-2 16H29z\" fill=\"#e6417a\"/><ellipse cx=\"50\" cy=\"30\" rx=\"27\" ry=\"6\" fill=\"#ff8fb4\"/><ellipse cx=\"50\" cy=\"29\" rx=\"20\" ry=\"3.5\" fill=\"#ffc2d6\"/><circle cx=\"42\" cy=\"56\" r=\"3\" fill=\"#fff\"/><circle cx=\"58\" cy=\"56\" r=\"3\" fill=\"#fff\"/>",
  digestives: "<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><ellipse cx=\"50\" cy=\"76\" rx=\"30\" ry=\"9\" fill=\"#a8682a\"/><ellipse cx=\"50\" cy=\"70\" rx=\"30\" ry=\"9\" fill=\"#d9974a\"/><ellipse cx=\"50\" cy=\"64\" rx=\"30\" ry=\"9\" fill=\"#a8682a\"/><ellipse cx=\"50\" cy=\"58\" rx=\"30\" ry=\"9\" fill=\"#d9974a\"/><ellipse cx=\"50\" cy=\"52\" rx=\"30\" ry=\"9\" fill=\"#a8682a\"/><ellipse cx=\"50\" cy=\"46\" rx=\"30\" ry=\"9\" fill=\"#d9974a\"/><circle cx=\"38\" cy=\"44\" r=\"1.6\" fill=\"#a8682a\"/><circle cx=\"50\" cy=\"42\" r=\"1.6\" fill=\"#a8682a\"/><circle cx=\"62\" cy=\"45\" r=\"1.6\" fill=\"#a8682a\"/><circle cx=\"44\" cy=\"49\" r=\"1.6\" fill=\"#a8682a\"/><circle cx=\"57\" cy=\"49\" r=\"1.6\" fill=\"#a8682a\"/>",
  peanuts: "<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><g transform=\"translate(34 60) rotate(-20)\"><ellipse cx=\"-7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"6\" fill=\"#e2b46e\"/><path d=\"M-12-2q4 3 8 0M4-2q4 3 8 0\" stroke=\"#b98741\" fill=\"none\"/></g><g transform=\"translate(62 52) rotate(25)\"><ellipse cx=\"-7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"6\" fill=\"#e2b46e\"/><path d=\"M-12-2q4 3 8 0M4-2q4 3 8 0\" stroke=\"#b98741\" fill=\"none\"/></g><g transform=\"translate(48 74) rotate(0)\"><ellipse cx=\"-7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"6\" fill=\"#e2b46e\"/><path d=\"M-12-2q4 3 8 0M4-2q4 3 8 0\" stroke=\"#b98741\" fill=\"none\"/></g>",
  cola: "<ellipse cx=\"50\" cy=\"90\" rx=\"20\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><rect x=\"32\" y=\"16\" width=\"36\" height=\"72\" rx=\"6\" fill=\"#5b3a8c\"/><rect x=\"34\" y=\"14\" width=\"32\" height=\"6\" rx=\"3\" fill=\"#c7cdd1\"/><rect x=\"34\" y=\"84\" width=\"32\" height=\"6\" rx=\"3\" fill=\"#c7cdd1\"/><rect x=\"32\" y=\"40\" width=\"36\" height=\"22\" fill=\"#3a2218\"/><circle cx=\"44\" cy=\"50\" r=\"3\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"54\" cy=\"46\" r=\"2\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"56\" cy=\"56\" r=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"58\" y=\"22\" width=\"4\" height=\"58\" rx=\"2\" fill=\"#fff\" opacity=\".25\"/>",
  carrots: "<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><g transform=\"rotate(-14 30 60)\"><rect x=\"25\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"25\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(-4 44 60)\"><rect x=\"39\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"39\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(6 58 60)\"><rect x=\"53\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"53\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(16 70 60)\"><rect x=\"65\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"65\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g>",
  apple: "<ellipse cx=\"50\" cy=\"88\" rx=\"26\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M50 30c-14-8-34 0-32 24 2 22 18 36 32 30 14 6 30-8 32-30 2-24-18-32-32-24z\" fill=\"#e2332b\"/><path d=\"M30 44c-4 8-2 18 4 26\" stroke=\"#ff7a6e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M50 32q0-12 6-18\" stroke=\"#6b4a1e\" stroke-width=\"3\" fill=\"none\"/><path d=\"M56 20q14-8 20 4-12 6-20-4z\" fill=\"#3f9b3a\"/>",
  chocolate: "<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><rect x=\"22\" y=\"22\" width=\"56\" height=\"62\" rx=\"3\" fill=\"#6b3a1f\"/><rect x=\"26\" y=\"26\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"26\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"26\" y=\"40\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"40\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"26\" y=\"54\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"54\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><path d=\"M22 64h56v20H22z\" fill=\"#7a2fb0\"/><path d=\"M22 64h56v4H22z\" fill=\"#9c55d0\"/>",
  broccoli: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M43 52h14l5 34H38z\" fill=\"#8cc152\"/><path d=\"M46 54h4l1 30h-6z\" fill=\"#a8d672\"/><circle cx=\"33\" cy=\"44\" r=\"14\" fill=\"#2e8b3a\"/><circle cx=\"30\" cy=\"41\" r=\"7.700000000000001\" fill=\"#43a84f\"/><circle cx=\"50\" cy=\"32\" r=\"17\" fill=\"#2e8b3a\"/><circle cx=\"47\" cy=\"29\" r=\"9.350000000000001\" fill=\"#43a84f\"/><circle cx=\"67\" cy=\"44\" r=\"14\" fill=\"#2e8b3a\"/><circle cx=\"64\" cy=\"41\" r=\"7.700000000000001\" fill=\"#43a84f\"/><circle cx=\"41\" cy=\"55\" r=\"11\" fill=\"#2e8b3a\"/><circle cx=\"38\" cy=\"52\" r=\"6.050000000000001\" fill=\"#43a84f\"/><circle cx=\"59\" cy=\"55\" r=\"11\" fill=\"#2e8b3a\"/><circle cx=\"56\" cy=\"52\" r=\"6.050000000000001\" fill=\"#43a84f\"/>",
  tomato: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><circle cx=\"50\" cy=\"56\" r=\"30\" fill=\"#e8372c\"/><circle cx=\"39\" cy=\"46\" r=\"8\" fill=\"#ff7a6e\"/><path d=\"M50 30l5-9 3 10 10-3-8 8 8 5-11 0-2 8-5-8-8 4 4-8-9-4 10-1z\" fill=\"#3f9b3a\"/>",
  peas: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M12 62q38-34 76-6-36 30-76 6z\" fill=\"#5daa3a\"/><path d=\"M18 60q32-24 64-4\" stroke=\"#3e8a26\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"26\" cy=\"58\" r=\"6.5\" fill=\"#8fd65a\"/><circle cx=\"24\" cy=\"56\" r=\"2.2\" fill=\"#c3f09a\"/><circle cx=\"38\" cy=\"56\" r=\"6.5\" fill=\"#8fd65a\"/><circle cx=\"36\" cy=\"54\" r=\"2.2\" fill=\"#c3f09a\"/><circle cx=\"50\" cy=\"56\" r=\"6.5\" fill=\"#8fd65a\"/><circle cx=\"48\" cy=\"54\" r=\"2.2\" fill=\"#c3f09a\"/><circle cx=\"62\" cy=\"56\" r=\"6.5\" fill=\"#8fd65a\"/><circle cx=\"60\" cy=\"54\" r=\"2.2\" fill=\"#c3f09a\"/><circle cx=\"74\" cy=\"58\" r=\"6.5\" fill=\"#8fd65a\"/><circle cx=\"72\" cy=\"56\" r=\"2.2\" fill=\"#c3f09a\"/><path d=\"M86 56q6-4 8-12\" stroke=\"#3e8a26\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>",
  bread: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M20 44q-6-26 30-26t30 26q-2 4-6 4v38H26V48q-4 0-6-4z\" fill=\"#c98a3d\"/><path d=\"M27 46q-4-20 23-20t23 20v36H27z\" fill=\"#ffe4ad\"/><path d=\"M36 52q4-2 6 1M55 62q4-2 6 1M42 72q4-2 6 1\" stroke=\"#e8c98a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>",
  pasta: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 52h72q-4 34-36 34T14 52z\" fill=\"#e2332b\"/><path d=\"M14 52h72\" stroke=\"#b2241e\" stroke-width=\"3\"/><ellipse cx=\"50\" cy=\"52\" rx=\"36\" ry=\"7\" fill=\"#b2241e\"/><g transform=\"rotate(-30 30 44)\"><rect x=\"21\" y=\"40\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g><g transform=\"rotate(20 44 38)\"><rect x=\"35\" y=\"34\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g><g transform=\"rotate(-10 58 42)\"><rect x=\"49\" y=\"38\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g><g transform=\"rotate(35 70 46)\"><rect x=\"61\" y=\"42\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g><g transform=\"rotate(60 38 50)\"><rect x=\"29\" y=\"46\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g><g transform=\"rotate(0 52 48)\"><rect x=\"43\" y=\"44\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g><g transform=\"rotate(-40 64 52)\"><rect x=\"55\" y=\"48\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#f6c95a\" stroke=\"#d9a62e\" stroke-width=\"1.2\"/></g>",
  rice: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 52h72q-4 34-36 34T14 52z\" fill=\"#2a7de1\"/><path d=\"M22 66h56\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".5\"/><path d=\"M16 52q4-24 34-24t34 24z\" fill=\"#fff\"/><ellipse cx=\"30\" cy=\"46\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"40\" cy=\"38\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"50\" cy=\"34\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"60\" cy=\"38\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"70\" cy=\"46\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"44\" cy=\"46\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"56\" cy=\"46\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"36\" cy=\"48\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"64\" cy=\"48\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/><ellipse cx=\"50\" cy=\"42\" rx=\"3\" ry=\"1.4\" fill=\"#e7e1d2\"/>",
  potato: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M18 58q-2-26 30-30t36 22q2 30-34 32T18 58z\" fill=\"#c7914f\"/><path d=\"M26 52q4-16 24-18\" stroke=\"#e0b277\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"62\" r=\"2\" fill=\"#8a5d2a\"/><circle cx=\"60\" cy=\"48\" r=\"2\" fill=\"#8a5d2a\"/><circle cx=\"64\" cy=\"68\" r=\"2\" fill=\"#8a5d2a\"/><circle cx=\"46\" cy=\"74\" r=\"2\" fill=\"#8a5d2a\"/>",
  porridge: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 50h72q-4 36-36 36T14 50z\" fill=\"#ff8a00\"/><ellipse cx=\"50\" cy=\"50\" rx=\"36\" ry=\"8\" fill=\"#f3e3c0\"/><ellipse cx=\"50\" cy=\"49\" rx=\"30\" ry=\"5\" fill=\"#fff3da\"/><circle cx=\"40\" cy=\"48\" r=\"4\" fill=\"#5a2c4a\"/><circle cx=\"58\" cy=\"50\" r=\"4\" fill=\"#3b5bdb\"/><circle cx=\"50\" cy=\"46\" r=\"3.5\" fill=\"#e2332b\"/><path d=\"M70 40l14-24\" stroke=\"#c7cdd1\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  egg: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M16 60q-2-24 22-28 10-14 28-6 22 4 20 28 2 22-26 24-38 4-44-18z\" fill=\"#fff\" stroke=\"#e6e1d6\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"56\" r=\"14\" fill=\"#ffb300\"/><circle cx=\"45\" cy=\"51\" r=\"4.5\" fill=\"#ffe08a\"/>",
  fish: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 56q22-26 52-12l16-14-2 24 2 24-16-14q-30 16-52-8z\" fill=\"#ff8a6b\"/><path d=\"M14 56q22-26 52-12-26 2-52 12z\" fill=\"#ffb199\"/><circle cx=\"28\" cy=\"52\" r=\"4\" fill=\"#1d2b26\"/><circle cx=\"27\" cy=\"51\" r=\"1.3\" fill=\"#fff\"/><path d=\"M44 46q4 10 0 20M54 46q4 10 0 20\" stroke=\"#e0664a\" stroke-width=\"2\" fill=\"none\"/>",
  beans: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 54h72q-4 32-36 32T14 54z\" fill=\"#fff\" stroke=\"#d8d8d8\" stroke-width=\"2\"/><ellipse cx=\"50\" cy=\"54\" rx=\"36\" ry=\"8\" fill=\"#e2552b\"/><ellipse cx=\"30\" cy=\"50\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"38\" cy=\"54\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"46\" cy=\"48\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"54\" cy=\"53\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"62\" cy=\"48\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"70\" cy=\"52\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"42\" cy=\"56\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"58\" cy=\"56\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/><ellipse cx=\"50\" cy=\"51\" rx=\"4.5\" ry=\"3\" fill=\"#f7a04a\"/>",
  chicken: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M64 36l14-12q6-4 9 1 4 5-2 9l-12 12z\" fill=\"#f2ead8\"/><circle cx=\"84\" cy=\"24\" r=\"5\" fill=\"#f2ead8\"/><circle cx=\"88\" cy=\"30\" r=\"5\" fill=\"#f2ead8\"/><path d=\"M20 70q-8-26 18-38 22-8 32 6 8 16-8 32-22 16-42 0z\" fill=\"#c9762e\"/><path d=\"M28 58q2-16 18-20\" stroke=\"#e8a05a\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>",
  cheese: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 50l58-22 16 22v32H14z\" fill=\"#ffc93a\"/><path d=\"M14 50l58-22 16 22z\" fill=\"#ffe082\"/><circle cx=\"30\" cy=\"64\" r=\"5\" fill=\"#e8a917\"/><circle cx=\"56\" cy=\"70\" r=\"7\" fill=\"#e8a917\"/><circle cx=\"74\" cy=\"60\" r=\"4\" fill=\"#e8a917\"/><circle cx=\"62\" cy=\"40\" r=\"3.5\" fill=\"#f2c24a\"/>",
  oil: "<ellipse cx=\"50\" cy=\"90\" rx=\"20\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><rect x=\"44\" y=\"6\" width=\"12\" height=\"8\" rx=\"2\" fill=\"#3f9b3a\"/><path d=\"M45 14h10v12q12 8 12 22v36q0 4-4 4H37q-4 0-4-4V48q0-14 12-22z\" fill=\"#d7e8a2\" stroke=\"#a9c25a\" stroke-width=\"2\"/><path d=\"M34 52h32v32q0 2-2 2H36q-2 0-2-2z\" fill=\"#c9d64a\"/><rect x=\"38\" y=\"56\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#fff\"/><ellipse cx=\"50\" cy=\"65\" rx=\"7\" ry=\"5\" fill=\"#6f8f2a\"/>",
  spread: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M18 44h64l-4 40H22z\" fill=\"#ffe9a8\" stroke=\"#e8c45a\" stroke-width=\"2\"/><rect x=\"16\" y=\"34\" width=\"68\" height=\"12\" rx=\"4\" fill=\"#3f9b3a\"/><rect x=\"34\" y=\"56\" width=\"32\" height=\"16\" rx=\"4\" fill=\"#fff\"/><path d=\"M42 64q8-8 16 0-8 8-16 0z\" fill=\"#ffc93a\"/>",
  strawberries: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M21 50q13-6 26 0q0 20-13 26q-13-6-13-26z\" fill=\"#e8372c\"/><path d=\"M25 49l4-6 5 4 5-4 4 6z\" fill=\"#3f9b3a\"/><ellipse cx=\"29\" cy=\"57\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"39\" cy=\"57\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"34\" cy=\"64\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"30\" cy=\"69\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"38\" cy=\"69\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><path d=\"M47 44q13-6 26 0q0 20-13 26q-13-6-13-26z\" fill=\"#e8372c\"/><path d=\"M51 43l4-6 5 4 5-4 4 6z\" fill=\"#3f9b3a\"/><ellipse cx=\"55\" cy=\"51\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"65\" cy=\"51\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"60\" cy=\"58\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"56\" cy=\"63\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"64\" cy=\"63\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><path d=\"M35 64q13-6 26 0q0 20-13 26q-13-6-13-26z\" fill=\"#e8372c\"/><path d=\"M39 63l4-6 5 4 5-4 4 6z\" fill=\"#3f9b3a\"/><ellipse cx=\"43\" cy=\"71\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"53\" cy=\"71\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"48\" cy=\"78\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"44\" cy=\"83\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/><ellipse cx=\"52\" cy=\"83\" rx=\"1.2\" ry=\"1.8\" fill=\"#ffd84a\"/>",
  cereal: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M14 50h72q-4 36-36 36T14 50z\" fill=\"#3b5bdb\"/><ellipse cx=\"50\" cy=\"50\" rx=\"36\" ry=\"8\" fill=\"#fff\"/><circle cx=\"30\" cy=\"46\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"30\" cy=\"46\" r=\"2\" fill=\"#fff\"/><circle cx=\"42\" cy=\"42\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"42\" cy=\"42\" r=\"2\" fill=\"#fff\"/><circle cx=\"56\" cy=\"44\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"56\" cy=\"44\" r=\"2\" fill=\"#fff\"/><circle cx=\"68\" cy=\"47\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"68\" cy=\"47\" r=\"2\" fill=\"#fff\"/><circle cx=\"48\" cy=\"50\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"48\" cy=\"50\" r=\"2\" fill=\"#fff\"/><circle cx=\"36\" cy=\"52\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"36\" cy=\"52\" r=\"2\" fill=\"#fff\"/><circle cx=\"62\" cy=\"52\" r=\"5.5\" fill=\"#e8a33a\"/><circle cx=\"62\" cy=\"52\" r=\"2\" fill=\"#fff\"/><path d=\"M72 40l12-24\" stroke=\"#c7cdd1\" stroke-width=\"5\" stroke-linecap=\"round\"/>",
  sweets: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M50 50l2 38\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 50l2 38\" stroke=\"#d8d8d8\" stroke-width=\"1\"/><circle cx=\"50\" cy=\"40\" r=\"24\" fill=\"#ff5fa2\"/><path d=\"M50 40m-17 0a17 17 0 1 1 34 0a11 11 0 1 1-22 0a6 6 0 1 1 12 0\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\"/>",
  rapeseed: "<ellipse cx=\"50\" cy=\"90\" rx=\"20\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><rect x=\"44\" y=\"6\" width=\"12\" height=\"8\" rx=\"2\" fill=\"#ffc531\"/><path d=\"M45 14h10v12q12 8 12 22v36q0 4-4 4H37q-4 0-4-4V48q0-14 12-22z\" fill=\"#fff3b0\" stroke=\"#e8c45a\" stroke-width=\"2\"/><path d=\"M34 52h32v32q0 2-2 2H36q-2 0-2-2z\" fill=\"#ffd84a\"/><rect x=\"38\" y=\"56\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#fff\"/><circle cx=\"46\" cy=\"63\" r=\"3.5\" fill=\"#ffc531\"/><circle cx=\"54\" cy=\"63\" r=\"3.5\" fill=\"#ffc531\"/><circle cx=\"50\" cy=\"68\" r=\"3.5\" fill=\"#ffc531\"/><path d=\"M50 66v6\" stroke=\"#3f9b3a\" stroke-width=\"2\"/>",
  oildrop: "<path d=\"M50 10C40 30 24 46 24 62a26 26 0 0 0 52 0C76 46 60 30 50 10z\" fill=\"#c9a8e8\"/><path d=\"M50 18C42 34 30 48 30 62a20 20 0 0 0 40 0C70 48 58 34 50 18z\" fill=\"#ffd84a\"/><path d=\"M38 60q0-10 8-18\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" opacity=\".8\"/>",
  cake: "<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M16 56l68-18v40l-68 8z\" fill=\"#f2c27a\"/><path d=\"M16 56l68-18v10l-68 18z\" fill=\"#fff\"/><path d=\"M16 66l68-18v6l-68 18z\" fill=\"#e2552b\" opacity=\".7\"/><path d=\"M16 56l68-18-12-8-56 14z\" fill=\"#ff8fb4\"/><path d=\"M16 56l2 8 4-6 4 7 4-8\" fill=\"#ff8fb4\"/><circle cx=\"52\" cy=\"30\" r=\"6\" fill=\"#d61f3a\"/><path d=\"M52 24q2-8 8-10\" stroke=\"#3f9b3a\" stroke-width=\"2\" fill=\"none\"/>"
};
