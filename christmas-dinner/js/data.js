/* Light Up Christmas Dinner: all the words and numbers. Change them here; the game and the printable pack both read this file. */

/* Food values per 100g, from McCance and Widdowson's Composition of Foods Integrated Dataset (CoFID) 2021.
   Order: energy kcal, saturates g, total sugars g, fibre g, protein g, salt g, potassium mg, calcium mg, iron mg, vitamin A µg (retinol equivalents), vitamin C mg, folate µg, vitamin B12 µg.
   Trace is written as 0. null means the tables give no number. */
/* The fibre of the nut roast is not in CoFID. It comes from the Norwegian food table (matvaretabellen.no, "Nut roast", 5.0g per 100g). */
var COLS = ["kcal","sat","sugar","fibre","protein","salt","potassium","calcium","iron","vita","vitc","folate","b12"];
var TABLE = {
  turkeySkin: ["Turkey, whole, roasted, meat and skin", 190,2.3,0,0,31,.23,350,12,.9,5,0,16,1],
  turkey:     ["Turkey, meat, average, roasted", 166,1.4,0,0,31,.23,350,11,.8,0,0,17,1],
  beefFat:    ["Beef, sirloin joint, roasted, lean and fat", 233,5.6,0,0,30,null,330,7,1.9,0,0,11,3],
  beefLean:   ["Beef, sirloin joint, roasted, lean", 188,2.9,0,0,32,null,350,7,2,0,0,7,3],
  salmon:     ["Salmon, farmed, flesh only, baked", 232,2.8,0,0,25,.12,412,11,.45,17,0,8,2.5],
  nutroast:   ["Nut roast, homemade", 335,3.6,4.1,5,13,.39,419,76,2.1,3,0,89,0],
  roastLard:  ["Potatoes, old, roasted in lard", 161,2.3,1.2,2.7,2.6,.01,597,10,.44,0,13,8,0],
  roastOil:   ["Potatoes, old, roasted in rapeseed oil", 161,.4,1.2,2.7,2.6,.01,597,9,.43,0,13,8,0],
  mashButter: ["Potatoes, old, mashed with butter", 102,2.4,1,1.4,1.9,.09,337,14,.3,49,8,17,.1],
  mashSpread: ["Potatoes, old, mashed with reduced fat spread", 93,.68,1,1.4,1.8,.08,337,13,.31,31,8,17,.1],
  sprouts:    ["Brussels sprouts, boiled in unsalted water", 32,.09,3.7,3.2,3.1,.01,404,26,.6,27,40,124,0],
  carrots:    ["Carrots, old, boiled in unsalted water", 29,.15,5.5,2.8,.5,.07,166,31,.34,1850,3,8,0],
  parsnips:   ["Parsnip, roasted in rapeseed oil", 158,.37,8.4,5.1,2.4,.02,626,67,.86,10,20,96,0],
  redcabbage: ["Cabbage, red, boiled in unsalted water", 15,0,2,2.3,.8,.02,130,44,.3,2,32,31,0],
  kale:       ["Curly kale, boiled in unsalted water", 26,.24,.9,3.5,2.7,.02,229,231,1.1,350,25,97,0],
  peas:       ["Peas, frozen, boiled in unsalted water", 70,.14,5.9,5.5,5.5,.01,177,37,1.8,46,12,31,0],
  broccoli:   ["Broccoli, green, boiled in unsalted water", 28,.12,1.6,2.8,3.3,.02,212,35,.6,100,44,34,0],
  broccoliSt: ["Broccoli, green, steamed", 34,.12,2,3.8,4.1,.02,373,44,.75,61,60,72,0],
  neeps:      ["Swede, flesh only, boiled in unsalted water", 26,0,5.7,3,.7,.01,175,37,.16,4,15,19,0],
  leeks:      ["Leeks, boiled in unsalted water", 16,.03,2.3,1.9,1.2,0,169,42,.22,9,2,44,0],
  sausage:    ["Sausages, pork, chilled, grilled", 294,8,1.5,2.3,15,1.6,190,110,1.1,0,5,4,1],
  bacon:      ["Bacon rashers, streaky, grilled", 337,9.8,0,0,24,4.2,330,9,.8,0,0,3,1],
  stuffing:   ["Stuffing, sage and onion, homemade", 253,4.2,5.4,null,5.6,.66,173,68,1.1,null,1,10,.4],
  cauliWhole: ["Cauliflower cheese, made with whole milk, homemade", 102,3.4,3.1,1.3,5.3,.26,223,116,.37,null,19,23,.4],
  cauliSkim:  ["Cauliflower cheese, made with skimmed milk, homemade", 94,2.8,3.2,1.3,5.3,.26,224,117,.37,null,19,23,.4],
  gravy:      ["Gravy instant granules, made up with water", 30,.77,.4,.1,.3,.96,11,2,.04,null,0,0,0],
  cola:       ["Cola", 41,0,11,0,0,.01,1,6,0,0,0,0,0],
  juice:      ["Orange juice, chilled", 36,0,8.6,0,.9,0,158,8,.07,7,40,22,0],
  pudding:    ["Pudding, Christmas, retail", 285,3.6,46,4,3,.25,340,35,1.2,null,0,9,0],
  cream:      ["Cream, fresh, double, including Jersey cream", 496,33,1.7,0,1.6,.06,65,49,.06,860,1,7,.6],
  custard:    ["Custard, made up with semi-skimmed milk", 95,1.2,11,0,4,.17,184,140,.11,23,1,8,.9],
  clementine: ["Citrus fruit, soft/easy peelers, flesh only", 41,.04,9.6,1.5,.7,0,128,25,.09,18,42,19,0],
  mincepie:   ["Mince pies, retail", 377,6,36,2.6,3.8,.25,211,66,1.2,28,0,14,0],
  yoghurt:    ["Yogurt, low fat, plain", 57,.66,7.5,null,4.8,.16,228,162,.08,8,1,18,.3],
  trifle:     ["Trifle, homemade", 167,4.4,17,null,2.7,null,121,62,.3,127,5,7,.2],
  choclog:    ["Cake, Swiss rolls, chocolate covered and filled, retail", 414,12,41,3.1,4.5,.65,331,85,2.7,49,0,13,.2],
  raspberries:["Raspberries, raw", 25,.1,5.1,3.7,.8,0,164,16,.41,1,19,55,0],
  fruitsalad: ["Fruit salad, homemade", 59,null,14,null,.7,0,155,12,.16,4,24,null,0]
};

/* Free sugars, g per 100g: sugars that are added, or that come from juice, honey and syrup. Sugars inside whole fruit, dried fruit, vegetables and milk are not free sugars (SACN).
   CoFID gives only total sugars. A food that is not in this list has no free sugars, or almost none. For cola and juice, all the sugars are free.
   ESTIMATES made for this game, because these foods mix added sugar with dried fruit or milk: pudding and mincepie (about half and two thirds of the total), trifle (about two thirds), custard (total minus the milk sugar, about 4.6g), choclog (all of it). */
var FREE = {cola:11, juice:8.6, pudding:23, mincepie:24, trifle:11, custard:6.4, choclog:41, sausage:1.5, gravy:.4};
var FREE_ABOUT = ["pudding","mincepie","trifle","custard","choclog"];

/* The baubles. day = the adult daily amount: the UK nutrient reference value for vitamins and minerals, the reference intake for protein, and the NHS advice for fibre. */
var NUTRIENTS = [
  {id:"fibre", name:"Fibre", unit:"g", day:30, col:"#8d5a2b", job:"Fibre keeps your tummy working well. It also feeds the friendly bacteria in your gut."},
  {id:"protein", name:"Protein", unit:"g", day:50, col:"#c23b5e", job:"Protein helps you grow, and helps to build your muscles."},
  {id:"vitc", name:"Vitamin C", unit:"mg", day:80, col:"#e8590c", job:"Vitamin C helps your body fight germs. It also helps you take in iron from plants."},
  {id:"vita", name:"Vitamin A", unit:"µg", day:800, col:"#c27803", job:"Vitamin A helps you to see, even when the light is low. It helps your skin too."},
  {id:"folate", name:"Folate", unit:"µg", day:200, col:"#2f7d32", job:"Folate helps your body to make blood and new cells."},
  {id:"potassium", name:"Potassium", unit:"mg", day:2000, col:"#7048b6", job:"Potassium helps your muscles and your nerves to work."},
  {id:"iron", name:"Iron", unit:"mg", day:14, col:"#a02c2c", job:"Iron helps your blood to carry oxygen around your body."},
  {id:"calcium", name:"Calcium", unit:"mg", day:800, col:"#1f6fa8", job:"Calcium keeps your bones and teeth strong."},
  {id:"b12", name:"Vitamin B12", unit:"µg", day:2.5, col:"#0f7c7c", job:"Vitamin B12 helps your nerves to work, and helps to make red blood cells."}
];
var GLOW = 33, SHINE = 66;   /* % of a day. This is a rule made for the game: a main meal is about a third of the day, so a bauble lights at a third and shines at two thirds. */
var LIMITS = [ {id:"sat", name:"Saturated fat", day:20}, {id:"salt", name:"Salt", day:6}, {id:"free", name:"Free sugars", day:30} ];   /* g a day for an adult: reference intakes for saturated fat and salt, NHS advice for free sugars */

/* The menu. parts = [row of TABLE, grams]. five = counts towards 5 A DAY. say = Neepy's words (spoken: a new line needs a new recording). */
var STEPS = [
  {id:"main", name:"Main dish", ask:"Choose a main dish, or half portions of two", min:1, max:2},
  {id:"potato", name:"Potatoes", ask:"Choose your potatoes", min:1, max:1},
  {id:"veg", name:"Vegetables", ask:"Choose at least 3 vegetables. Add as many as you like!", min:3, max:9},
  {id:"extra", name:"Extras", ask:"Choose up to 2 extras", min:0, max:2},
  {id:"drink", name:"Drink", ask:"Choose your drink", min:1, max:1},
  {id:"pudding", name:"Pudding", ask:"Choose your pudding", min:1, max:1}
];
var FOODS = {
  turkey:   {step:"main", name:"Roast turkey", portion:"100g, with skin", parts:[["turkeySkin",100]], say:"Turkey! It is full of protein."},
  beef:     {step:"main", name:"Roast beef", portion:"100g, with fat", parts:[["beefFat",100]], say:"Roast beef! It gives you protein and lots of vitamin B12."},
  salmon:   {step:"main", name:"Baked salmon", portion:"100g", parts:[["salmon",100]], say:"Salmon! It has protein and lots of vitamin B12."},
  nutroast: {step:"main", name:"Nut roast", portion:"100g slice", parts:[["nutroast",100]], say:"Nut roast! Plants have protein and iron too."},
  roasties: {step:"potato", name:"Roast potatoes", portion:"150g, cooked in lard", parts:[["roastLard",150]], say:"Crunchy roast potatoes! They give you potassium."},
  mash:     {step:"potato", name:"Mashed potatoes", portion:"150g, with butter", parts:[["mashButter",150]], say:"Fluffy mash! Potatoes give you energy."},
  sprouts:  {step:"veg", five:1, colour:"green", name:"Brussels sprouts", portion:"80g", parts:[["sprouts",80]], say:"Sprouts! Small, but packed with vitamin C and folate."},
  carrots:  {step:"veg", five:1, colour:"orange", name:"Carrots", portion:"80g", parts:[["carrots",80]], say:"Carrots! Your body turns their orange colour into vitamin A."},
  parsnips: {step:"veg", five:1, colour:"cream", name:"Roast parsnips", portion:"80g", parts:[["parsnips",80]], say:"Parsnips! They taste sweet, and they bring you fibre."},
  redcabbage:{step:"veg", five:1, colour:"purple", name:"Red cabbage", portion:"80g", parts:[["redcabbage",80]], say:"Red cabbage! It is purple, and it has vitamin C."},
  kale:     {step:"veg", five:1, colour:"green", name:"Kale", portion:"80g", parts:[["kale",80]], say:"Kale! These leaves have calcium for your bones."},
  peas:     {step:"veg", five:1, colour:"green", name:"Peas", portion:"80g", parts:[["peas",80]], say:"Peas! Frozen peas count, and they bring you fibre."},
  broccoli: {step:"veg", five:1, colour:"green", name:"Broccoli", portion:"80g, boiled", parts:[["broccoli",80]], say:"Broccoli! Little green trees with vitamin C."},
  neeps:    {step:"veg", five:1, colour:"yellow", name:"Neeps (swede)", portion:"80g", parts:[["neeps",80]], say:"Neeps! That is my family! We have vitamin C."},
  leeks:    {step:"veg", five:1, colour:"green", name:"Leeks", portion:"80g", parts:[["leeks",80]], say:"Leeks! They bring you some folate."},
  pigs:     {step:"extra", name:"Pigs in blankets", portion:"3", parts:[["sausage",60],["bacon",24]], say:"Pigs in blankets! Tasty, but salty."},
  stuffing: {step:"extra", name:"Sage and onion stuffing", portion:"50g", parts:[["stuffing",50]], say:"Stuffing! I can smell the sage."},
  cauli:    {step:"extra", five:1, colour:"cream", name:"Cauliflower cheese", portion:"100g, with whole milk", parts:[["cauliWhole",100]], say:"Cauliflower cheese! The milk and cheese bring calcium."},
  gravy:    {step:"extra", name:"Gravy", portion:"70g ladle", parts:[["gravy",70]], say:"Gravy! Most of the salt hides in the granules."},
  cola:     {step:"drink", name:"Cola", portion:"250ml glass", parts:[["cola",250]], say:"Fizzy cola! It is very sugary."},
  juice:    {step:"drink", five:1, name:"Orange juice", portion:"150ml small glass", parts:[["juice",150]], say:"Orange juice! One small glass is enough for a day."},
  water:    {step:"drink", name:"Water", portion:"250ml glass", parts:[], say:"Water! The best drink for a thirsty body."},
  pudding:  {step:"pudding", name:"Christmas pudding", portion:"100g, with double cream", parts:[["pudding",100],["cream",30]], say:"Christmas pudding! It is full of dried fruit."},
  clementine:{step:"pudding", five:1, name:"Clementines", portion:"2 small", parts:[["clementine",100]], say:"Clementines! Sweet, juicy and full of vitamin C."},
  mincepie: {step:"pudding", name:"Mince pie", portion:"1, with double cream", parts:[["mincepie",55],["cream",30]], say:"Mince pie! It is full of spicy dried fruit."},
  trifle:   {step:"pudding", name:"Trifle", portion:"120g bowl", parts:[["trifle",120]], say:"Trifle! Wobbly, creamy and fruity."},
  choclog:  {step:"pudding", name:"Chocolate log", portion:"60g slice", parts:[["choclog",60]], say:"Chocolate log! A sweet treat to share."},
  fruitsalad:{step:"pudding", five:1, name:"Fruit salad", portion:"120g bowl", parts:[["fruitsalad",120]], say:"Fruit salad! A bowl full of different colours."}
};

/* The swaps. Each one belongs to a dish. The first option is the good one (it changes the dish to parts and portion); the game shuffles them.
   focus = the number that changes. keep = Neepy's words if the player keeps the dish as it is. */
var SWAPS = {
  turkey:  {focus:"sat", done:"turkey without the skin", q:"This turkey still has its skin. How can we cut the saturated fat?", portion:"100g, without skin", parts:[["turkey",100]], options:[
    ["Leave the skin on the side", "Good swap! The skin holds a lot of the fat. The meat keeps its protein."],
    ["Spread butter on top", "Butter adds more saturated fat. Try another one!"],
    ["Eat only the skin", "The skin is the fattiest part. Try another one!"]]},
  beef:    {focus:"sat", done:"beef with the fat trimmed off", q:"This roast beef has a strip of fat around it. How can we cut the saturated fat?", portion:"100g, fat trimmed off", parts:[["beefLean",100]], options:[
    ["Trim off the strip of fat", "Good swap! Less saturated fat, and the meat keeps all its iron."],
    ["Spread butter on top", "Butter adds more saturated fat. Try another one!"],
    ["Pour the fat over the potatoes", "Then the fat is still on your plate! Try another one!"]]},
  roasties:{focus:"sat", done:"roast potatoes in rapeseed oil", q:"These roast potatoes were cooked in lard. How can we cut the saturated fat?", portion:"150g, cooked in rapeseed oil", parts:[["roastOil",150]], options:[
    ["Roast them in rapeseed oil", "Good swap! Still crunchy, with much less saturated fat."],
    ["Roast them in butter", "Butter has lots of saturated fat too. Try another one!"],
    ["Have no potatoes at all", "No need! Potatoes give you energy and potassium. Just change the fat."]]},
  mash:    {focus:"sat", done:"mash with reduced fat spread", q:"This mash is made with butter. How can we cut the saturated fat?", portion:"150g, with reduced fat spread", parts:[["mashSpread",150]], options:[
    ["Use a reduced fat spread", "Good swap! Still fluffy, with less saturated fat."],
    ["Pour in double cream", "Cream has lots of saturated fat too. Try another one!"],
    ["Have no potatoes at all", "No need! Potatoes give you energy and potassium. Just change the fat."]]},
  broccoli:{focus:"vitc", done:"steamed broccoli", q:"This broccoli was boiled. How can we keep more of its vitamin C?", portion:"80g, steamed", parts:[["broccoliSt",80]], options:[
    ["Steam it", "Good swap! Less vitamin C is lost when it is not sitting in water."],
    ["Boil it for longer", "More boiling means more vitamin C is lost. Try another one!"],
    ["Chop it very small, then boil it", "Tiny pieces lose even more vitamin C to the water. Try another one!"]]},
  cauli:   {focus:"sat", done:"a sauce made with skimmed milk", q:"This cheese sauce is made with whole milk. How can we cut the saturated fat?", portion:"100g, with skimmed milk", parts:[["cauliSkim",100]], options:[
    ["Make the sauce with skimmed milk", "Good swap! A little less saturated fat, and just as much calcium."],
    ["Add double the cheese", "More cheese brings more saturated fat and salt. Try another one!"],
    ["Take out the cauliflower", "Oh no, that is the vegetable! Try another one!"]]},
  pigs:    {focus:"salt", done:"one pig in a blanket", q:"Sausages and bacon are both salty. How can we cut the salt?", portion:"1", parts:[["sausage",20],["bacon",8]], options:[
    ["Have one, and enjoy every bite", "Good swap! You still get the treat, with a lot less salt."],
    ["Fry them in oil", "Frying adds fat, and the salt is still there. Try another one!"],
    ["Cover them in gravy", "Gravy is salty too! Try another one!"]]},
  gravy:   {focus:"salt", done:"gravy with half the granules", q:"Most of the salt in gravy comes from the granules. How can we cut it?", portion:"70g ladle, half the granules", parts:[["gravy",35]], options:[
    ["Use half the granules, with herbs and vegetable water", "Good swap! The vegetable water adds flavour, and herbs do the rest."],
    ["Crumble in a stock cube", "Most stock cubes are very salty. Try another one!"],
    ["Pour on twice as much", "Twice the gravy means twice the salt. Try another one!"]]},
  cola:    {focus:"free", done:"fizzy water with orange", q:"Cola has a lot of sugar. What could we drink instead?", name:"Fizzy water with orange", pic:"water", portion:"250ml glass", parts:[], options:[
    ["Fizzy water with orange slices", "Good swap! Bubbles and flavour, with almost no sugar."],
    ["A giant glass of orange juice", "Juice is sugary too. One small glass a day is enough. Try another one!"],
    ["Full sugar lemonade", "That is another sugary drink. Try another one!"]]},
  pudding: {focus:"sat", done:"custard on the pudding", q:"This pudding comes with double cream. What else could go on top?", portion:"100g, with custard", parts:[["pudding",100],["custard",60]], options:[
    ["Custard made with semi-skimmed milk", "Good swap! Much less saturated fat, and more calcium."],
    ["Brandy butter", "That is butter and sugar. Try another one!"],
    ["Even more cream", "That adds even more saturated fat. Try another one!"]]},
  mincepie:{focus:"sat", done:"yoghurt with the mince pie", q:"This mince pie comes with double cream. What else could go on top?", portion:"1, with low fat yoghurt", parts:[["mincepie",55],["yoghurt",45]], options:[
    ["Plain low fat yoghurt", "Good swap! Cool and creamy, with much less saturated fat."],
    ["Brandy butter", "That is butter and sugar. Try another one!"],
    ["Even more cream", "That adds even more saturated fat. Try another one!"]]},
  choclog: {focus:"sat", done:"half a slice of chocolate log with raspberries", q:"Chocolate log has a lot of saturated fat. How can we cut it, and still enjoy it?", portion:"half a slice, with raspberries", parts:[["choclog",30],["raspberries",60]], options:[
    ["Have half a slice, with raspberries", "Good swap! Still chocolate, with juicy fruit and more fibre."],
    ["Add some ice cream", "Ice cream brings more saturated fat. Try another one!"],
    ["Eat the icing first", "Same cake, same saturated fat! Try another one!"]]}
};
var SAY = {
  hello:"Merry Christmas! Let's make a dinner that lights up the tree!",
  plateNeepy:"This plate is for me! Fill it with anything you like.",
  plateDougie:"This plate is for Dougie. Seagulls are always hungry!",
  both:"Two dinners, two different trees! Which foods made the difference?",
  lights:"Look at the tree! Each dish lights up different baubles.",
  dark:"One bauble needs more light. Which vegetable could help?",
  darkOk:"Yes! That vegetable makes the bauble brighter.",
  darkNo:"That one is tasty, but it has less of what we need. Try another one!",
  keep:"That is fine too. It's Christmas!",
  end:"Dinner is ready! Every food has a place at the table.",
  shine:"This bauble is lit. Which vegetable could make it shine?",
  shineOk:"Yes! Now that bauble is shining.",
  off:"OK, that one is off the plate.",
  yes:"Yes! That's right!", no:"Not this time!",
  cracker:"Snap! Let's see what is inside the cracker."
};

/* Dougie's words, for the plate that belongs to him. He speaks a line only if js/voices-dougie.js has its recording; until then Neepy says the matching line above.
   foods = when a food goes on his plate. swaps = [the question, the reply to the good swap]. Neepy still explains the baubles and the wrong answers. */
var DOUGIE = {
  say:{
    plateDougie:"Ooh, a plate for me! I have flown a long way, and I am hungry.",
    lights:"Look at my tree! Each dish lights up different baubles.",
    dark:"One of my baubles needs more light. Which vegetable could help?",
    darkOk:"Brilliant! My bauble is brighter now.",
    darkNo:"Tasty, but it has less of what I need. Have another look.",
    keep:"Aye, that is fine too. It's Christmas!",
    end:"My dinner is ready! Thank you. I will not even steal your chips."
  },
  foods:{
    turkey:"Turkey! Its protein helps to keep my wings strong.",
    beef:"Roast beef! Plenty of protein, and plenty of vitamin B12.",
    salmon:"Salmon! Seagulls love fish. It brings protein and vitamin B12.",
    nutroast:"Nut roast! Protein and iron, and it all comes from plants.",
    roasties:"Roast potatoes! Crunchy outside, fluffy inside, and they bring potassium.",
    mash:"Mash! A soft cloud of potato to give me energy.",
    sprouts:"Sprouts! Wee green balls of vitamin C and folate.",
    carrots:"Carrots! My body can turn their orange colour into vitamin A.",
    parsnips:"Parsnips! Sweet and golden, with lots of fibre.",
    redcabbage:"Red cabbage! It looks purple to me, and it brings vitamin C.",
    kale:"Kale! Curly leaves with calcium for strong bones.",
    peas:"Peas! I can peck them one by one. They bring me fibre.",
    broccoli:"Broccoli! A wee forest on my plate, with vitamin C.",
    neeps:"Neeps! They are Neepy's cousins, and they bring vitamin C.",
    leeks:"Leeks! Lovely in soup too. They bring me some folate.",
    pigs:"Pigs in blankets! Very tasty, and very salty.",
    stuffing:"Stuffing! Sage and onion. It smells like Christmas.",
    cauli:"Cauliflower cheese! There is calcium in that cheesy sauce.",
    gravy:"Gravy! Watch out, the granules are salty.",
    cola:"Cola! It tickles my beak, but it has a lot of sugar.",
    juice:"Orange juice! One small glass a day is plenty.",
    water:"Water! The best drink after a long flight.",
    pudding:"Christmas pudding! So much dried fruit in one slice.",
    clementine:"Clementines! Easy to peel, even with a beak. Hello, vitamin C!",
    mincepie:"Mince pie! Spicy dried fruit in a crumbly case.",
    trifle:"Trifle! Look at it wobble!",
    choclog:"Chocolate log! I will share it with Neepy.",
    fruitsalad:"Fruit salad! So many colours in one bowl."
  },
  swaps:{
    turkey:["My turkey still has its skin. How can we cut the saturated fat?", "Good swap! A lot of the fat is in the skin, and I still get my protein."],
    beef:["My roast beef has a strip of fat around it. How can we cut the saturated fat?", "Good swap! Less saturated fat, and all the iron is still there."],
    roasties:["My roast potatoes were cooked in lard. How can we cut the saturated fat?", "Good swap! Just as crunchy, with much less saturated fat."],
    mash:["There is butter in my mash. How can we cut the saturated fat?", "Good swap! Still a soft cloud, with less saturated fat."],
    broccoli:["My broccoli was boiled. How can we keep more of its vitamin C?", "Good swap! Steam keeps more vitamin C in my wee forest."],
    cauli:["My cheese sauce is made with whole milk. How can we cut the saturated fat?", "Good swap! A little less saturated fat, and the calcium stays."],
    pigs:["Sausages and bacon are both salty. How can we cut the salt on my plate?", "Good swap! One is still a treat, with a lot less salt."],
    gravy:["Most of the salt in my gravy comes from the granules. How can we cut it?", "Good swap! Herbs and vegetable water bring the flavour."],
    cola:["My cola has a lot of sugar. What could I drink instead?", "Good swap! It still tickles my beak, with almost no sugar."],
    pudding:["My pudding comes with double cream. What else could go on top?", "Good swap! Warm custard has much less saturated fat, and more calcium."],
    mincepie:["My mince pie comes with double cream. What else could go on top?", "Good swap! Cool, creamy, and much less saturated fat."],
    choclog:["My chocolate log has a lot of saturated fat. How can we cut it, and still enjoy it?", "Good swap! I still get my chocolate, and the raspberries bring fibre."]
  }
};

/* Cracker quiz. The first option is the right one; the game shuffles them. hint = what Neepy says for each wrong option. pics = pictures of the options (ids in FOODS).
   Neepy reads everything aloud (js/voices-cracker.js), so a changed line needs a new recording. */
var QUIZ = [
  {q:"Which one gives you the most vitamin C?", o:["Brussels sprouts","Carrots","Peas"], pics:["sprouts","carrots","peas"], hint:["","Carrots are best at vitamin A. Try another one!","Peas have a little, but another one has much more."], why:"80g of boiled sprouts has about 32mg of vitamin C. That is 40% of what an adult needs in a day.", joke:["What do snowmen eat for breakfast?","Snowflakes!"]},
  {q:"Which one does not count towards your 5 A DAY?", o:["Roast potatoes","Parsnips","Neeps"], pics:["roasties","parsnips","neeps"], hint:["","Parsnips do count. Look for a starchy food.","Neeps do count! Look for a starchy food."], why:"Potatoes are a starchy food, like bread and pasta. Parsnips and neeps (swede) do count.", joke:["Why did the carrot win a prize?","It was outstanding in its field!"]},
  {q:"You boil broccoli. Where does some of its vitamin C go?", o:["Into the cooking water","Into the spoon","Nowhere"], hint:["","The spoon is only for stirring! What is all around the broccoli?","Some of it does get away. What is all around the broccoli?"], why:"Vitamin C dissolves in water, and heat breaks it down. Steam your vegetables, or use the water in your gravy.", joke:["What do you get if you cross a snowman and a vampire?","Frostbite!"]},
  {q:"What makes carrots orange?", o:["Beta-carotene","Chlorophyll","Orange juice"], hint:["","Chlorophyll is green. You can find it in sprouts.","Funny, but no! The colour grows inside the carrot."], why:"Your body can turn beta-carotene into vitamin A, which helps you to see. Chlorophyll is the green colour in sprouts.", joke:["What is orange and sounds like a parrot?","A carrot!"]},
  {q:"You add vinegar to red cabbage. What happens to its colour?", o:["It turns pinker","It turns green","It turns white"], hint:["","That can happen with baking soda. Vinegar is an acid.","The colour does not go away. It changes."], why:"Red cabbage has a colour called anthocyanin. It turns pinker in acids such as vinegar or lemon juice.", joke:["What did one snowman say to the other?","Can you smell carrots?"]},
  {q:"Which of these gives you fibre?", o:["Peas","Turkey","Salmon"], pics:["peas","turkey","salmon"], hint:["","Turkey is a meat. Fibre comes from plants.","Salmon is a fish. Fibre comes from plants."], why:"Fibre comes from plants. Meat and fish have almost none.", joke:["Why is it so cold at Christmas?","Because it's Decembrrr!"]},
  {q:"Why do sprouts taste very bitter to some people?", o:["Because of their genes","Because of their teeth","Because of their hats"], hint:["","Teeth help us to chew, not to taste. Try another one!","Hats only keep our heads warm! Try another one."], why:"Sprouts have natural bitter chemicals. A gene for a taste receptor makes some people notice them more than others do.", joke:["What do you call a very strong snowman?","The abdominal snowman!"]},
  {q:"How soon should leftovers go in the fridge?", o:["Within 2 hours","The next morning","After 2 days"], hint:["","That is too long in a warm room. Germs would grow.","That is much too long! Germs would grow."], why:"Put leftovers in the fridge within 2 hours, and eat them within 2 days. Freeze anything you will not eat in time.", joke:["Why did the turkey join the band?","Because it had the drumsticks!"]}
];

var TALK_TIPS = ["Talk about what foods do for our bodies, not about weight or calories.","No food on this table is \"bad\". One festive meal does not change your health. What we eat most days matters more.","Families celebrate in different ways. Ask what is on the table for a special meal at home.","Not everyone has a big dinner. Keep the talk about foods, not about how much people have.","Check for allergies before you taste anything. Nuts, milk, eggs, wheat, fish, mustard and celery are common in festive food."];
var TALK = [
  {q:"Which vegetable on the table is your favourite? Which one would you try again?", ideas:["Taste can change. It can take many tries to like a new food.","The same vegetable can taste very different when it is roasted, steamed or raw."], more:"How would you cook a sprout for someone who does not like sprouts?"},
  {q:"Could one single food light up the whole tree?", ideas:["No single food gives us everything, so variety matters.","Carrots light up vitamin A, sprouts light up vitamin C, and turkey, salmon or nut roast bring protein."], more:"Which two foods make the best team?"},
  {q:"What can a dinner without meat or fish miss?", ideas:["Vitamin B12 is found naturally in foods from animals. Vegans need fortified foods or a supplement.","Nut roast, peas and beans bring protein and iron. Vitamin C in the same meal helps us to take in that iron."], more:"Where could vitamin B12 come from in a vegan dinner?"},
  {q:"Why change the cooking, and not just take the food away?", ideas:["Roast potatoes in rapeseed oil have much less saturated fat than in lard, and just as much potassium.","Small changes are easier to keep than giving up foods we love."], more:"What small swap could your family try this week?"},
  {q:"What can we do with the leftovers?", ideas:["Soup, bubble and squeak, or a sandwich with lots of salad.","Fridge within 2 hours, eat within 2 days, and reheat only once until steaming hot."], more:"Can you invent a Boxing Day recipe with three leftovers?"},
  {q:"The baubles use adult amounts. Would yours be the same?", ideas:["Children need smaller amounts of most nutrients. For fibre, it is about 20g a day at ages 5 to 11, 25g at 11 to 16 and 30g for adults.","A child's portion of vegetables is about what fits in the palm of their hand."], more:"Why might a teenager need more iron than a younger child?"}
];

var SOURCES = [
  "Public Health England. McCance and Widdowson's Composition of Foods Integrated Dataset (CoFID), 2021, read through the food pages of patient.info.",
  "Daily amounts of vitamins and minerals, protein, saturates and salt: Regulation (EU) 1169/2011 as kept in UK law, Annex XIII.",
  "Free sugars: NHS advice (no more than 30g a day for adults) and the SACN definition. Free sugars in Christmas pudding, mince pies, trifle, custard and chocolate log are estimates, because the food tables give only total sugars.",
  "Fibre in nut roast: Norwegian Food Composition Database, matvaretabellen.no (CoFID gives no number).",
  "What each vitamin and mineral does: authorised health claims, Regulation (EU) 432/2012 as kept in UK law.",
  "NHS. How to get more fibre into your diet. 5 A Day: what counts?",
  "British Dietetic Association. Eat, drink and be healthy this Christmas (ideas for swaps).",
  "Food Standards Scotland. Christmas food safety checklist (leftovers).",
  "Vitamin C and cooking: Effect of different cooking methods on the content of vitamins and true retention in selected vegetables. Food Science and Biotechnology, 2018. doi 10.1007/s10068-017-0281-1."
];

/* ---------- sums used by the game and the printable pack ---------- */
function sumParts(parts){
  var t = {missing: {}, free: 0, about: false}; COLS.forEach(function(c){ t[c] = 0; });
  parts.forEach(function(p){ var row = TABLE[p[0]]; COLS.forEach(function(c, i){ var v = row[i + 1]; if (v === null) t.missing[c] = 1; else t[c] += v * p[1] / 100; }); t.free += (FREE[p[0]] || 0) * p[1] / 100; if (FREE_ABOUT.indexOf(p[0]) >= 0) t.about = true; });
  return t;
}
function pct(n, v){ return v / n.day * 100; }
function light(p){ return p >= SHINE ? 2 : p >= GLOW ? 1 : 0; }
function num(v){ return v >= 20 ? String(Math.round(v)) : v >= 1 ? String(Math.round(v * 10) / 10) : String(Math.round(v * 100) / 100); }
function byId(list, id){ return list.filter(function(x){ return x.id === id; })[0]; }
