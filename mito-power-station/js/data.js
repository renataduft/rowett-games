/* Mito Power Station: every word and number. Change the content here. In each question the first answer is the right one; the game shuffles them. */
var LEVELS = {
  e: {name: "Mito Explorer", age: "Ages 4 to 7", blurb: "Colours, dancing and sparks. Neepy reads everything out loud."},
  m: {name: "Mito Coach", age: "Ages 8 to 12", blurb: "Run a power station, plan the training and travel in time."},
  s: {name: "Mito Scientist", age: "Ages 13 to adult", blurb: "Test a model, read real studies and judge the evidence. Good for university students too."}
};

/* the five rooms of the power station. A room with no text for a level is hidden on that level. */
var ROOMS = [
  {id: "engine", topic: "Making energy", e: "Feed the Mitos", m: "The engine room", s: "Run a mitochondrion",
    learn: {e: "Mitos turn food and air into energy.",
      m: "Mitochondria use fuel from food and oxygen from the air. They make ATP, the energy your cells can spend. Carbon dioxide and water are left over.",
      s: "Electron transport pumps protons, and the proton gradient drives ATP synthase. At rest, low ADP keeps respiration slow. This is called respiratory control."}},
  {id: "train", topic: "Exercise makes more", e: "Move and grow", m: "The training plan", s: "The training lab",
    learn: {e: "When you move a lot, your body makes more Mitos.",
      m: "Steady, faster and sprint exercise all help muscles make more mitochondria. Moving often, week after week, matters most.",
      s: "Endurance, interval and sprint training raise mitochondrial content by similar amounts. Sprints need less time. Content and function are not the same thing."}},
  {id: "body", topic: "Good for all of you", e: "Light up the body", m: "Switch on the benefits", s: "The blood pressure files",
    learn: {e: "Your heart, lungs, brain and muscles all need energy.",
      m: "Exercise helps your heart, blood vessels, lungs, muscles, bones and brain.",
      s: "Endurance training lowers blood pressure most in people whose pressure is high. Always read the confidence interval, not only the average."}},
  {id: "time", topic: "Growing older", m: "The time machine", s: "The ageing evidence",
    learn: {m: "Older muscles usually have fewer mitochondria that work less well. Exercise helps at every age, but it does not stop ageing.",
      s: "Mitochondrial capacity falls with age, even in people who stay active. Trained older adults have much higher capacity. Comparing groups at one time cannot prove the cause."}},
  {id: "heat", topic: "Brown fat", e: "Warm up Neepy", m: "Spark or heat?", s: "The brown fat debate",
    learn: {e: "Some Mitos make heat to keep you warm.",
      m: "Brown fat is packed with mitochondria that make heat. Scientists are still testing if exercise makes brown fat more active in people.",
      s: "UCP1 lets protons back in without making ATP, so the energy becomes heat. Two human trials of training and brown fat gave different answers."}}
];

/* ---------- Mito Explorer (4 to 7) ---------- */
var COLOURS = [ /* the shape helps children who do not see all colours */
  {id: "blue", col: "#3f8fe0", dark: "#1f5a9c", light: "#bfe0ff", shape: "circle"},
  {id: "yellow", col: "#ffcf33", dark: "#b98500", light: "#fff3bf", shape: "star"},
  {id: "green", col: "#57b65f", dark: "#2c7336", light: "#cdf0cf", shape: "triangle"},
  {id: "pink", col: "#ff7fb2", dark: "#b93a72", light: "#ffd9e8", shape: "heart"},
  {id: "purple", col: "#a06bd6", dark: "#623598", light: "#e3d0f7", shape: "diamond"},
  {id: "orange", col: "#f39a2b", dark: "#b8620f", light: "#ffd58a", shape: "square"}
];
var MOVES = [
  {id: "jump", name: "Jump", say: "Jump like a frog!", img: "neepy_dance", anim: "a-hop"},
  {id: "march", name: "March", say: "March like a robot!", img: "dougie_walk", anim: "a-march"},
  {id: "flap", name: "Flap", say: "Flap like a seagull!", img: "dougie_celebrate", anim: "a-flap"},
  {id: "reach", name: "Reach", say: "Reach for the sky!", img: "neepy_excited", anim: "a-reach"},
  {id: "dance", name: "Dance", say: "Dance with Neepy!", img: "neepy_dance", anim: "a-dance"},
  {id: "swim", name: "Swim", say: "Swim with your arms!", img: "neepy_wave", anim: "a-swim"}
];
var PARTS = [
  {id: "heart", ask: "Send energy to the heart!", yes: "Boom boom! Your heart pumps blood."},
  {id: "legs", ask: "Send energy to the legs!", yes: "Zoom! Your legs can run."},
  {id: "brain", ask: "Send energy to the brain!", yes: "Ping! Your brain can think."},
  {id: "lungs", ask: "Send energy to the lungs!", yes: "Whoosh! Your lungs take in air."},
  {id: "arms", ask: "Send energy to the arms!", yes: "Hello! Your arms can wave."}
];
var PART_TIP = "Look for the ring that is flashing.";

/* ---------- Mito Coach (8 to 12) ---------- */
var SPEEDS = [
  {name: "Sitting", need: 2, anim: "tv", met: 1.3, say: "You are sitting down. Your muscles only need a little energy. Tap one fuel and one oxygen."},
  {name: "Walking", need: 3, anim: "walk", met: 4, say: "Now you are walking. The Mito needs to work faster!"},
  {name: "Running", need: 4, anim: "football", met: 9, say: "Now you are running! Quick, more fuel and more oxygen!"}
];
var LANES = [{id: "light", name: "Light", test: "You could sing"}, {id: "mod", name: "Moderate", test: "You can talk, but not sing"}, {id: "vig", name: "Vigorous", test: "Only a few words at a time"}];
var SORT = [
  {anim: "tv", met: 1.3, t: "Watching TV", lane: "light", why: "Sitting uses very little energy. You could sing the whole time."},
  {anim: "walk", met: 4, t: "Walking fast to school", lane: "mod", why: "Your heart beats faster, but you can still chat."},
  {anim: "football", met: 9, t: "Playing a football match", lane: "vig", why: "Lots of running! You can only say a few words."},
  {anim: "dishes", met: 1.8, t: "Washing the dishes", lane: "light", why: "You are standing and moving a bit. Singing is easy."},
  {anim: "bike", met: 5, t: "A gentle bike ride", lane: "mod", why: "You feel warmer and breathe faster, but you can chat."},
  {anim: "skip", met: 11, t: "Fast skipping with a rope", lane: "vig", why: "Your heart pounds. Try to sing while you skip!"}
];
/* The number of Mitos in this plan is a picture. The size of the change comes from Molmen 2025: about a quarter more on average, and more with more sessions. */
var PLANS = {
  steady: {name: "Steady", sub: "40 minutes, you can talk", min: 40},
  faster: {name: "Fast and easy", sub: "25 minutes, hard parts with rests", min: 25},
  sprint: {name: "Short sprints", sub: "15 minutes, all-out bursts with long rests", min: 15}
};
var DAYS = [0, 2, 4, 6], START = 20, GAIN = {0: 0, 2: 4, 4: 5, 6: 6};
var BENEFITS = [
  {part: "heart", q: "It gets stronger and pumps more blood with each beat.", ok: "Yes, the heart! It is a muscle, so exercise makes it stronger."},
  {part: "vessels", q: "They stay stretchy. This helps to keep blood pressure healthy.", ok: "Yes, the blood vessels! They carry blood to every part of you."},
  {part: "lungs", q: "They bring in oxygen for the Mitos.", ok: "Yes, the lungs! When you move, you breathe deeper and faster."},
  {part: "bones", q: "Jumping and running help them grow strong.", ok: "Yes, the bones! They get stronger when they carry weight."},
  {part: "brain", q: "Exercise can lift your mood and help you learn and sleep.", ok: "Yes, the brain! Even a short walk can help you feel better."},
  {part: "muscles", q: "They make more Mitos, so they do not get tired so soon.", ok: "Yes, the muscles! This is where exercise grows the most Mitos."}
];
var JOBS = [
  {t: "Climbing the stairs", a: "spark", why: "Muscles need ATP to pull and push."},
  {t: "Keeping a new baby warm", a: "heat", why: "Babies have a lot of brown fat. It works like a tiny heater."},
  {t: "Kicking a ball", a: "spark", why: "That is a job for the Mitos in your leg muscles."},
  {t: "Waking up a hibernating hedgehog", a: "heat", why: "Brown fat warms the hedgehog up after its winter sleep."},
  {t: "Carrying your school bag", a: "spark", why: "Your muscles work hard, so they need lots of ATP."},
  {t: "Staying warm in a cold room", a: "heat", why: "Cold switches brown fat on. Muscles can help too, when you shiver."}
];

/* ---------- questions for Coach and Scientist ---------- */
var QUESTIONS = {
  breathe: {q: "Why do you breathe faster when you run?", o: [["To bring more oxygen to your Mitos"], ["To cool down your lungs", "Sweat cools you down. Think about what the Mito needed."], ["To make more food", "Food comes from eating. Think about what comes from the air."]], ok: "Right! More work needs more oxygen, so you breathe faster and your heart beats faster."},
  waste: {q: "What does the Mito throw out?", o: [["Carbon dioxide and water"], ["Oxygen and sugar", "Those go in. What comes out?"], ["Nothing at all", "Look at the grey and blue bubbles that float away."]], ok: "Yes! You breathe out the carbon dioxide. Your body can use the water."},
  best: {q: "What helped the Mitos grow the most?", o: [["Moving often, week after week"], ["Only doing sprints", "All three types helped. Look at the days."], ["One big day, then resting for a month", "The Mitos went down again when training stopped."]], ok: "Yes! Any type can work. Choose something you enjoy, so you keep doing it."},
  week: {q: "How active should children and teenagers be?", o: [["About 60 minutes a day, on average"], ["10 minutes a week", "Your Mitos would like more than that!"], ["Only on sports days", "Every day counts, and play counts too."]], ok: "Yes! That is the advice from the UK's chief doctors. Walking to school and playing both count."},
  old: {q: "Can a 70-year-old grow more Mitos?", o: [["Yes, exercise works at any age"], ["No, only children can", "Scientists tested older adults, and their Mitos grew too."], ["Only if they run a marathon", "It does not have to be that hard."]], ok: "Yes! In studies, older adults who trained made more mitochondria, just as younger adults did."},
  stop: {q: "Does exercise stop us from getting older?", o: [["No, but it helps us stay strong"], ["Yes, you stay young for ever", "That would be magic! Look at the slider again."], ["No, so there is no point", "Look at the two pictures of age 80 again."]], ok: "Right! Everybody gets older. Exercise helps older people climb stairs, carry shopping and enjoy life."},
  brown: {q: "Why is brown fat brown?", o: [["It is full of Mitos, and they contain iron"], ["It comes from eating chocolate", "Tasty idea, but no!"], ["It got burnt by the heat", "It is only gently warm. Think about what is inside."]], ok: "Yes! Mitochondria contain iron, and iron gives the brown colour."},
  differ: {q: "Two studies got different answers. What should scientists do?", o: [["Do more studies and compare them carefully"], ["Pick the answer they like best", "That would not be fair. Science follows the evidence."], ["Give up", "Never! A puzzle is where the fun starts."]], ok: "Yes! Different answers are normal in science. They tell us what to test next."},

  s_control: {q: "At rest, extra fuel made almost no difference. What was the limit?", o: [["Low ADP, because the cell was using little ATP"], ["Too little oxygen", "Oxygen was high in this test. Look at the third slider."], ["Too few electrons", "You gave it more fuel, so there were plenty of electrons."]], ok: "Yes. With little ADP, ATP synthase slows, the gradient stays high and electron flow is held back. This is respiratory control."},
  s_o2: {q: "Why did ATP production stop without oxygen?", o: [["Oxygen is the final electron acceptor, so the chain backs up"], ["ATP is made of oxygen gas", "ATP does contain oxygen atoms, but they do not come from the oxygen we breathe."], ["ATP synthase burns oxygen", "ATP synthase uses the proton gradient. Which complex uses oxygen?"]], ok: "Yes. With no oxygen at complex IV, electrons stop, pumping stops and the gradient runs down."},
  s_content: {q: "Training raised a content marker, but respiration per mitochondrion stayed the same. What does this mean?", o: [["More mitochondria, each working about as well as before"], ["The training did nothing", "Total capacity can still rise if there are more of them."], ["Each mitochondrion became more powerful", "Per mitochondrion, nothing changed. What did change?"]], ok: "Yes. Content and function can change separately. One review suggests that volume mainly drives content, and intensity matters more for function. This is still debated."},
  s_detrain: {q: "Ten men trained twice a day for 20 days, then cut down to five sessions in two weeks. What happened to most of the gains?", o: [["Most measures were no longer different from the start"], ["They kept rising", "Think about what happens when the signal gets weaker."], ["They stayed for months", "The follow-up was two weeks, and the change was already clear."]], ok: "Yes. Most measures fell back quickly, but citrate synthase activity stayed about 36% above the start. It was a small study of ten healthy men."},
  s_ci: {q: "In people with normal blood pressure, the systolic change was −0.75, with a 95% interval from −2.2 to +0.69. What can you say?", o: [["The interval includes zero, so an effect is not clear here"], ["Exercise raised their blood pressure", "The average is below zero. Look at the whole interval."], ["Exercise is useless for them", "One outcome is not the whole story. Think of fitness, mood and sleep."]], ok: "Yes. There is less room to fall when pressure is already normal. Exercise still has many other benefits."},
  s_iso: {q: "Isometric training showed the biggest fall, −10.9 mmHg. Why be careful?", o: [["Only five groups were studied"], ["Isometric exercise is not real exercise", "Holding a wall squat is real work! Look at the number of groups."], ["The fall was too small to matter", "It was the biggest average fall. Look at how many groups there were."]], ok: "Yes. The authors said the same. Few small studies can give a large but uncertain estimate, so newer and larger reviews are worth checking."},
  s_decade: {q: "One study found that ATP production per gram of muscle was about 8% lower per decade. Roughly how much is left after 40 years?", o: [["About 70%"], ["About 92%", "That is one decade. Now apply it four times."], ["About 8%", "8% is what is lost in each decade, not what is left."]], ok: "Yes. 0.92 × 0.92 × 0.92 × 0.92 is about 0.72. A simple 4 × 8% gives 68% left. Either way, it is about 70%."},
  s_cross: {q: "The trained older adults had higher capacity. Does this prove that training caused it?", o: [["No, the groups may have differed in other ways"], ["Yes, the difference was significant", "A significant result would be unlikely if there were no difference. It does not tell us the cause."], ["No, because the older adults were too old", "Age is not the problem. Think about how the groups were made."]], ok: "Yes. This was a cross-sectional study. Trials that put people on a training programme give stronger evidence, and they also show gains in older adults."},
  s_steps: {q: "Young and older adults both took about 10,000 steps a day. Why did the researchers match their activity?", o: [["To separate the effect of age from the effect of moving less"], ["To make the study cheaper", "Matching makes a study harder, not cheaper. What question does it answer?"], ["Because 10,000 is a magic number", "There is nothing magic about it. Think about fair tests."]], ok: "Yes. Older people often move less, so age and inactivity get mixed up. Capacity was still lower in the older group, so ageing itself seems to matter."},
  s_ucp: {q: "You opened UCP1. Oxygen use went up and ATP went down. Where did the energy go?", o: [["It was released as heat"], ["It disappeared", "Energy is never lost. What does brown fat make?"], ["It was stored as protein", "Look at the heat bar."]], ok: "Yes. Protons flow back through UCP1 and skip ATP synthase. The cell burns fuel and makes heat."},
  s_why: {q: "Which difference could help to explain the two results?", o: [["The people: type 2 diabetes and overweight in one, young adults in the other"], ["Only one study used exercise", "Both studies used supervised training."], ["The studies measured different tissues", "Both looked at brown fat, with a similar kind of scan."]], ok: "Yes. Age, health, starting point and the training itself could all matter. It could also be chance, or the way brown fat is measured."},
  s_next: {q: "Which new study would answer the question best?", o: [["A larger randomised trial that scans both groups, before and after"], ["A survey that asks people if they feel warmer", "Feelings are useful, but they do not measure brown fat."], ["One more scan of one very fit person", "One person cannot tell us about everyone."]], ok: "Yes. Scanning the control group too would show if brown fat changes on its own, for example with the seasons."}
};

/* ---------- numbers from published studies. "src" points to SOURCES ---------- */
var TRAINING = [ /* change in mitochondrial content, % with 95% confidence interval; and gain per hour of exercise compared with endurance */
  {id: "Endurance", sub: "steady, low to moderate", v: 23, ci: 5, hour: 1},
  {id: "Intervals", sub: "high intensity", v: 27, ci: 5, hour: 1.7},
  {id: "Sprints", sub: "all-out, 4 to 90 s", v: 27, ci: 7, hour: 3.9}
];
var SIGNALS = [ /* in the right order */
  {t: "Muscle contracts", why: "Calcium rises and ATP is used up faster."},
  {t: "Sensors switch on", why: "CaMK senses calcium. AMPK senses low energy. p38 MAPK joins in."},
  {t: "PGC-1α becomes active", why: "It is often called a master regulator of new mitochondria."},
  {t: "NRF-1, NRF-2 and TFAM respond", why: "They turn on genes in the nucleus and copy mitochondrial DNA."},
  {t: "New parts join the network", why: "Mitochondria grow, join and divide. Old, damaged parts are recycled."}
];
var PRESSURE = [ /* systolic change after endurance training, mmHg, 95% CI */
  {id: "High blood pressure", n: 26, v: -8.3, lo: -10.7, hi: -6.0},
  {id: "Slightly raised", n: 50, v: -2.1, lo: -3.3, hi: -.83},
  {id: "Normal", n: 29, v: -.75, lo: -2.2, hi: .69}
];
var AGEING = [ /* maximal uncoupled respiration, normally active older adults = 100. Worked out from "17% lower" and "1.4-fold higher" */
  {id: "Young, normally active", sub: "about 24 years", v: 120},
  {id: "Older, normally active", sub: "about 71 years", v: 100},
  {id: "Older, trained", sub: "about 68 years", v: 140}
];
var TRIALS = [
  ["", "Trial A", "Trial B"],
  ["Who", "34 adults with overweight and type 2 diabetes", "97 young adults who did little exercise"],
  ["Training", "16 weeks, aerobic and strength", "24 weeks, aerobic and strength"],
  ["Brown fat scan", "Training group only, before and after", "All groups, before and after"],
  ["Result", "Activity went up", "No change found"]
];

/* ---------- why it matters, talk guide, sources ---------- */
var WHY = [
  {room: "engine", h: "Energy for everything", p: "Every heartbeat, thought and step needs ATP. Mitochondria make most of it, so they matter for the whole body."},
  {room: "train", h: "You can grow more", p: "Muscles adapt to what you ask of them. Regular exercise builds more mitochondria, and walking, wheeling, dancing and sport all count."},
  {room: "body", h: "More than muscles", p: "Active people have a lower risk of heart disease and type 2 diabetes. Activity also helps mood, sleep and learning."},
  {room: "time", h: "Ageing well", p: "Strong muscles help people to stay independent. It is never too late to start, and small steps count."},
  {room: "heat", h: "Science in progress", p: "Brown fat uses fuel to make heat. Researchers want to know if it could help people with diabetes. The answer is not clear yet."}
];
var TALK = [
  {q: "What gives you energy?", ideas: ["Food gives us fuel, and breathing gives us oxygen.", "Mitochondria turn both into energy that cells can use.", "Sleep does not make energy, but it helps the body to repair itself."], more: "What happens to your breathing when you run up the stairs? Try it!"},
  {q: "Which kinds of moving do you enjoy most?", ideas: ["Play, dancing, walking the dog and helping at home all count.", "Moves can be done sitting down or with one arm.", "The best exercise is the one you want to do again."], more: "How could we add ten more minutes of it this week?"},
  {q: "How do you know that your body is working hard?", ideas: ["Your heart beats faster and you feel warm.", "You breathe faster. Use the talk test: can you sing, talk or only say a few words?", "Feeling out of breath is normal. Pain or dizziness means stop and tell an adult."], more: "Which activity today was light, moderate or vigorous?"},
  {q: "What would help an older person to keep moving?", ideas: ["Friends to walk with, safe paths and places to sit.", "Balance and strength exercises, such as standing up from a chair.", "Starting small and building up."], more: "Who could you ask to go for a walk with you?"},
  {q: "Two studies disagree. Who is right?", ideas: ["Perhaps both. They may have studied different people.", "Small studies can be wrong by chance.", "Good scientists look at all the studies together and say what they do not know."], more: "Can you think of a fair test for something at home?"}
];
var TALK_TIPS = ["There is no wrong answer. Let everyone share before you show the ideas.", "Talk about energy, strength, fun and feeling well. Please do not talk about anybody's weight or shape.", "Some children have a health condition or a disability. Let them choose the moves that suit them."];
var FACTS_NOTE = "The Mitos in this game are pictures. Real muscle cells have far more mitochondria. They are often joined in a network, and scientists measure how much there is in total, not how many.";
var SOURCES = [
  {id: "molmen", use: "Types of training, and training more often", t: "Mølmen KS and others. Effects of exercise training on mitochondrial and capillary growth in human skeletal muscle: a systematic review and meta-regression. Sports Medicine, 2025.", doi: "10.1007/s40279-024-02120-2"},
  {id: "granata18", use: "Content and function are different", t: "Granata C and others. Training-induced changes in mitochondrial content and respiratory function in human skeletal muscle. Sports Medicine, 2018.", doi: "10.1007/s40279-018-0936-y"},
  {id: "granata16", use: "What happens after cutting down", t: "Granata C and others. Mitochondrial adaptations to high-volume exercise training are rapidly reversed after a reduction in training volume in human skeletal muscle. FASEB Journal, 2016.", doi: "10.1096/fj.201500100R"},
  {id: "hood", use: "The signals inside the muscle", t: "Hood DA and others. Maintenance of skeletal muscle mitochondria in health, exercise, and aging. Annual Review of Physiology, 2019.", doi: "10.1146/annurev-physiol-020518-114310"},
  {id: "bp", use: "Blood pressure", t: "Cornelissen VA, Smart NA. Exercise training for blood pressure: a systematic review and meta-analysis. Journal of the American Heart Association, 2013.", doi: "10.1161/JAHA.112.004473"},
  {id: "short", use: "8% lower per decade", t: "Short KR and others. Decline in skeletal muscle mitochondrial function with aging in humans. PNAS, 2005.", doi: "10.1073/pnas.0501559102"},
  {id: "grev", use: "Young, older and trained adults", t: "Grevendonk L and others. Impact of aging and exercise on skeletal muscle mitochondrial capacity, energy metabolism, and physical function. Nature Communications, 2021.", doi: "10.1038/s41467-021-24956-2"},
  {id: "bonfante", use: "Brown fat, Trial A (Renata Garbellini Duft is one of the authors)", t: "Bonfante ILP, Monfort-Pires M, Duft RG and others. Combined training increases thermogenic fat activity in patients with overweight and type 2 diabetes. International Journal of Obesity, 2022.", doi: "10.1038/s41366-022-01086-3"},
  {id: "actibate", use: "Brown fat, Trial B", t: "Martinez-Tellez B and others. No evidence of brown adipose tissue activation after 24 weeks of supervised exercise training in young sedentary adults in the ACTIBATE randomized controlled trial. Nature Communications, 2022.", doi: "10.1038/s41467-022-32502-x"},
  {id: "cannon", use: "How brown fat makes heat", t: "Cannon B, Nedergaard J. Brown adipose tissue: function and physiological significance. Physiological Reviews, 2004.", doi: "10.1152/physrev.00015.2003"},
  {id: "cmo", use: "60 minutes a day, and the talk test", t: "UK Chief Medical Officers' Physical Activity Guidelines, 2019.", url: "https://www.gov.uk/government/publications/physical-activity-guidelines-uk-chief-medical-officers-report"}
];
if (typeof module !== "undefined") module.exports = {LEVELS: LEVELS, ROOMS: ROOMS, QUESTIONS: QUESTIONS};
