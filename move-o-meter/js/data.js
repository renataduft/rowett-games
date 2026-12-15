/* Move-o-Meter data. Edit words and numbers here.
   kcal per hour = MET x REF_KG (MET values from the 2024 Adult Compendium of Physical Activities, Herrmann et al. 2024). */
var REF_KG = 70;   // reference body: an adult weighing 70 kg (11 stone)

var LEVELS = [
  {id:1, name:"At home", icon:"🏠", age:"Ages 7+", blurb:"Everyday jobs and resting at home."},
  {id:2, name:"Out and about", icon:"🌳", age:"Ages 8+", blurb:"Walking, cycling, gardening and more."},
  {id:3, name:"Sport and games", icon:"⚽", age:"Ages 9+", blurb:"Swimming, football, dancing and skipping."}
];

/* pic: emoji picture shown on the card. food: id of the food to compare with (see FOODS). code: Compendium code. */
var ACTIVITIES = [
  {level:1, id:"sleep", name:"Sleeping", pic:"😴", bg:"#d9d4f7", met:1.0, code:"07030", food:"apple",
   fact:"Even when you sleep, your heart beats, you breathe and your brain keeps busy. That all uses energy!",
   bonus:"Good sleep helps you grow, learn and feel happy."},
  {level:1, id:"tv", name:"Watching TV", pic:"📺", bg:"#cfe6f7", met:1.0, code:"07020", food:"carrots",
   fact:"Sitting still uses about the same energy as sleeping. Most of our energy goes on just keeping us alive.",
   bonus:"Try a stretch or a dance in the adverts!"},
  {level:1, id:"dishes", name:"Washing up", pic:"🍽️", bg:"#d3f0ea", met:2.0, code:"05041", food:"apple",
   fact:"Washing up uses about twice the energy of sitting still. Standing and moving your arms all count.",
   bonus:"Helping at home is teamwork, and it keeps you moving."},
  {level:1, id:"cook", name:"Cooking", pic:"🍳", bg:"#ffe3c7", met:2.0, code:"05050", food:"milk",
   fact:"Chopping, stirring and walking around the kitchen are light activities.",
   bonus:"Cooking is a great skill for life, and you know what goes into your food."},
  {level:1, id:"hoover", name:"Hoovering", pic:"🧹", bg:"#f7e0ef", met:3.0, code:"05043", food:"banana",
   fact:"Pushing a hoover and walking about makes this a moderate activity.",
   bonus:"Moving at home counts towards being active every day."},
  {level:1, id:"bed", name:"Making the beds", pic:"🛏️", bg:"#e5efd0", met:3.0, code:"05100", food:"apple",
   fact:"Bending, stretching and lifting duvets uses as much energy as a gentle walk.",
   bonus:"Bending and stretching keeps your body flexible."},

  {level:2, id:"dog", name:"Walking the dog", pic:"🐕", bg:"#f2e4cf", met:3.0, code:"17165", food:"crisps",
   fact:"A dog walk is a moderate activity. Dogs need a walk every day, and so do we!",
   bonus:"Fresh air and time outside help you feel calm and happy."},
  {level:2, id:"shop", name:"Carrying the shopping", pic:"🛍️", bg:"#fde2e2", met:3.5, code:"05054", food:"banana",
   fact:"Carrying heavy bags makes your muscles work harder than walking with empty hands.",
   bonus:"Carrying things makes your muscles and bones stronger."},
  {level:2, id:"garden", name:"Gardening", pic:"🌱", bg:"#d7f2cf", met:3.8, code:"08245", food:"cola",
   fact:"Digging, weeding and raking keep you moving the whole time.",
   bonus:"Growing food teaches you where it comes from, and it tastes great."},
  {level:2, id:"bike", name:"Cycling (gently)", pic:"🚲", bg:"#cfe9f7", met:4.0, code:"01010", food:"digestive",
   fact:"Even a gentle bike ride uses twice the energy of washing up.",
   bonus:"Cycling is a fun way to get to school, and it is good for the planet too."},
  {level:2, id:"walk", name:"Walking fast", pic:"🚶", bg:"#fff0c2", met:4.8, code:"17200", food:"apple",
   fact:"A brisk walk is fast enough to make you breathe harder, but you can still talk.",
   bonus:"Walking every day keeps your heart strong."},
  {level:2, id:"stairs", name:"Climbing stairs", pic:"🪜", bg:"#e6dcf5", met:6.8, code:"17131", food:"chocolate",
   fact:"Going up stairs lifts your whole body weight with every step. That is hard work!",
   bonus:"Taking the stairs is an easy way to make your legs and heart stronger."},

  {level:3, id:"pingpong", name:"Table tennis", pic:"🏓", bg:"#ffe0cc", met:4.0, code:"15660", food:"banana",
   fact:"Table tennis is quick, but you do not move very far, so it is a moderate activity.",
   bonus:"Fast games make your reactions sharper."},
  {level:3, id:"dance", name:"Ceilidh dancing", pic:"💃", bg:"#fbd3e6", met:5.0, code:"03033", food:"cola",
   fact:"Folk dancing like a ceilidh is a moderate activity, and you hardly notice because it is so much fun.",
   bonus:"Dancing with others is great for making friends and feeling happy."},
  {level:3, id:"badminton", name:"Badminton", pic:"🏸", bg:"#d6f0e0", met:5.5, code:"15030", food:"crisps",
   fact:"Running to reach the shuttlecock and jumping to hit it gets you out of breath.",
   bonus:"Racket games help your hand and eye work together."},
  {level:3, id:"swim", name:"Swimming", pic:"🏊", bg:"#c9ecf8", met:6.0, code:"18310", food:"digestive",
   fact:"Water pushes back against you, so your whole body works to move through it.",
   bonus:"Swimming is a life skill that can keep you safe in water."},
  {level:3, id:"football", name:"Football", pic:"⚽", bg:"#d5efc8", met:7.0, code:"15610", food:"chocolate",
   fact:"A casual game of football is a vigorous activity. You run, stop, turn and kick.",
   bonus:"Team sports teach you to work together and to win and lose well."},
  {level:3, id:"skip", name:"Skipping rope", pic:"🪢", bg:"#fff1b8", met:11.0, code:"02068", food:"chocolate",
   fact:"Skipping is one of the most energetic activities there is. Most people can only keep it up for a few minutes!",
   bonus:"Jumping activities make your bones stronger."}
];

var WHY = [
  {icon:"🔋", title:"Your body always uses energy", text:"Your heart, lungs and brain work all day and all night. Even asleep, an adult uses about 70 kcal every hour. Food gives us that energy."},
  {icon:"⚖️", title:"Energy in and energy out", text:"Energy in comes from food and drinks. Energy out is what your body uses to live, grow and move. Over time, these two should roughly match."},
  {icon:"🍎", title:"Food is fuel, not a prize", text:"You never have to earn food by exercising. Growing bodies need plenty of energy every day, from a mix of foods from the Eatwell Guide."},
  {icon:"❤️", title:"Moving does so much more", text:"Being active makes your heart, muscles and bones stronger, helps you sleep and concentrate, lifts your mood and is a great way to have fun with friends."},
  {icon:"⏱️", title:"How much should we move?", text:"UK experts say children and young people should be active for an average of at least 60 minutes a day. Adults should aim for 150 minutes a week."},
  {icon:"🔬", title:"How do scientists know?", text:"Scientists measure the air people breathe out while they do activities. The oxygen used tells them how much energy the body is using."}
];

var TALK = [
  "Which activity surprised you the most? Why?",
  "Why do you think our bodies use energy even when we are asleep?",
  "Food gives us energy for lots of things, not just exercise. What else does our body use energy for?",
  "Moving is good for more than using energy. What other good things does being active do for you?",
  "A child uses less energy than an adult doing the same activity. Why might that be?",
  "Which active things do you enjoy most? How could you do more of them this week?"
];

/* Foods: kcal per portion. Same values and pictures as the Rowett Higher or Lower game (digestive = 1 biscuit, 15g). */
var FOODS = [
  {"id":"apple","name":"Apple","portion":"1 small apple (100g)","kcal":47,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"26\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M50 30c-14-8-34 0-32 24 2 22 18 36 32 30 14 6 30-8 32-30 2-24-18-32-32-24z\" fill=\"#e2332b\"/><path d=\"M30 44c-4 8-2 18 4 26\" stroke=\"#ff7a6e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M50 32q0-12 6-18\" stroke=\"#6b4a1e\" stroke-width=\"3\" fill=\"none\"/><path d=\"M56 20q14-8 20 4-12 6-20-4z\" fill=\"#3f9b3a\"/>"},
  {"id":"banana","name":"Banana","portion":"1 medium, peeled (100g)","kcal":95,"svg":"<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M18 30c4 30 26 48 56 44 6-1 9 3 6 6-34 12-66-8-70-46z\" fill=\"#f2c200\"/><path d=\"M18 30c8 26 30 40 58 42-30 8-54-12-58-42z\" fill=\"#ffe14d\"/><path d=\"M14 26l6 6 4-3-6-7z\" fill=\"#6b4a1e\"/><path d=\"M80 78l5 1-1 4-5-2z\" fill=\"#6b4a1e\"/>"},
  {"id":"carrots","name":"Carrot sticks","portion":"1 handful (80g)","kcal":28,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><g transform=\"rotate(-14 30 60)\"><rect x=\"25\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"25\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(-4 44 60)\"><rect x=\"39\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"39\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(6 58 60)\"><rect x=\"53\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"53\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(16 70 60)\"><rect x=\"65\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"65\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g>"},
  {"id":"milk","name":"Semi-skimmed milk","portion":"1 glass (200ml)","kcal":92,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"22\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M30 16h40l-5 72H35z\" fill=\"#e9f4f7\" stroke=\"#9cc3cc\" stroke-width=\"2\"/><path d=\"M32 30h36l-4 56H36z\" fill=\"#fff\"/><path d=\"M32 30h36\" stroke=\"#d5e6ea\" stroke-width=\"3\"/><path d=\"M60 34l3 48\" stroke=\"#eef6f8\" stroke-width=\"3\"/>"},
  {"id":"crisps","name":"Ready salted crisps","portion":"1 bag (25g)","kcal":133,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M24 14l52 0-4 10 4 54-4 10H28l-4-10 4-54z\" fill=\"#2a7de1\"/><path d=\"M28 24h44v6H28zM28 72h44v6H28z\" fill=\"#1c5fb0\"/><ellipse cx=\"50\" cy=\"50\" rx=\"15\" ry=\"12\" fill=\"#ffd66b\"/><path d=\"M38 48q12-8 24 2M40 55q10-5 20 0\" stroke=\"#e0a92b\" stroke-width=\"2\" fill=\"none\"/>"},
  {"id":"cola","name":"Cola","portion":"1 can (330ml)","kcal":135,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"20\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><rect x=\"32\" y=\"16\" width=\"36\" height=\"72\" rx=\"6\" fill=\"#5b3a8c\"/><rect x=\"34\" y=\"14\" width=\"32\" height=\"6\" rx=\"3\" fill=\"#c7cdd1\"/><rect x=\"34\" y=\"84\" width=\"32\" height=\"6\" rx=\"3\" fill=\"#c7cdd1\"/><rect x=\"32\" y=\"40\" width=\"36\" height=\"22\" fill=\"#3a2218\"/><circle cx=\"44\" cy=\"50\" r=\"3\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"54\" cy=\"46\" r=\"2\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"56\" cy=\"56\" r=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"58\" y=\"22\" width=\"4\" height=\"58\" rx=\"2\" fill=\"#fff\" opacity=\".25\"/>"},
  {"id":"chocolate","name":"Milk chocolate","portion":"1 bar (50g)","kcal":260,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><rect x=\"22\" y=\"22\" width=\"56\" height=\"62\" rx=\"3\" fill=\"#6b3a1f\"/><rect x=\"26\" y=\"26\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"26\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"26\" y=\"40\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"40\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"26\" y=\"54\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"54\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><path d=\"M22 64h56v20H22z\" fill=\"#7a2fb0\"/><path d=\"M22 64h56v4H22z\" fill=\"#9c55d0\"/>"},
  {"id":"digestive","name":"Digestive biscuit","portion":"1 biscuit (15g)","kcal":74,"svg":"<ellipse cx=\"50\" cy=\"80\" rx=\"32\" ry=\"6\" fill=\"#000\" opacity=\".12\"/><ellipse cx=\"50\" cy=\"58\" rx=\"32\" ry=\"14\" fill=\"#a8682a\"/><ellipse cx=\"50\" cy=\"52\" rx=\"32\" ry=\"14\" fill=\"#d9974a\"/><circle cx=\"36\" cy=\"48\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"50\" cy=\"45\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"64\" cy=\"49\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"42\" cy=\"56\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"58\" cy=\"56\" r=\"1.8\" fill=\"#a8682a\"/>"}
];
if (typeof module!=="undefined") module.exports={REF_KG:REF_KG,LEVELS:LEVELS,ACTIVITIES:ACTIVITIES,FOODS:FOODS,WHY:WHY,TALK:TALK};
