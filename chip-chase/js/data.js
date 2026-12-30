/* The Great Chip Chase: every word and number in the game. The first option of a question is always the right one; the game shuffles them.
   A line is spoken only if there is a recording with exactly the same words (js/voices.js). */
var LEVELS = {
  e: {name: "Puff Explorer", age: "Ages 8 to 12", blurb: "Chase the chip, learn the talk trick and help Neepy to grow a bigger puff."},
  s: {name: "Puff Scientist", age: "Age 13 to adult", blurb: "Run the same chase with real units, a treadmill test and real research."}
};
/* METs: 2024 Adult Compendium, the same values as Move-o-Meter. The maximums are invented for the game. 1 MET = 3.5 mL/kg/min. */
var MAX = {d: 14, n: 8, t: 9.4};
var RUN_MET = 7;
var ROOMS = [
  {id: "chase", e: "The first chase", s: "The first chase", topic: "Catch that chip!", learn: {e: "When you use nearly all of your puff, it is hard to talk. Dougie and Neepy ran at the same speed, but it was much harder for Neepy.", s: "The same speed needs the same oxygen per kilo. It took about 50% of Dougie's maximum and about 88% of Neepy's."}},
  {id: "treadmill", e: "Treadmill test", s: "Treadmill test", topic: "Who can still chat?", learn: {e: "Everyone has a puff limit. Dougie's puff limit is higher, so the same speed feels easier for Dougie.", s: "In a treadmill test the work goes up step by step. The highest oxygen use a person reaches is the VO2 max."}},
  {id: "moves", e: "Same move", s: "Same move", topic: "Different puff", learn: {e: "The same dance can be easy for one friend and hard for another. Both of them are doing it right!", s: "The cost of an activity divided by your maximum gives the percentage you use. The cost is the same per kilo. The maximum is not."}},
  {id: "oxygen", e: "Oxygen team", s: "Oxygen team", topic: "Lungs, heart, muscles", learn: {e: "Lungs load the oxygen, the heart pumps the blood and the muscles use the oxygen. When you go flat out, it is often the heart that sets the limit.", s: "Oxygen use = blood pumped × oxygen taken from it. Training can raise the stroke volume, so each beat moves more oxygen."}},
  {id: "train", e: "Train Neepy", s: "Two ways to train", topic: "Eight weeks", topicS: "Short or long?", learn: {e: "Moving, playing and resting made Neepy's puff limit go up. A week off made it slip a little, and then it climbed again.", s: "Short, hard sessions and longer, steady ones can both raise the maximum. The gain is different for each person."}},
  {id: "again", e: "The second chase", s: "The second chase", topic: "Same beach, same chip", learn: {e: "The run was the same, but Neepy had changed. A higher puff limit means that the same run feels easier.", s: "The race still needs 24.5 mL/kg/min. With a higher maximum, that is about 74% and not 88%."}},
  {id: "quiz", e: "Puff quiz", s: "Final quiz", topic: "What did you find out?", learn: {e: "Your puff limit has a science name: VO2 max. It means the most oxygen that your body can use when you work as hard as you can.", s: "People with a higher VO2 max tend to have healthier hearts and to live longer. This is a link, not a promise."}}
];
var W = {
  oxygen: {w: "Oxygen", who: "dStand", pic: "oxygen", t: "Oxygen is a gas in the air. You can't see it, but your body needs it all the time."},
  lungs: {w: "Lungs", who: "dStand", pic: "lungs", t: "Your lungs are soft and spongy. They move oxygen from the air into your blood."},
  heart: {w: "Heart", who: "dStand", pic: "heart", t: "Your heart is a strong muscle. It pumps blood all around your body."},
  muscles: {w: "Muscles", who: "dStand", pic: "muscle", t: "Your muscles pull on your bones to make you move. They use oxygen to make energy."},
  puff: {w: "Out of puff", who: "dStand", pic: "puff", t: "Out of puff means that you breathe fast and hard. It is normal when you work hard, and it settles when you rest."},
  vo2: {w: "VO2 max", who: "dStand", pic: "meter", t: "VO2 max is the most oxygen that your body can take in and use, each minute, when you work as hard as you can."},
  unit: {w: "mL/kg/min", who: "dStand", pic: "unit", t: "The unit is millilitres of oxygen, per kilo of body weight, per minute. It lets us compare people of different sizes."},
  met: {w: "MET", who: "dStand", pic: "met", t: "One MET is about the energy that you use when you sit still. Seven METs means seven times as much."},
  co: {w: "Cardiac output", who: "dStand", pic: "heart", t: "Cardiac output is how much blood the heart pumps in one minute."},
  sv: {w: "Stroke volume", who: "dStand", pic: "drop", t: "Stroke volume is how much blood the heart pumps in one beat. Training can increase it."},
  hb: {w: "Haemoglobin", who: "dStand", pic: "cell", t: "Haemoglobin is the protein in red blood cells that carries oxygen."},
  intervals: {w: "Intervals", who: "dStand", pic: "bursts", t: "Intervals are bursts of hard work, with easier breaks in between."}
};
var WORDS = {
  e: {chase: [W.puff], treadmill: [], moves: [], oxygen: [W.oxygen, W.lungs, W.heart, W.muscles], train: [], again: [], quiz: []},
  s: {chase: [W.vo2], treadmill: [W.unit, W.met], moves: [], oxygen: [W.co, W.sv, W.hb], train: [W.intervals], again: [], quiz: []}
};
/* key: [who, words] */
var LINES = {
  e_c1: ["dStand", "The wind has stolen a chip! Can you help Neepy to chase it along the beach?"],
  e_c1n: ["nPuff", "Can't... talk... No... puff!"],
  e_c1b: ["dChip", "I always win the first race. That's how this story starts! Now let's find out why I can still chat."],
  e_talk: ["dStand", "Here's a clever trick. If you can sing, it's easy. If you can talk but not sing, it's medium. If you can only say a few words, it's hard."],
  e_t1: ["dStand", "Same treadmill, same speed. Before each step, make a guess. Who can still chat?"],
  e_t2: ["dStand", "Look at the red line on each meter. That's our puff limit. Mine is higher, so the same speed feels easier for me."],
  e_tn: ["nPuff", "That's my puff limit!"],
  e_m1: ["dStand", "Pick an activity. We both do the same thing, but our puff is different. Watch the meters!"],
  e_skip: ["dStand", "Skipping is very hard work. It takes Neepy past the puff limit, so it can only last for a moment."],
  e_o1: ["dStand", "Time to move some oxygen! Tap the lungs, then the heart, then the muscles."],
  e_o2: ["dStand", "What a team! Lungs, blood and muscles all help. And when you go flat out, it's often the heart that sets the limit."],
  e_w1: ["dStand", "Now you're the coach. You have eight weeks. Mix games, dancing, stairs, fast walking and rest."],
  e_tag: ["dStand", "Tag is full of bursts. You run, stop, jump and run again. That gets your heart pumping!"],
  e_rest: ["dStand", "Rest days are part of the plan. The body needs them to recover and get stronger."],
  e_off: ["dStand", "A week off? No problem. Puff slips back slowly, and it climbs again when you start moving."],
  e_w2: ["dStand", "Look at that! Neepy's puff limit has moved up, a little bit every week."],
  e_c2: ["dStand", "Same beach, same chip, same speed. Let's see what is different this time."],
  e_c2n: ["nChip", "I got the chip! Want to share it?"],
  e_c2b: ["dStand", "I can still go faster, but that's not the point. Look how far Neepy has come!"],
  e_name: ["dStand", "Scientists have a name for your puff limit. They call it VO2 max. Now you know what it means!"],
  s_c1: ["dStand", "The same chase, but now with numbers. Watch how much of the maximum each of us is using."],
  s_c1b: ["dChip", "I finish first here, whatever you do. The question is why the same speed costs Neepy so much more."],
  s_nums: ["dStand", "Our numbers are invented for this game. My maximum is forty-nine, and Neepy starts at twenty-eight."],
  s_t1: ["dStand", "In a treadmill test, the work gets harder step by step. Predict who reaches the maximum first."],
  s_t2: ["dStand", "Near the end, oxygen use can stop rising, even when the work gets harder. That top value is the VO2 max."],
  s_m1: ["dStand", "Each activity needs the same oxygen per kilo from both of us. What changes is how much of our maximum it takes."],
  s_skip: ["dStand", "Skipping is above Neepy's maximum. The extra energy comes from a system that works without oxygen, so it can't last long."],
  s_o1: ["dStand", "Oxygen use depends on two things: how much blood the heart pumps, and how much oxygen the muscles take from it."],
  s_o2: ["dStand", "In healthy people at full effort, the heart is often the main limit. But lungs, blood and muscles matter too."],
  s_size: ["dStand", "Same engine, different size. Share the same oxygen between more kilos, and the number per kilo goes down. The engine has not changed. Only the maths has."],
  s_w1: ["dStand", "Now compare two kinds of training: short and hard, or longer and steady. Predict which one raises the maximum more."],
  s_w2: ["dStand", "Both worked! In one small study of inactive men, both plans gave the same gain after twelve weeks. The short sessions were very hard."],
  s_w3: ["dStand", "So which one is best? The one that you enjoy, and can keep doing."],
  s_off: ["dStand", "When training stops, the maximum slowly falls. When training starts again, it can climb back."],
  s_genes: ["dStand", "The same training does not give everyone the same gain. Family genes explain part of the difference."],
  s_age: ["dStand", "VO2 max falls as we get older, and it falls faster later in life. Training can still raise it."],
  s_people: ["dStand", "Three people, three numbers: an elite athlete, a young adult, and a person with a heart condition who trains. Training can help each of them to improve."],
  s_c2: ["dStand", "The same race, after eight weeks. The speed has not changed. Predict what happens to Neepy's percentage."],
  s_c2b: ["dStand", "The race costs the same oxygen as before. But Neepy's maximum is higher, so it takes a smaller part of it."],
  link: ["dStand", "People with a higher VO2 max tend to have healthier hearts and to live longer. This is a link, not a promise. If you have a health condition, or get out of breath more easily than usual, talk to your doctor."],
  p_yes: ["nCheer", "Your prediction matched the result!"],
  p_no: ["nTalk", "The result was different from your prediction. That is how scientists learn!"]
};
/* short lines that Neepy says in the pictures */
var SAY = {chip: "My chip! Come back here!", rest: "Phew! I need to walk for a bit. That's okay.", puddle: "Jump over the puddle!", bench: "Watch out for the bench!", far: "I went as far as I could!", sing: "I can sing! This is easy.", talk: "I can talk, but I can't sing.", hard: "Too... hard... to... chat!", both: "Look, I'm running and I'm talking!",
  ready: "Ready when you are! Turn it up!", who: "Who can still chat? Tap your guess.", breathe: "Breathe in! The lungs load the oxygen.", pump: "Go on, heart! Pump!", move: "The muscles have it. Now I can move!", tired: "I'm a bit tired today. Can we have a rest?", fresh: "I feel ready to go again!", up: "My puff limit went up!"};
var MOVES = [
  {id: "walk", name: "Fast walk", met: 4.8, say: "A fast walk. Lovely fresh air!"},
  {id: "dance", name: "Ceilidh dancing", met: 5, say: "Ceilidh dancing! My favourite!"},
  {id: "ball", name: "Football", met: 7, say: "Football! Pass it to me!"},
  {id: "skip", name: "Skipping", met: 11, say: "Skipping! Hop, hop, hop!"}
];
/* the talk test in this game: under 50% of the puff limit = easy, 50 to 80% = medium, more = hard */
var STEPS = [{name: "a gentle walk", met: 3}, {name: "a fast walk", met: 4.8}, {name: "a jog", met: 7}];
var CARDS = [
  {id: "tag", name: "Tag", say: "Tag! You're it!"},
  {id: "ball", name: "Ball games", say: "Ball games! Kick, run, rest, run again!"},
  {id: "dance", name: "Dancing", say: "Ceilidh dancing! My favourite!"},
  {id: "stairs", name: "Stairs", say: "Up the stairs we go!"},
  {id: "walk", name: "Fast walk", say: "A fast walk. Lovely fresh air!"},
  {id: "rest", name: "Rest days", say: "Ahh, a rest day. My legs say thank you."}
];
var QUESTIONS = {
  e_chase: {q: "Dougie and Neepy ran at the same speed. What was different?", o: [["Neepy used much more puff", ""], ["Neepy did not try hard enough", "Neepy tried very hard! Look at the meters again."], ["Dougie found an easier path", "It was the same beach and the same speed."]], ok: "Yes! The run was the same, but it took nearly all of Neepy's puff."},
  e_wait: {q: "When Neepy went flat out, where did the oxygen have to wait?", o: [["At the heart, before the pump", ""], ["At the muscles", "The muscles were asking for more! Think about where you had to tap again and again."], ["Nowhere", "Look at the bubbles. One place needed many more taps."]], ok: "Yes! In this game the oxygen waited at the heart. In real life, the heart is often the limit too, but lungs, blood and muscles also matter."},
  e_plan: {q: "What helped Neepy's puff limit to go up?", o: [["Moving often, with some rest", ""], ["Never resting", "With no rest, Neepy got tired and the puff limit went up less."], ["One very hard day, then nothing", "The puff limit moved a little bit every week, not all in one day."]], ok: "Yes! Keep moving, mix it up and rest too."},
  e_same: {q: "The run was the same. Why did it feel easier?", o: [["Neepy's puff limit is higher now", ""], ["Neepy ran more slowly", "The speed was the same. Look at the red MAX line."], ["The beach got shorter", "It was the same beach!"]], ok: "Yes! The same run now takes a smaller part of Neepy's puff."},
  s_pct: {q: "The run needs 24.5 mL/kg/min. Neepy's maximum is 28. How much of the maximum is that?", o: [["About 88%", ""], ["About 50%", "That is Dougie: 24.5 ÷ 49. Try 24.5 ÷ 28."], ["About 114%", "That is 28 ÷ 24.5. Turn it around."]], ok: "24.5 ÷ 28 = 0.875, so about 88%. For Dougie, 24.5 ÷ 49 is only 50%."},
  s_plateau: {q: "On the graph, how can you see that Neepy has reached the maximum?", o: [["The line goes flat while the speed still goes up", ""], ["The line starts to rise", "It rises all the way at first. Look at the end of the line."], ["The line goes back to zero", "Oxygen use does not drop to zero. Look at the end of the line."]], ok: "Yes. The speed goes up, but oxygen use does not. In real tests, not everybody shows a clear flat part."},
  s_sv: {q: "In this model, which part went up with training?", o: [["How much blood the heart pumps in one beat", ""], ["The highest heart rate", "The highest heart rate stayed at 200. Which slider did you unlock?"], ["The amount of oxygen in the air", "The air stays the same: about 21% oxygen."]], ok: "Yes: the stroke volume. More blood in each beat means more oxygen for the muscles."},
  s_kg: {q: "The weight changed from 70 kg to 90 kg. What happened to the oxygen used in one minute?", o: [["It stayed the same", ""], ["It went down", "Only the number per kilo went down. Look at the first number."], ["It went up", "Look at the first number: it did not move."]], ok: "Yes. The engine is the same. The number per kilo is only maths, so it does not tell you how healthy somebody is."},
  s_study: {q: "The study had 9 men in one group and 10 in the other. What should a scientist say?", o: [["Interesting! Let's look at more and bigger studies too", ""], ["This proves it for everybody", "It was a small study of inactive men. Other people may respond in another way."], ["Small studies are useless", "Small studies can give good clues, and other studies can test them."]], ok: "Yes. When many studies are put together, both kinds of training raise VO2 max in adults."},
  s_same: {q: "What is Neepy's new percentage in the same race? The new maximum is 32.9.", o: [["About 74%", ""], ["Still 88%", "That was with a maximum of 28. Try 24.5 ÷ 32.9."], ["About 134%", "That is 32.9 ÷ 24.5. Turn it around."]], ok: "24.5 ÷ 32.9 = 0.745, so about 74%. The same race takes a smaller part of the maximum."}
};
var QUIZ = {
  e: [
    {q: "What does it mean if you can talk, but you can't sing?", o: [["You are working at a medium level", ""], ["You are resting", "When you rest, you can sing a whole song!"], ["You are going flat out", "When you go flat out, you can only say a few words."]], ok: "Yes! Talking but not singing is about medium. The talk trick is a rough guide, and it is a bit different for each person."},
    {q: "Dougie and I run at the same speed. Why does it feel harder for me?", o: [["My puff limit is lower, so the run takes more of my puff", ""], ["I did not try", "No! Neepy tried very hard. Everyone has a different puff limit."], ["The run is longer for me", "It is the same run."]], ok: "Yes! The same run takes a bigger part of Neepy's puff."},
    {q: "Which one pumps the oxygen around your body?", o: [["The heart", ""], ["The lungs", "The lungs load the oxygen. Who pumps it?"], ["The muscles", "The muscles use the oxygen. Who pumps it?"]], ok: "Yes! The heart pumps the blood, and the blood carries the oxygen."},
    {q: "What helps your puff to grow?", o: [["Moving often, in ways that you enjoy", ""], ["Holding your breath", "Holding your breath does not train your puff, and it can be dangerous."], ["Only sport in a team", "Sport is great, and so are dancing, stairs, walking and tag."]], ok: "Yes! Games, dancing, stairs, walking: anything that makes you puff can help."},
    {q: "I had a week off. What should I do now?", o: [["Just start again", ""], ["Give up", "No need! Puff slips back slowly, and it climbs again."], ["Do two weeks of hard work in one day", "That is too much at once. Start gently."]], ok: "Yes! Start gently and your puff climbs again."}
  ],
  s: [
    {q: "What does VO2 max measure?", o: [["The most oxygen the body can use per minute at full effort", ""], ["How much air the lungs can hold", "That is lung volume. VO2 max is about using oxygen."], ["The highest heart rate", "The heart rate is one part of it. VO2 max is about oxygen."]], ok: "Yes. It is often given per kilo of body weight: mL/kg/min."},
    {q: "The activity is the same. Why is my percentage higher than Dougie's?", o: [["The cost is the same, but my maximum is lower", ""], ["The activity costs me more oxygen per kilo", "In this game, the cost per kilo is the same for both."], ["Dougie does not use oxygen", "Dougie uses it too: the same amount per kilo."]], ok: "Yes. Percentage = cost ÷ maximum."},
    {q: "At full effort, what is often the main limit in healthy people?", o: [["How much oxygen the heart can deliver", ""], ["The amount of oxygen in the air", "At sea level there is plenty of oxygen in the air."], ["The size of the lungs", "In most healthy people the lungs can load more than enough."]], ok: "Yes. Lungs, blood and muscles matter too, and the limit can be different in illness, at high altitude or in some elite athletes."},
    {q: "What did the small study find about short, hard training and longer, steady training?", o: [["Both raised VO2 max by about the same amount", ""], ["Only the short, hard training worked", "Both plans worked."], ["Only the long, steady training worked", "Both plans worked."]], ok: "Yes: about 19% in both groups after 12 weeks. The short sessions took less time, but the bursts were all-out."},
    {q: "People with a higher VO2 max tend to live longer. What does that tell us?", o: [["There is a link, but it is not a promise", ""], ["A high VO2 max means that you will live to 100", "No number can promise that."], ["VO2 max is the only thing that matters", "Smoking, food, sleep, genes, money and luck matter too."]], ok: "Yes. These studies follow people over time. They show a link, and they cannot prove the cause on their own."}
  ]
};
/* Gillen 2016: VO2 peak, change after 12 weeks. Bouchard 1999, Fleg 2005, Losnegard 2014, Peterman 2020, Collins 2025: see SOURCES */
var PEOPLE = [
  {pic: "ski", h: "Elite skiers", v: "72", u: "mL/kg/min", p: "The average of 22 elite male cross-country skiers and biathletes."},
  {pic: "adult", h: "Young adults", v: "49.5 and 40.6", u: "mL/kg/min", p: "The middle value for men and for women aged 20 to 29. Half were above it and half were below it."},
  {pic: "heartp", h: "A person with a heart condition who trains", v: "+3.4", u: "mL/kg/min", p: "The average extra gain in people with coronary heart disease who trained, compared with people who did not. They trained in cardiac rehabilitation programmes."}
];
var HUB = {
  e: ["Ready when you are! Turn it up!", "Nice work! Choose the next stop.", "Every stop is done! Your badge is ready."],
  s: ["Ready when you are! Turn it up!", "Good work. Which stop is next?", "Every stop is complete. Your badge is waiting."]
};
var BADGE = {
  e: "You chased a chip, tested two friends and coached Neepy for eight weeks. Now go and find your own way to puff!",
  s: "You read the meters, tested the model and questioned the research. That is how scientists work."
};
var WHY = [
  {room: "chase", h: "Puffing is normal", p: "Breathing fast when you work hard is a sign that your body is bringing in more oxygen. It settles when you rest."},
  {room: "moves", h: "Compare with yourself", p: "Everyone starts at a different place. Genes, age, health and practice all matter. The best comparison is you, a few weeks ago."},
  {room: "train", h: "Most people can improve", p: "You do not need a gym. Fast walking, stairs, dancing and active games all count, and so do short bursts."},
  {room: "oxygen", h: "It helps every day", p: "With a higher maximum, the same stairs or the same run for the bus take a smaller part of it."},
  {room: "quiz", h: "Good to know", p: "People with a higher VO2 max tend to have healthier hearts and to live longer. This is a link, not a promise. If you have a health condition, or get out of breath more easily than usual, talk to your doctor."}
];
var TALK = [
  {q: "What makes you puff? Is it something that you enjoy?", ideas: ["Playing tag, football, dancing, swimming, cycling", "Stairs, hills, carrying shopping, running for a bus", "Laughing with friends can do it too!"], more: "Can you sing, talk or only say a few words while you do it?"},
  {q: "Two friends run together. One can chat and the other can't. What could be the reasons?", ideas: ["One has had more practice", "Family genes and age make a difference", "One is tired, has a cold, or has asthma or another health condition", "It does not mean that one is lazy"], more: "How could they run together so that both enjoy it?"},
  {q: "Why do you think rest is part of training?", ideas: ["The body recovers and gets stronger between sessions", "Too much, too soon can lead to injuries", "Sleep helps too"], more: "What do you like to do on a rest day?"},
  {q: "In the race, Dougie always finished first. Did that matter?", ideas: ["The story was about Neepy's change, not about winning", "You can compare yourself with yourself", "Dougie flies every day, so Dougie has had a lot of practice"], more: "What would you like to get a little better at in eight weeks?"},
  {q: "For older players: a headline says \"A high VO2 max makes you live longer\". What would you ask?", ideas: ["Is it a link or a cause?", "Who was studied, and how many people?", "What else was different between the groups?", "Who paid for the study?"], more: "How would you write a fairer headline?"}
];
var TALK_TIPS = ["There is no wrong answer. Let everyone share before you show the ideas.", "Please do not compare bodies, weights or times between children. Compare each person with themselves.", "Some children have asthma or another condition. Let everyone choose their own pace, and let them stop when they need to."];
var FACTS_NOTE = "Dougie's and Neepy's maximums are invented for the game: 14 and 8 METs, and 9.4 after training. The cost of each activity is real, from the 2024 Adult Compendium of Physical Activities, and children use energy differently. The chase, the training weeks and the age slider are simple models, not data. The research was read as summaries on PubMed.";
var SOURCES = [
  {use: "How much energy each activity needs", t: "Herrmann SD and others. 2024 Adult Compendium of Physical Activities. J Sport Health Sci, 2024.", url: "https://pacompendium.com", site: "pacompendium.com"},
  {use: "What limits VO2 max", t: "Bassett DR, Howley ET. Limiting factors for maximum oxygen uptake and determinants of endurance performance. Med Sci Sports Exerc, 2000.", doi: "10.1097/00005768-200001000-00012"},
  {use: "Steady or interval training", t: "Milanović Z and others. Review of 28 trials in adults aged 18 to 45. Sports Med, 2015.", doi: "10.1007/s40279-015-0365-0"},
  {use: "The small study of short, hard sessions", t: "Gillen JB and others. Twelve weeks of sprint interval training. PLoS One, 2016.", doi: "10.1371/journal.pone.0154075"},
  {use: "Children play in bursts", t: "Bailey RC and others. The level and tempo of children's physical activities. Med Sci Sports Exerc, 1995.", doi: "10.1249/00005768-199507000-00012"},
  {use: "Different gains and family genes", t: "Bouchard C and others. The HERITAGE Family Study. J Appl Physiol, 1999.", doi: "10.1152/jappl.1999.87.3.1003"},
  {use: "Stopping training", t: "Zheng J and others. Effects of detraining on VO2 max in athletes. Biomed Res Int, 2022.", doi: "10.1155/2022/2130993"},
  {use: "Age", t: "Fleg JL and others. Accelerated longitudinal decline of aerobic capacity in healthy older adults. Circulation, 2005.", doi: "10.1161/CIRCULATIONAHA.105.545459"},
  {use: "Elite skiers", t: "Losnegard T, Hallén J. Elite cross-country skiers do not reach their running VO2max during roller ski skating. J Sports Med Phys Fitness, 2014.", url: "https://pubmed.ncbi.nlm.nih.gov/25034543/", site: "pubmed.ncbi.nlm.nih.gov/25034543"},
  {use: "Young adults", t: "Peterman JE and others. Reference standards for cardiorespiratory fitness. Mayo Clin Proc, 2020.", doi: "10.1016/j.mayocp.2019.06.013"},
  {use: "Training with coronary heart disease", t: "Collins BEG and others. Aerobic exercise in cardiac rehabilitation, 33 studies. J Cardiopulm Rehabil Prev, 2025.", doi: "10.1097/HCR.0000000000000963"},
  {use: "Stairs and other short bouts", t: "Rodríguez MÁ and others. Exercise snacks, a review of 11 trials. Br J Sports Med, 2026.", doi: "10.1136/bjsports-2025-110027"},
  {use: "Fitness and living longer", t: "Lang JJ and others. Cardiorespiratory fitness, an overview of meta-analyses. Br J Sports Med, 2024.", doi: "10.1136/bjsports-2023-107849"},
  {use: "The talk test", t: "Reed JL, Pipe AL. The talk test. Curr Opin Cardiol, 2014.", doi: "10.1097/HCO.0000000000000097"}
];
