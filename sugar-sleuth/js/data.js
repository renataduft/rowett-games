/* Sugar Sleuth data. Edit words and numbers here.
   per100: values per 100g (or per 100ml for drinks): kcal, fat, sat (saturates), sugar (total sugars), salt.
   Source: McCance and Widdowson's Composition of Foods Integrated Dataset (CoFID) 2021. src = the CoFID food name.
   Cubes, label numbers, % reference intakes and traffic light colours are all worked out from these in js/label.js.
   sugarKind: "free", "mostly" (mostly free), "mix" (free and natural) or "natural". */
var CUBE_G = 4;   // one sugar cube is about 4g

var FOODS = [
  /* ---- Level 1: drinks ---- */
  {id:"cola", level:1, name:"Cola", portion:"1 can", size:330, drink:true, sugarKind:"free",
   per100:{kcal:41, fat:0, sat:0, sugar:11, salt:0.01}, src:"Cola",
   clue:"It looks clear and bubbly. You can't see what is dissolved in it.",
   fact:"All the sugar in cola is free sugar, and it bathes your teeth with every sip. Water, plain milk and sugar-free drinks are easy swaps."},
  {id:"juice", level:1, name:"Orange juice", portion:"1 small glass", size:150, drink:true, sugarKind:"free",
   per100:{kcal:36, fat:0, sat:0, sugar:8.6, salt:0}, src:"Orange juice, chilled",
   clue:"It is made from nothing but oranges.",
   fact:"Juicing lets the sugar out of the fruit's cells, so it counts as free sugar. Juice still has vitamin C: one small glass a day, with a meal, counts towards your 5 A Day."},
  {id:"milk", level:1, name:"Semi-skimmed milk", portion:"1 glass", size:200, drink:true, sugarKind:"natural",
   per100:{kcal:46, fat:1.7, sat:1.1, sugar:4.7, salt:0.11}, src:"Milk, semi-skimmed, pasteurised, average",
   clue:"Nobody adds sugar to plain milk. So is the answer zero?",
   fact:"Milk has its own natural sugar, called lactose. It is not a free sugar, so it does not count towards your daily limit. Milk gives you calcium for bones and teeth."},
  {id:"smoothie", level:1, name:"Fruit smoothie", portion:"1 bottle", size:250, drink:true, sugarKind:"free",
   per100:{kcal:49, fat:0.1, sat:0, sugar:12, salt:0}, src:"Smoothies",
   clue:"Lots of fruit goes into one little bottle.",
   fact:"Blending breaks up the fruit and frees its sugar. The NHS says to keep juice and smoothies to 150ml a day in total, so this bottle is more than one serving."},
  {id:"squash", level:1, name:"No added sugar squash", portion:"1 glass, made with water", size:250, drink:true, sugarKind:"free",
   per100:{kcal:1, fat:0, sat:0, sugar:0.3, salt:0.06}, src:"Fruit juice drink/squash, no sugar added, diluted",
   clue:"It tastes sweet. Read its name again, detective!",
   fact:"Sweeteners make this drink taste sweet with almost no sugar. Water and plain milk are still the best everyday drinks."},
  {id:"energy", level:1, name:"Energy drink", portion:"1 large can", size:500, drink:true, sugarKind:"free",
   per100:{kcal:42, fat:0, sat:0, sugar:11, salt:0.15}, src:"Energy drink, carbonated",
   clue:"Check the size of the can. It is much bigger than a cola can.",
   fact:"One big can has about two days' worth of free sugars for a 7 to 10 year old. It also has a lot of caffeine, so energy drinks are not suitable for children."},

  /* ---- Level 2: snacks ---- */
  {id:"chocolate", level:2, name:"Milk chocolate", portion:"1 bar", size:50, sugarKind:"mostly",
   per100:{kcal:519, fat:31, sat:19, sugar:56, salt:0.22}, src:"Chocolate, milk",
   clue:"More than half of the bar is one ingredient.",
   fact:"More than half of milk chocolate is sugar. Sharing a bar, or having a few squares, cuts the cubes down quickly."},
  {id:"yoghurt", level:2, name:"Fruit yoghurt", portion:"1 pot, low fat", size:125, sugarKind:"mix",
   per100:{kcal:78, fat:1.1, sat:0.8, sugar:13, salt:0.16}, src:"Yogurt, low fat, fruit",
   clue:"The pot says low fat. Does that mean low sugar?",
   fact:"Low fat does not mean low sugar. Some of this sugar is natural milk sugar, and the rest is added. Plain yoghurt with chopped fruit has much less."},
  {id:"crisps", level:2, name:"Ready salted crisps", portion:"1 bag", size:25, sugarKind:"mix",
   per100:{kcal:493, fat:29, sat:2.5, sugar:0.9, salt:1.5}, src:"Potato crisps, fried in sunflower oil",
   clue:"These are salty, not sweet.",
   fact:"Almost no sugar! But look at the fat light. A good detective checks every light, not just one."},
  {id:"cerealbar", level:2, name:"Fruit and nut cereal bar", portion:"1 bar", size:35, sugarKind:"mix",
   per100:{kcal:354, fat:11, sat:3.9, sugar:34, salt:0.16}, src:"Cereal bars, with fruit and/or nuts, no chocolate, unfortified",
   clue:"It has oats, fruit and nuts. What sticks them all together?",
   fact:"Cereal bars are often held together with syrup or honey, which are free sugars. About a third of this bar is sugar."},
  {id:"raisins", level:2, name:"Raisins", portion:"1 small handful", size:30, sugarKind:"natural",
   per100:{kcal:256, fat:1, sat:0.15, sugar:63, salt:0.04}, src:"Raisins, dried",
   clue:"These are grapes with the water taken out.",
   fact:"A red light, but nobody added sugar! Drying grapes packs their natural sugar close together. A handful is one of your 5 A Day. They stick to teeth, so eat them with a meal."},
  {id:"doughnut", level:2, name:"Jam doughnut", portion:"1 doughnut", size:75, sugarKind:"mostly",
   per100:{kcal:321, fat:13, sat:5, sugar:20, salt:1}, src:"Doughnuts, with jam",
   clue:"Look for sugar in three places: outside, inside and in the dough.",
   fact:"There is sugar on the outside, in the jam and in the dough. Buns, cakes and biscuits are among the biggest sources of free sugars for UK children."},

  /* ---- Level 3: sneaky foods ---- */
  {id:"beans", level:3, name:"Baked beans", portion:"half a can", size:200, sugarKind:"mix",
   per100:{kcal:81, fat:0.5, sat:0.09, sugar:4.8, salt:0.65}, src:"Baked beans, canned in tomato sauce",
   clue:"The beans are not sweet. What about the sauce?",
   fact:"There is some sugar in the sauce, but the sugars light is green. Beans are full of fibre and protein and count as one of your 5 A Day. Reduced sugar and salt cans are a good swap."},
  {id:"ketchup", level:3, name:"Tomato ketchup", portion:"1 tablespoon", size:15, sugarKind:"mostly",
   per100:{kcal:115, fat:0.1, sat:0, sugar:28, salt:2}, src:"Tomato ketchup",
   clue:"It is only one spoonful.",
   fact:"More than a quarter of ketchup is sugar, so the light is red. But one spoonful is only about one cube. How many spoonfuls do you use?"},
  {id:"soup", level:3, name:"Cream of tomato soup", portion:"half a can", size:200, sugarKind:"mix",
   per100:{kcal:51, fat:2, sat:0.27, sugar:5.5, salt:0.61}, src:"Soup, cream of tomato, canned",
   clue:"Tomatoes can be sharp. How do soup makers balance that?",
   fact:"Tomatoes have a little sugar of their own, and makers often add more to balance the sharp taste. Savoury foods can hide sugar too!"},
  {id:"frosted", level:3, name:"Frosted cornflakes", portion:"1 small bowl, no milk", size:30, sugarKind:"mostly",
   per100:{kcal:350, fat:0.5, sat:0.09, sugar:38, salt:0.75}, src:"Breakfast cereal, cornflakes, frosted, fortified",
   clue:"What do you think the frosting is made of?",
   fact:"More than a third of the box is sugar. Many people pour a bigger bowl than 30g, so they get more cubes than the label says."},
  {id:"bran", level:3, name:"Bran flakes", portion:"1 small bowl, no milk", size:30, sugarKind:"mostly",
   per100:{kcal:333, fat:2.2, sat:0.31, sugar:21, salt:0.9}, src:"Breakfast cereal, bran flakes, fortified",
   clue:"This is a high fibre cereal. Is there any sugar in it?",
   fact:"Even plain-looking cereals can have added sugar. Bran flakes do give you lots of fibre. Plain wheat biscuits and porridge oats have much less sugar."},
  {id:"pasta", level:3, name:"Tomato pasta sauce", portion:"quarter of a jar", size:125, sugarKind:"mix",
   per100:{kcal:65, fat:3.8, sat:0.54, sugar:6.3, salt:0.73}, src:"Sauce, pasta, tomato based, Napoletana",
   clue:"It is savoury, but check the ingredients list.",
   fact:"Some of this sugar comes from the tomatoes and some may be added. Making your own with canned tomatoes, garlic and herbs lets you decide."},

  /* ---- extra packs used only in the Label Detective cases ---- */
  {id:"yoghurtp", level:0, name:"Plain yoghurt", portion:"1 pot, low fat", size:125, sugarKind:"natural",
   per100:{kcal:57, fat:1, sat:0.66, sugar:7.5, salt:0.16}, src:"Yogurt, low fat, plain"},
  {id:"wheat", level:0, name:"Wheat biscuits", portion:"2 biscuits, no milk", size:38, sugarKind:"mostly",
   per100:{kcal:332, fat:1.9, sat:0.26, sugar:3.9, salt:0.7}, src:"Breakfast cereal, wheat biscuits, Weetabix type, unfortified"},
  {id:"chocmilk", level:0, name:"Chocolate milk", portion:"1 glass", size:200, drink:true, sugarKind:"mix",
   per100:{kcal:72, fat:1.5, sat:0.99, sugar:11, salt:0.11}, src:"Milk, flavoured, pasteurised, chocolate"},
  {id:"beansr", level:0, name:"Reduced sugar and salt beans", portion:"half a can", size:200, sugarKind:"mix",
   per100:{kcal:75, fat:0.5, sat:0.09, sugar:3.3, salt:0.48}, src:"Baked beans, canned in tomato sauce, reduced sugar, reduced salt"},
  {id:"digestives", level:0, name:"Digestive biscuits", portion:"2 biscuits", size:30, sugarKind:"mostly",
   per100:{kcal:463, fat:21, sat:7.7, sugar:18, salt:1.4}, src:"Biscuits, digestive, plain"},
  {id:"chocdig", level:0, name:"Chocolate digestives", portion:"2 biscuits", size:34, sugarKind:"mostly",
   per100:{kcal:488, fat:26, sat:13, sugar:24, salt:0.88}, src:"Biscuits, digestive, half coated in chocolate"},
  {id:"crispsl", level:0, name:"Lower fat crisps", portion:"1 bag", size:25, sugarKind:"mix",
   per100:{kcal:458, fat:22, sat:1.9, sugar:1.5, salt:1.8}, src:"Potato crisps, low fat"}
];

var LEVELS = [
  {id:1, name:"Drinks", pic:"cola", age:"Ages 6+", blurb:"How much sugar is hiding in the glass?"},
  {id:2, name:"Snacks", pic:"chocolate", age:"Ages 7+", blurb:"Lunchboxes, breaktime and treats."},
  {id:3, name:"Sneaky foods", pic:"ketchup", age:"Ages 8+", blurb:"Sugar in places you may not expect."},
  {id:4, name:"Label Detective", pic:"beans", age:"Ages 9+", blurb:"Read two labels and crack the case."}
];

/* Label Detective: nutrient = sugar, salt, sat or fat. basis = "per100" or "portion". The answer is worked out from the numbers. */
var CASES = [
  {a:"yoghurt", b:"yoghurtp", nutrient:"sugar", basis:"per100", title:"The case of the two yoghurts",
   why:"Both sugars lights are amber, so the colour alone can't solve it. The numbers can: plain yoghurt has about half the sugar, and it is nearly all natural milk sugar."},
  {a:"wheat", b:"frosted", nutrient:"sugar", basis:"per100", title:"The breakfast mystery",
   why:"Green beats red! Frosted cornflakes have almost ten times as much sugar in every 100g. Add fresh fruit to wheat biscuits for a sweeter bowl."},
  {a:"chocmilk", b:"milk", nutrient:"sugar", basis:"per100", title:"The milk moustache",
   why:"Plain milk only has its own natural sugar. Chocolate milk has more than twice as much, because sugar has been added."},
  {a:"beans", b:"beansr", nutrient:"salt", basis:"per100", title:"The salty beans",
   why:"Both salt lights are amber, but the reduced sugar and salt can has about a quarter less salt. Small swaps in foods you eat often add up."},
  {a:"digestives", b:"chocdig", nutrient:"sat", basis:"per100", title:"The biscuit tin",
   why:"Both saturates lights are red, so look at the numbers. The chocolate coating adds a lot of saturated fat. Too much of it can raise cholesterol in the blood."},
  {a:"crisps", b:"crispsl", nutrient:"fat", basis:"per100", title:"The crisp puzzle",
   why:"The lower fat crisps do have less fat, but their fat light is still red, and their salt light has turned red too. Words on the front of a pack never tell the whole story."},
  {a:"yoghurt", b:"ketchup", nutrient:"sugar", basis:"portion", title:"The portion trick",
   why:"Tricky! Ketchup is red because it is sugary per 100g, but we only eat a spoonful. The yoghurt is amber, yet the whole pot has about four times as much sugar. Always check the portion."}
];

var WHY = [
  {icon:"tooth", title:"It protects your teeth", text:"Bacteria in your mouth feed on sugar and make acid, which attacks your teeth. In Scotland, about 1 in 4 Primary 1 children already show signs of tooth decay. It can be prevented!"},
  {icon:"cube", title:"Most of us have too much", text:"Free sugars should give us no more than 5% of our energy. In the UK, children get about 10%, and fewer than 1 in 10 children aged 4 to 10 meet the target."},
  {icon:"heart", title:"It matters for long-term health", text:"Eating and drinking a lot of free sugars makes it easy to take in more energy than we need. Over the years, that can raise the risk of type 2 diabetes and heart disease."},
  {icon:"glass", title:"Sugar is easy to miss", text:"Sugar dissolves in drinks and hides in sauces and cereals. You can't see it, but you can read about it on the label."},
  {icon:"fruit", title:"Not all sugar is the same", text:"Free sugars are added to food and drinks, or found in juice, smoothies, honey and syrups. Sugar inside whole fruit, vegetables and plain milk is not a free sugar."},
  {icon:"light", title:"Labels give you the power", text:"Traffic lights let you compare two packs in seconds. Red does not mean never. It means have it less often, or in small amounts."}
];

/* NHS: the most free sugars in a day */
var LIMITS = [
  {age:"Age 4 to 6", g:19, cubes:5},
  {age:"Age 7 to 10", g:24, cubes:6},
  {age:"Age 11 and over", g:30, cubes:7}
];

var TALK_TIPS = [
  "Keep it curious. The fun is in the surprise, not in getting it right.",
  "Avoid calling foods good or bad. Talk about everyday foods and sometimes foods.",
  "Never comment on a child's own lunchbox, weight or body.",
  "Remember that families choose food for many reasons, such as cost, time, culture and allergies."
];
var TALK = [
  {q:"Which food or drink surprised you the most? Why?",
   ideas:["Sugar in drinks is dissolved, so our eyes can't see it.",
          "Savoury foods such as soup, sauce and ketchup can have sugar too.",
          "Some sweet-tasting drinks have almost none, because they use sweeteners."],
   more:"What would you check first the next time you are in a shop?"},
  {q:"A smoothie and a bowl of fruit are both made of fruit. Why does only one count as free sugars?",
   ideas:["In whole fruit, the sugar is locked inside the plant's cells, along with fibre.",
          "Blending and juicing break the cells and let the sugar out, where it can reach our teeth.",
          "We chew whole fruit slowly, and it fills us up. It is easy to drink several pieces of fruit in a minute."],
   more:"How many oranges do you think go into one glass of juice?"},
  {q:"Raisins have a red sugars light. Should we stop eating them?",
   ideas:["No. The sugar is natural, and raisins also give us fibre and count towards our 5 A Day.",
          "Traffic lights show total sugars. They can't tell natural sugar from added sugar.",
          "To find added sugar, read the ingredients list. Look for sugar, syrup, honey, glucose, fructose and words ending in \"ose\".",
          "Dried fruit sticks to teeth, so it is best eaten with a meal."],
   more:"What else can't a traffic light label tell you?"},
  {q:"Ketchup is red and baked beans are green. Which gives you more sugar on your plate?",
   ideas:["The colours are mostly based on 100g, so that we can compare foods fairly.",
          "We eat about 15g of ketchup but 200g of beans, so the beans give more sugar in total.",
          "Beans bring fibre and protein too, so the whole food matters, not just one number."],
   more:"How could you measure what 30g of cereal looks like in your own bowl?"},
  {q:"Companies choose whether to put traffic lights on the front of their packs. Should every pack have them?",
   ideas:["In the UK, front-of-pack traffic lights are voluntary. The nutrition table on the back is required on most packaged foods.",
          "Colours are quick to read, even for people who are in a hurry or find numbers hard.",
          "Some healthy foods, such as nuts, oily fish and cheese, can have red lights for fat."],
   more:"Design your own label. What would you show?"},
  {q:"What is one small swap you would enjoy?",
   ideas:["Swap a sugary drink for water, plain milk or a no added sugar drink.",
          "Mix half your usual cereal with a plain one.",
          "Stir chopped fruit into plain yoghurt.",
          "Keep sweet foods to mealtimes, to give your teeth a rest."],
   more:"Try your swap this week and report back. Did you notice the difference?"}
];

if (typeof module !== "undefined") module.exports = {CUBE_G:CUBE_G, FOODS:FOODS, LEVELS:LEVELS, CASES:CASES, WHY:WHY, LIMITS:LIMITS, TALK:TALK, TALK_TIPS:TALK_TIPS};
