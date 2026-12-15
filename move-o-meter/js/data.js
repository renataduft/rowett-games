/* Move-o-Meter data. Edit words and numbers here.
   kcal per hour = MET x REF_KG (MET values from the 2024 Adult Compendium of Physical Activities, Herrmann et al. 2024). */
var REF_KG = 70;   // reference body: an adult weighing 70 kg (11 stone)

var LEVELS = [
  {id:1, name:"At home", icon:"🏠", age:"Ages 7+", blurb:"Everyday jobs and resting at home."},
  {id:2, name:"Out and about", icon:"🌳", age:"Ages 8+", blurb:"Walking, cycling, gardening and more."},
  {id:3, name:"Sport and games", icon:"⚽", age:"Ages 9+", blurb:"Swimming, football, dancing and skipping."}
];

/* Pictures are drawn in js/anim.js (one per id). food: id of the food to compare with (see FOODS). code: Compendium code. */
var ACTIVITIES = [
  {level:1, id:"sleep", name:"Sleeping", bg:"#d9d4f7", met:1.0, code:"07030", food:"satsuma",
   fact:"Even when you sleep, your heart beats, you breathe and your brain keeps busy. That all uses energy!",
   bonus:"Good sleep helps you grow, learn and feel happy."},
  {level:1, id:"tv", name:"Watching TV", bg:"#cfe6f7", met:1.0, code:"07020", food:"juice",
   fact:"Sitting still uses about the same energy as sleeping. Most of our energy goes on just keeping us alive.",
   bonus:"Try a stretch or a dance in the adverts!"},
  {level:1, id:"dishes", name:"Washing up", bg:"#d3f0ea", met:2.0, code:"05041", food:"egg",
   fact:"Washing up uses about twice the energy of sitting still. Standing and moving your arms all count.",
   bonus:"Helping at home is teamwork, and it keeps you moving."},
  {level:1, id:"cook", name:"Cooking", bg:"#ffe3c7", met:2.0, code:"05050", food:"toast",
   fact:"Chopping, stirring and walking around the kitchen are light activities.",
   bonus:"Cooking is a great skill for life, and you know what goes into your food."},
  {level:1, id:"hoover", name:"Hoovering", bg:"#f7e0ef", met:3.0, code:"05043", food:"banana",
   fact:"Pushing a hoover and walking about makes this a moderate activity.",
   bonus:"Moving at home counts towards being active every day."},
  {level:1, id:"bed", name:"Making the beds", bg:"#e5efd0", met:3.0, code:"05100", food:"apple",
   fact:"Bending, stretching and lifting duvets uses as much energy as a gentle walk.",
   bonus:"Bending and stretching keeps your body flexible."},

  {level:2, id:"dog", name:"Walking the dog", bg:"#f2e4cf", met:3.0, code:"17165", food:"crisps",
   fact:"A dog walk is a moderate activity. Dogs need a walk every day, and so do we!",
   bonus:"Fresh air and time outside help you feel calm and happy."},
  {level:2, id:"shop", name:"Carrying the shopping", bg:"#fde2e2", met:3.5, code:"05054", food:"carrots",
   fact:"Carrying heavy bags makes your muscles work harder than walking with empty hands.",
   bonus:"Carrying things makes your muscles and bones stronger."},
  {level:2, id:"garden", name:"Gardening", bg:"#d7f2cf", met:3.8, code:"08245", food:"cola",
   fact:"Digging, weeding and raking keep you moving the whole time.",
   bonus:"Growing food teaches you where it comes from, and it tastes great."},
  {level:2, id:"bike", name:"Cycling (gently)", bg:"#cfe9f7", met:4.0, code:"01010", food:"digestive",
   fact:"Even a gentle bike ride uses twice the energy of washing up.",
   bonus:"Cycling is a fun way to get to school, and it is good for the planet too."},
  {level:2, id:"walk", name:"Walking fast", bg:"#fff0c2", met:4.8, code:"17200", food:"raisins",
   fact:"A brisk walk is fast enough to make you breathe harder, but you can still talk.",
   bonus:"Walking every day keeps your heart strong."},
  {level:2, id:"stairs", name:"Climbing stairs", bg:"#e6dcf5", met:6.8, code:"17131", food:"yoghurt",
   fact:"Going up stairs lifts your whole body weight with every step. That is hard work!",
   bonus:"Taking the stairs is an easy way to make your legs and heart stronger."},

  {level:3, id:"pingpong", name:"Table tennis", bg:"#ffe0cc", met:4.0, code:"15660", food:"icecream",
   fact:"Table tennis is quick, but you do not move very far, so it is a moderate activity.",
   bonus:"Fast games make your reactions sharper."},
  {level:3, id:"dance", name:"Ceilidh dancing", bg:"#fbd3e6", met:5.0, code:"03033", food:"milk",
   fact:"Folk dancing like a ceilidh is a moderate activity, and you hardly notice because it is so much fun.",
   bonus:"Dancing with others is great for making friends and feeling happy."},
  {level:3, id:"badminton", name:"Badminton", bg:"#d6f0e0", met:5.5, code:"15030", food:"peanuts",
   fact:"Running to reach the shuttlecock and jumping to hit it gets you out of breath.",
   bonus:"Racket games help your hand and eye work together."},
  {level:3, id:"swim", name:"Swimming", bg:"#c9ecf8", met:6.0, code:"18310", food:"pizza",
   fact:"Water pushes back against you, so your whole body works to move through it.",
   bonus:"Swimming is a life skill that can keep you safe in water."},
  {level:3, id:"football", name:"Football", bg:"#d5efc8", met:7.0, code:"15610", food:"doughnut",
   fact:"A casual game of football is a vigorous activity. You run, stop, turn and kick.",
   bonus:"Team sports teach you to work together and to win and lose well."},
  {level:3, id:"skip", name:"Skipping rope", bg:"#fff1b8", met:11.0, code:"02068", food:"chocolate",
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

/* Talk guide: each question has an animation, ideas a grown-up can bring in, and a follow-up question. */
var TALK_TIPS = [
  "Keep it positive and curious. There are no wrong answers.",
  "Talk about energy, strength and fun, not about weight or body shape.",
  "Avoid calling foods good or bad, and avoid saying we have to burn off or earn food.",
  "Every body is different. The numbers in the game are averages for an adult."
];
var TALK = [
  {q:"Which activity surprised you the most? Why?", anim:"dishes", met:2,
   ideas:["Many people think jobs like washing up or hoovering use lots of energy. They only use a little more than sitting still.",
          "Some people are surprised that sleeping uses energy at all.",
          "Compare your guesses with the real answers. Were you too high or too low?"],
   more:"Which activity would you put at the top of the energy ladder?"},
  {q:"Why do our bodies use energy even when we are asleep?", anim:"sleep", met:1,
   ideas:["Your heart keeps pumping and your lungs keep breathing.",
          "Your brain stays busy, sorting out what you learned that day.",
          "Your body keeps itself warm, at about 37 °C, and repairs and grows its cells.",
          "Scientists call this resting energy. It is most of the energy we use each day, about two thirds."],
   more:"Put a hand on your chest. Can you feel your heart working right now?"},
  {q:"What else does our body use energy for, apart from exercise?", anim:"cook", met:2,
   ideas:["Growing taller and stronger. Children need lots of energy to grow!",
          "Thinking and learning, keeping warm, digesting food, healing cuts and fighting germs.",
          "Food gives us more than energy too: protein, vitamins, minerals and fibre help our bodies work."],
   more:"Can you name a food that helps us grow, and one that gives us fibre?"},
  {q:"Moving is good for more than using energy. What other good things does it do?", anim:"football", met:7,
   ideas:["It makes your heart, lungs, muscles and bones stronger.",
          "It helps you sleep better, concentrate in class and feel happier.",
          "It improves balance and coordination.",
          "Playing games and sports with others helps you make friends and work as a team."],
   more:"How do you feel after playing outside?"},
  {q:"A child uses less energy than an adult doing the same activity. Why?", anim:"skip", met:11,
   ideas:["A smaller body has less weight to move, so it needs less energy to move it.",
          "But children also need energy to grow, so they still need plenty of food every day.",
          "Everyone is different. Age, size and how hard you work all change the numbers."],
   more:"Would a big dog or a small dog use more energy on a walk? Why?"},
  {q:"Which active things do you enjoy most? How could you do more of them?", anim:"dance", met:5,
   ideas:["Make a class or family list of favourite ways to move: dancing, scooting, swimming, playing tag, gardening.",
          "UK experts say children should be active for at least 60 minutes a day on average. Short bursts all add up!",
          "Easy ideas: walk or scoot to school, dance to a song, play outside at break, help in the garden."],
   more:"Choose one active thing to try this week and tell someone about it."}
];

/* Foods: kcal per portion. Original 12 match the Rowett Higher or Lower game (digestive = 1 biscuit, 15g). Satsuma, egg, toast, pizza, ice cream and doughnut are typical UK label values, rounded. */
var FOODS = [
  {"id":"apple","one":"apple","many":"apples","name":"Apple","portion":"1 small apple (100g)","kcal":47,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"26\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M50 30c-14-8-34 0-32 24 2 22 18 36 32 30 14 6 30-8 32-30 2-24-18-32-32-24z\" fill=\"#e2332b\"/><path d=\"M30 44c-4 8-2 18 4 26\" stroke=\"#ff7a6e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M50 32q0-12 6-18\" stroke=\"#6b4a1e\" stroke-width=\"3\" fill=\"none\"/><path d=\"M56 20q14-8 20 4-12 6-20-4z\" fill=\"#3f9b3a\"/>"},
  {"id":"banana","one":"banana","many":"bananas","name":"Banana","portion":"1 medium, peeled (100g)","kcal":95,"svg":"<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M18 30c4 30 26 48 56 44 6-1 9 3 6 6-34 12-66-8-70-46z\" fill=\"#f2c200\"/><path d=\"M18 30c8 26 30 40 58 42-30 8-54-12-58-42z\" fill=\"#ffe14d\"/><path d=\"M14 26l6 6 4-3-6-7z\" fill=\"#6b4a1e\"/><path d=\"M80 78l5 1-1 4-5-2z\" fill=\"#6b4a1e\"/>"},
  {"id":"carrots","one":"handful of carrot sticks","many":"handfuls of carrot sticks","name":"Carrot sticks","portion":"1 handful (80g)","kcal":28,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><g transform=\"rotate(-14 30 60)\"><rect x=\"25\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"25\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(-4 44 60)\"><rect x=\"39\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"39\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(6 58 60)\"><rect x=\"53\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"53\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g><g transform=\"rotate(16 70 60)\"><rect x=\"65\" y=\"28\" width=\"10\" height=\"56\" rx=\"4\" fill=\"#ff7a1a\"/><rect x=\"65\" y=\"28\" width=\"4\" height=\"56\" rx=\"2\" fill=\"#ffa25e\"/></g>"},
  {"id":"milk","one":"glass of milk","many":"glasses of milk","name":"Semi-skimmed milk","portion":"1 glass (200ml)","kcal":92,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"22\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M30 16h40l-5 72H35z\" fill=\"#e9f4f7\" stroke=\"#9cc3cc\" stroke-width=\"2\"/><path d=\"M32 30h36l-4 56H36z\" fill=\"#fff\"/><path d=\"M32 30h36\" stroke=\"#d5e6ea\" stroke-width=\"3\"/><path d=\"M60 34l3 48\" stroke=\"#eef6f8\" stroke-width=\"3\"/>"},
  {"id":"crisps","one":"bag of crisps","many":"bags of crisps","name":"Ready salted crisps","portion":"1 bag (25g)","kcal":133,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M24 14l52 0-4 10 4 54-4 10H28l-4-10 4-54z\" fill=\"#2a7de1\"/><path d=\"M28 24h44v6H28zM28 72h44v6H28z\" fill=\"#1c5fb0\"/><ellipse cx=\"50\" cy=\"50\" rx=\"15\" ry=\"12\" fill=\"#ffd66b\"/><path d=\"M38 48q12-8 24 2M40 55q10-5 20 0\" stroke=\"#e0a92b\" stroke-width=\"2\" fill=\"none\"/>"},
  {"id":"cola","one":"can of cola","many":"cans of cola","name":"Cola","portion":"1 can (330ml)","kcal":135,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"20\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><rect x=\"32\" y=\"16\" width=\"36\" height=\"72\" rx=\"6\" fill=\"#5b3a8c\"/><rect x=\"34\" y=\"14\" width=\"32\" height=\"6\" rx=\"3\" fill=\"#c7cdd1\"/><rect x=\"34\" y=\"84\" width=\"32\" height=\"6\" rx=\"3\" fill=\"#c7cdd1\"/><rect x=\"32\" y=\"40\" width=\"36\" height=\"22\" fill=\"#3a2218\"/><circle cx=\"44\" cy=\"50\" r=\"3\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"54\" cy=\"46\" r=\"2\" fill=\"#fff\" opacity=\".7\"/><circle cx=\"56\" cy=\"56\" r=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"58\" y=\"22\" width=\"4\" height=\"58\" rx=\"2\" fill=\"#fff\" opacity=\".25\"/>"},
  {"id":"chocolate","one":"chocolate bar","many":"chocolate bars","name":"Milk chocolate","portion":"1 bar (50g)","kcal":260,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><rect x=\"22\" y=\"22\" width=\"56\" height=\"62\" rx=\"3\" fill=\"#6b3a1f\"/><rect x=\"26\" y=\"26\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"26\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"26\" y=\"40\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"40\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"26\" y=\"54\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><rect x=\"52\" y=\"54\" width=\"22\" height=\"11\" rx=\"2\" fill=\"#8a4d2a\"/><path d=\"M22 64h56v20H22z\" fill=\"#7a2fb0\"/><path d=\"M22 64h56v4H22z\" fill=\"#9c55d0\"/>"},
  {"id":"digestive","one":"digestive biscuit","many":"digestive biscuits","name":"Digestive biscuit","portion":"1 biscuit (15g)","kcal":74,"svg":"<ellipse cx=\"50\" cy=\"80\" rx=\"32\" ry=\"6\" fill=\"#000\" opacity=\".12\"/><ellipse cx=\"50\" cy=\"58\" rx=\"32\" ry=\"14\" fill=\"#a8682a\"/><ellipse cx=\"50\" cy=\"52\" rx=\"32\" ry=\"14\" fill=\"#d9974a\"/><circle cx=\"36\" cy=\"48\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"50\" cy=\"45\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"64\" cy=\"49\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"42\" cy=\"56\" r=\"1.8\" fill=\"#a8682a\"/><circle cx=\"58\" cy=\"56\" r=\"1.8\" fill=\"#a8682a\"/>"},
  {"id":"juice","one":"small glass of orange juice","many":"small glasses of orange juice","name":"Orange juice","portion":"1 small glass (150ml)","kcal":54,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"24\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M28 18h44l-6 70H34z\" fill=\"#e9f4f7\" stroke=\"#9cc3cc\" stroke-width=\"2\"/><path d=\"M31 36h38l-4 50H35z\" fill=\"#ff9a1f\"/><path d=\"M31 36h38l-1 8H32z\" fill=\"#ffc04d\"/><circle cx=\"70\" cy=\"22\" r=\"11\" fill=\"#ff8a00\"/><circle cx=\"70\" cy=\"22\" r=\"7\" fill=\"#ffc04d\"/><path d=\"M70 15v14M63 22h14M65 17l10 10M75 17l-10 10\" stroke=\"#ff8a00\" stroke-width=\"1.2\"/>"},
  {"id":"raisins","one":"box of raisins","many":"boxes of raisins","name":"Raisins","portion":"1 small box (45g)","kcal":123,"svg":"<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><path d=\"M26 30h48v54H26z\" fill=\"#d9332b\"/><path d=\"M26 30h48v10H26z\" fill=\"#b2241e\"/><circle cx=\"50\" cy=\"58\" r=\"13\" fill=\"#ffd84a\"/><ellipse cx=\"38\" cy=\"24\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M35 23q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"48\" cy=\"20\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M45 19q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"58\" cy=\"25\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M55 24q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"44\" cy=\"28\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M41 27q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"54\" cy=\"30\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M51 29q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"64\" cy=\"28\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M61 27q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/><ellipse cx=\"34\" cy=\"28\" rx=\"6\" ry=\"4.5\" fill=\"#5a2c4a\"/><path d=\"M31 27q3 2 6 0\" stroke=\"#7c4466\" fill=\"none\"/>"},
  {"id":"yoghurt","one":"pot of fruit yoghurt","many":"pots of fruit yoghurt","name":"Fruit yoghurt","portion":"1 large pot (200g)","kcal":218,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"26\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M24 30h52l-7 56H31z\" fill=\"#fff\" stroke=\"#d8c9d6\" stroke-width=\"2\"/><path d=\"M27 48h46l-2 16H29z\" fill=\"#e6417a\"/><ellipse cx=\"50\" cy=\"30\" rx=\"27\" ry=\"6\" fill=\"#ff8fb4\"/><ellipse cx=\"50\" cy=\"29\" rx=\"20\" ry=\"3.5\" fill=\"#ffc2d6\"/><circle cx=\"42\" cy=\"56\" r=\"3\" fill=\"#fff\"/><circle cx=\"58\" cy=\"56\" r=\"3\" fill=\"#fff\"/>"},
  {"id":"peanuts","one":"handful of peanuts","many":"handfuls of peanuts","name":"Peanuts","portion":"1 small handful (30g)","kcal":169,"svg":"<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><g transform=\"translate(34 60) rotate(-20)\"><ellipse cx=\"-7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"6\" fill=\"#e2b46e\"/><path d=\"M-12-2q4 3 8 0M4-2q4 3 8 0\" stroke=\"#b98741\" fill=\"none\"/></g><g transform=\"translate(62 52) rotate(25)\"><ellipse cx=\"-7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"6\" fill=\"#e2b46e\"/><path d=\"M-12-2q4 3 8 0M4-2q4 3 8 0\" stroke=\"#b98741\" fill=\"none\"/></g><g transform=\"translate(48 74) rotate(0)\"><ellipse cx=\"-7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"7\" cy=\"0\" rx=\"9\" ry=\"8\" fill=\"#e2b46e\"/><ellipse cx=\"0\" cy=\"0\" rx=\"5\" ry=\"6\" fill=\"#e2b46e\"/><path d=\"M-12-2q4 3 8 0M4-2q4 3 8 0\" stroke=\"#b98741\" fill=\"none\"/></g>"},
  {"id":"satsuma","one":"satsuma","many":"satsumas","name":"Satsuma","portion":"1 satsuma, peeled (70g)","kcal":25,"svg":"<ellipse cx=\"50\" cy=\"86\" rx=\"28\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><circle cx=\"50\" cy=\"56\" r=\"28\" fill=\"#ff8a00\"/><circle cx=\"40\" cy=\"46\" r=\"8\" fill=\"#ffb347\" opacity=\".7\"/><path d=\"M50 30q2-8 8-10\" stroke=\"#6b4a1e\" stroke-width=\"3\" fill=\"none\"/><path d=\"M56 22q12-6 18 2-10 6-18-2z\" fill=\"#3f9b3a\"/>"},
  {"id":"egg","one":"boiled egg","many":"boiled eggs","name":"Boiled egg","portion":"1 medium egg (50g)","kcal":66,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"24\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M30 66h40l-4 20H34z\" fill=\"#4dabf7\"/><ellipse cx=\"50\" cy=\"46\" rx=\"18\" ry=\"24\" fill=\"#fff\" stroke=\"#ddd\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"50\" r=\"9\" fill=\"#ffc61a\"/>"},
  {"id":"toast","one":"slice of toast","many":"slices of toast","name":"Wholemeal toast","portion":"1 slice (36g)","kcal":78,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"28\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M24 84V42c-8-4-8-22 10-24h32c18 2 18 20 10 24v42z\" fill=\"#a0662e\"/><path d=\"M29 80V40c-6-4-4-17 7-18h28c11 1 13 14 7 18v40z\" fill=\"#d9a35f\"/><circle cx=\"42\" cy=\"52\" r=\"2\" fill=\"#a0662e\"/><circle cx=\"58\" cy=\"62\" r=\"2\" fill=\"#a0662e\"/><circle cx=\"50\" cy=\"40\" r=\"2\" fill=\"#a0662e\"/>"},
  {"id":"pizza","one":"slice of pizza","many":"slices of pizza","name":"Pizza","portion":"1 slice, cheese and tomato (100g)","kcal":250,"svg":"<ellipse cx=\"50\" cy=\"88\" rx=\"26\" ry=\"4\" fill=\"#000\" opacity=\".12\"/><path d=\"M50 86L18 22q32-14 64 0z\" fill=\"#ffd166\"/><path d=\"M18 22q32-14 64 0l-4 8q-28-12-56 0z\" fill=\"#c98a3a\"/><circle cx=\"44\" cy=\"40\" r=\"6\" fill=\"#e03131\"/><circle cx=\"58\" cy=\"52\" r=\"5\" fill=\"#e03131\"/><circle cx=\"50\" cy=\"68\" r=\"4\" fill=\"#e03131\"/>"},
  {"id":"icecream","one":"scoop of ice cream","many":"scoops of ice cream","name":"Vanilla ice cream","portion":"1 scoop (60g)","kcal":110,"svg":"<ellipse cx=\"50\" cy=\"90\" rx=\"14\" ry=\"3\" fill=\"#000\" opacity=\".12\"/><path d=\"M36 46l14 42 14-42z\" fill=\"#e0a458\"/><path d=\"M40 52l18 14M44 64l10 6M60 52l-16 18\" stroke=\"#b97a35\" stroke-width=\"1.5\"/><circle cx=\"50\" cy=\"38\" r=\"17\" fill=\"#fff4d6\"/><circle cx=\"44\" cy=\"32\" r=\"4\" fill=\"#fff\"/>"},
  {"id":"doughnut","one":"jam doughnut","many":"jam doughnuts","name":"Jam doughnut","portion":"1 doughnut (75g)","kcal":250,"svg":"<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".12\"/><ellipse cx=\"50\" cy=\"58\" rx=\"30\" ry=\"24\" fill=\"#d9974a\"/><ellipse cx=\"50\" cy=\"52\" rx=\"26\" ry=\"16\" fill=\"#e8b36a\"/><path d=\"M76 56q4 8-6 12\" stroke=\"#c2185b\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"48\" r=\"1.5\" fill=\"#fff\"/><circle cx=\"54\" cy=\"44\" r=\"1.5\" fill=\"#fff\"/><circle cx=\"60\" cy=\"54\" r=\"1.5\" fill=\"#fff\"/><circle cx=\"46\" cy=\"58\" r=\"1.5\" fill=\"#fff\"/><circle cx=\"34\" cy=\"54\" r=\"1.5\" fill=\"#fff\"/>"}
];
if (typeof module!=="undefined") module.exports={REF_KG:REF_KG,LEVELS:LEVELS,ACTIVITIES:ACTIVITIES,FOODS:FOODS,WHY:WHY,TALK:TALK,TALK_TIPS:TALK_TIPS};
