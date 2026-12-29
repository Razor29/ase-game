// Each employee has a distinct active ability. The opposing team are photocopies.
export const crew={
tal:['First Class','Expense it','Invulnerable with double damage for 6s.','Earns two Michelin stars for ordering delivery. Came to the office once. They’d moved his desk.','שנייה, מגישים את הקוויאר','First Class is full. I bought the plane.',9, 'I have a gold watch. It says it’s tomorrow. I’ll come in then.'],
sean:['Lord of the Eggs','Token leak','Print a fan of explosive eggs for 7s.','Asked for an enterprise AI budget. Hid a 50,000-token Easter egg. Management found it in production.','סיימתי את הטוקנים, הלכתי לים','The Easter egg has its own staging environment.',2,'Someone found the Easter egg. That’s a billable user.'],
gal:['Acting manager','Power trip','Run twice as fast and fire triple shots for 7s.','Promotes himself the second Yariv turns on airplane mode. Wants a summary of the aliens and a team outing on their ship.','ברז סודה, מה ביקשתי?','I approved this message. I am the manager now.',4,'Elad, I asked for a summary. Why are there 147 slides?'],
daniel:['Super Looper','Toast Tetris','Blast six toasties per shot for 6s.','Once fit six toasties into one toaster. Now fits six “final” features into every Super Looper release.','עוד פיצ׳ר קטן וזהו','I added dark mode to the toaster.',3,'One last feature. It toasts the release notes.'],
yaron:['Paddle pro','Return to sender','Reflect every hostile projectile for 9s.','It’s table tennis training. Call it ping-pong and you owe him lunch at Lux. Ask Menash.','זה אימון טניס שולחן!','Sumsum? Do I look like I lost the bet?',7,'The batteries are in your bag. The whole bag is batteries.'],
yehuda:['Meat inspector','Supply chain','Freeze all enemies for a 6s inspection.','Interviews the butcher, the rabbi and the supplier. Keeps a generator in case the interview runs long.','מי השוחט? מי הרב? מי הספק?','“Trust me, bro” is not a certificate.',5,'I need the steak’s references. Both professional and personal.'],
michael:['Keto champion','Thai clinch','Smash nearby enemies and heal 45 HP.','Moved to Thailand. The barbecue legend now works from an inflatable desk between rounds with a tiny, terrifying coach.','מי שם פחמימה על המנגל?','The Wi-Fi is fine. The tide took my mouse.',11,'My trainer is five feet tall. I’m typing this with my nose.'],
elad:['The Rabbi','Flat patch','Flatten the room with three orbital shockwaves.','Debunks the horizon between traffic updates. Will explain everything in a very short 58-minute video.','ראית עד הסוף? יש הפתעה','That’s a very nice 3D animation.',10,'The cloud is just somebody else’s ceiling.'],
yariv:['Beach manager','Out of office','Disappear for 8s. Enemies freeze. Heal up.','Took a vacation. Accidentally opened an ASE branch at a beach bar in the Philippines. Left Jesse a 600-page handover.','קיצר, מי שמבין מבין','Please join my Zoom lunch. Camera on.',8,'Page 418 covers clockwise stirring. Did you read it?']
}
export const names=Object.keys(crew)
export const bosses={
sean: [205,2,'EGG-SPLOIT','I just need 50,000 more tokens. For work.'],
daniel:[270,3,'SUPER LOOPER','My microwave runs Linux. My toaster runs this floor.'],
gal:[320,4,'THE INTERIM CEO','Yariv left the country. I promoted myself. You’re late.'],
yaron:[325,7,'TABLE TENNIS TRAINING','The ball comes back. So does your email.'],
michael:[375,11,'KETO COMBO','The only carbs here are in your face.'],
elad:[325,10,'THE HORIZON','Why does your minimap look so flat?'],
yehuda:[390,5,'STEAKHOLDER REVIEW','Who approved this steak? I need a name.'],
tal:[420,9,'BUSINESS CLASS','I thought this was the lounge. Why are there people?'],
yariv:[450,8,'PENDING APPROVAL','I’m away. Why aren’t you answering?'],
copier:[1000,6,'REPLY ALL','PC LOAD LETTER. MEET YOUR NEW LINE MANAGER.']
}
export const levels=[
{title:'Token bankruptcy',room:'THE SOCIAL LIBRARY',time:'17:42',color:'#43eeeb',mission:'Recover Sean’s eggs',goal:'GOLDEN EGGS',icon:2,cast:['sean','daniel'],story:'Sean spent the AI budget on Easter eggs. The office copier got sentient, printed evil copies of ASE and locked Jesse’s dinner behind four approvals.',brief:'Find three golden eggs. Shred the copies of Sean and Daniel. Get to the green lift.',lines:[
['sean','An Easter egg for my Easter egg. The nesting is enterprise-grade.'],
['daniel','Claude is down. For the love of God, nobody touch production.'],
['sean','50,000 tokens and you found it by walking into it?']],
secret:['daniel','You found the lost sixth toastie. Super Looper can finally ship.'],secretIcon:3,
intro:['yariv','I’m on vacation. Please feed Jesse at 18:00. Instructions attached. All 614 pages.'],
end:'Sean left for the beach. The copier has charged your cost center for 150,000 tokens.',
signs:['SOCIAL LIBRARY|PLEASE MUTE YOUR MOUTH','SUPER LOOPER|FINAL_v6_FINAL_FINAL','CLAUDE QUOTA|0%   •   GO OUTSIDE','SÃO PAULO|12:00 – 13:00  BOOKED','ASE|ADVANCED SOLUTIONS','EASTER EGG LAB|50,000 TOKENS PER EGG']},
{title:'Flat water crisis',room:'THE EXECUTIVE KITCHEN',time:'17:48',color:'#ffca37',mission:'Steal the AAA packs',goal:'BATTERY PACKS',icon:1,cast:['gal','yaron'],story:'Gal requested a soda tap. Facilities sent three packs of AAA batteries and a link to a ten-year-old vacuum. Yaron has already turned the kitchen into a training court.',brief:'Collect the batteries. Power the soda tap. Dodge Gal’s rush and Yaron’s bouncing serves.',lines:[
['gal','Found three batteries. Mark that down as an off-site.'],
['yaron','Gal, check Sean’s bag. There’s a battery department in there.'],
['gal','ברז סודה, מה ביקשתי?   •   I asked for ONE soda tap.']],
extra:4,task:'Start Gal’s soda tap',secret:['gal','A vacuum! Who’s upgrading? Is the air fryer still available?'],secretIcon:12,
intro:['gal','Elad, give me a conspiracy. How does a cyber company still have flat water?'],
end:'Gal got sparkling water. He immediately opened a ticket about the size of the bubbles.',
signs:['LUX|YARON & MENASH ONLY','SUMSUM|PLEASE USE THE OTHER DOOR','LOST & FOUND|AAA • VACUUM • AIR FRYER','TRAINING COURT|NOT A PING-PONG CLASS','LEVINSKY|42 KM TO BOUREKAS','SODA REQUEST|TICKET OPEN 392 DAYS']},
{title:'Steakholders',room:'THE ROOFTOP GRILL',time:'17:54',color:'#ff8840',mission:'Trace the ribeyes',goal:'SIGNED STEAKS',icon:5,cast:['michael','elad','yehuda'],story:'Michael is running a barbecue from a flotation device in Thailand. Yehuda needs three signatures before he’ll release dinner. Elad says the steaks prove the Earth is flat.',brief:'Pick up all three steaks. Survive the grill committee. Watch for charges and spinning planets.',lines:[
['yehuda','The butcher signed. Nice. Now who certified his pen?'],
['elad','One side seared, one side raw. Explain that on a spinning globe.'],
['michael','Found a breadcrumb. Evacuating the grill.']],
secret:['michael','You found the coach. He’s 1.50 m. You’re already on the floor.'],secretIcon:11,
intro:['yehuda','Local certification only? Sit down. Let’s start with the cow’s grandparents.'],
end:'The steak passed. The plate is under investigation. Michael challenged the bread basket to a rematch.',
signs:['KETO ZONE|CARBS WILL BE ESCORTED OUT','PHUKET|WI-FI AT LOW TIDE','MEAT AUDIT|SUPPLIERS TAKE A NUMBER','FLAT EARTH CLUB|LOCATIONS AROUND THE GLOBE','ROUTE 4|ASK ELAD BEFORE LEAVING','STEAKHOLDERS|YOU ARE ON MUTE']},
{title:'Reply all',room:'THE FIRST CLASS LOUNGE',time:'17:59',color:'#ff5749',mission:'Find the boarding passes',goal:'VIP PASSES',icon:14,cast:['tal','yariv','copier'],story:'Tal expensed a private lounge. Yariv moved management to a beach bar. The copier has scheduled a recurring meeting over Jesse’s dinner. Delete the entire series.',brief:'Find the VIP passes, clear the last copies and destroy the copier. Deliver the golden bowl to finish.',lines:[
['tal','I said two Michelin stars. These are tires.'],
['yariv','When I said remote, I meant the entire department. Pack flip-flops.'],
['tal','Is this a normal boarding pass? I’m calling my lawyer.']],
secret:['tal','My emergency goblet. Now I can finish the caviar in peace.'],secretIcon:9,
intro:['yariv','Remember, 18:00 means 18:00. Jesse has already escalated this twice.'],
end:'Jesse ate at exactly 18:00. Yariv replied “Great, one small change” and attached a second PDF.',
signs:['VIP LOUNGE|ECONOMY STAFF USE STAIRS','PHILIPPINES|ASE BEACH BRANCH','TAL’S DESK|LAST SEEN 3 MONTHS AGO','CURRENT MENU|CAVIAR • NIGIRI • SODA','EXIT INTERVIEW|PLEASE INSERT PAPER','DOG OPS|SERVICE LEVEL 18:00']}]
export const perks=[
['Six slots',3,'Six bonus rounds per magazine.','Daniel found space in the toaster.'],
['Personal chef',9,'+35 max HP. Full heal now.','Tal expensed the entire restaurant.'],
['Skip intro',10,'Abilities recharge 35% faster.','You skipped 57 minutes of research.'],
['Keto rage',11,'+35% damage to all targets.','Michael smelled a carb.'],
['Training day',7,'Dashes recharge twice as fast.','It’s table tennis. Say it properly.'],
['Unlimited tokens',2,'Auto-reload in half the time.','Sean has the company card again.'],
['Lux delivery',13,'Every kill restores 4 HP.','Yaron will settle up with Sean.'],
['Soda fountain',4,'Fire 30% faster.','Gal’s ticket has been escalated.'],
['Beach hours',8,'Permanent 20% movement bonus.','Yariv has a flight to catch.']]
export const maps=[
[
'#########X#########',
'#....b.......b....#',
'#.O.....P.P.....O.#',
'#...##.......##...#',
'#.m.#...ttt...#.m.#',
'#...#...###...#...#',
'##.##.b..+..b.##.##',
'#...#.........#...#',
'#.P...tt...tt...P.#',
'#...#.........#...#',
'#.b.##..b..##...s.#',
'#...#...O...#.###.#',
'#.t...P...P...#...#',
'#.t.#.........#.B.#',
'#...#..t...t..#...#',
'#.+......@......+.#',
'###################'],
[
'#########X#########',
'#.s.....P.P......+#',
'#...##...A...##...#',
'#.O..#.b...b.#..O.#',
'#...b#.......#..b.#',
'###..#.tt.tt.#..###',
'#....#...m...#....#',
'#.t....##.##....t.#',
'#.t..P...O...P..t.#',
'#....##.....##....#',
'##.m.##..b..##.m.##',
'#.P......t......P.#',
'#...bb...t...bb...#',
'#.###.........###.#',
'#.....t.....t.....#',
'#+..P....@....P..+#',
'###################'],
[
'#########X#########',
'#....t.......t....#',
'#.O..t..m.m..t..O.#',
'#.b.....###.....b.#',
'#...P....s....P...#',
'##.###.......###.##',
'#...b..t...t..b...#',
'#.m....t...t....m.#',
'#...##...O...##...#',
'#.P.##.b...b.##.P.#',
'#.................#',
'#..tt....m....tt..#',
'#......##.##......#',
'#.#.b..P...P..b.#.#',
'#.#.............#.#',
'#+......P@P......+#',
'###################'],
[
'#########X#########',
'#...P.........P...#',
'#.O...m..O..m...O.#',
'#...##.......##...#',
'#.b.##...A...##.b.#',
'#.................#',
'#..P..b.....b..P..#',
'##.t...#...#...t.##',
'#..t...#...#...t..#',
'#.....m.....m.....#',
'#.###....b....###.#',
'#...#..tt.tt..#...#',
'#.b....P...P....b.#',
'#...##.......##...#',
'#.+....b...b....+.#',
'#..P.....@.....P.s#',
'###################']]


// Fictional exchanges, written for the game. Replies change the encounter.
export const pings=[
 {
  subject:'One last feature',
  log:[['sean','I put an Easter egg in the app.'],['daniel','It just used our entire AI budget.'],['sean','That was the free trial.'],['daniel','Quick, somebody close the laptop before it renews.']],
  choice:[['Pull the plug','Infinite ammo for 12s.','daniel','The toaster is hosting production now.'],['Buy the family plan','Extra bots. Double points for this fight.','sean','Congratulations! The egg has had twins.']]
 },{
  subject:'Second hand, urgently',
  log:[['gal','Anyone upgrading a vacuum? Manual only.'],['elad','I have a 58-minute video that explains why there’s no soda tap.'],['gal','Perfect. Send it.'],['gal','And the vacuum?']],
  choice:[['Lend Gal the vacuum','Vacuum up incoming shots for 14s.','gal','I said manual. WHY IS IT SWALLOWING THE BALLS?'],['Send him a robot','Gal gets a robot swarm. Double points.','gal','I specifically said no robots. Are they at least under warranty?']]
 },{
  subject:'Chain of custody',
  log:[['michael','Steaks ready. Grass-fed. Zero carbs.'],['yehuda','Which field? Who supervised the grass?'],['elad','You can see the entire field from here. Think about it.'],['yehuda','Send me a photo of the seal. Both sides.']],
  choice:[['Attach 24 photos','The committee moves at half speed for 20s.','yehuda','Great. Now send the originals. These are compressed.'],['Send a thumbs up','The inspection gets extra monitors. Double points.','yehuda','I asked for the seal. Whose thumb is this?']]
 },{
  subject:'Jesse’s travel policy',
  log:[['yariv','I said you could expense a bowl.'],['tal','The helicopter came with the bowl.'],['yariv','Why is the dog flying first class?'],['tal','I’m not making her change terminals.']],
  choice:[['Upgrade the whole team','Restore all health and recharge your ability.','tal','Your seat converts into a bed. Try to look like you’ve seen one.'],['Invite the whole team','Extra invites each round. Double points.','yariv','Quick sync. Eighteen people. Two minutes each.']]
 }
]
export const overtime=[
 ['sean','UNLIMITED TOKENS','No reloads. Sean got a new credit card.'],
 ['gal','SODA PRESSURE','Your shots and their shots are faster.'],
 ['elad','FLAT RATE','All impacts cost exactly 9 HP.'],
 ['yariv','NO MANAGER','All specials recharge in five seconds.'],
 ['michael','KETO CUT','Restore 7 HP per kill. Kill the carbs.']
]
