/* ad-v3.js: prompt builder v3, Part A (spec of Nov 16, 2026).
   Writes the compact prompt: one labeled line per element, each chip owning its own line.
   Line order: Photo · Subject · Moment · Gaze · Light · Frame · Wardrobe · Cast · Hair · Screen · Look · Never include · Avoid.
   Loads after ad-data.js and before ad-gallery.js; replaces AD.build and the option lists the form reads. */
(function(){
  var AD=window.AD;if(!AD)return;

  /* ── state: every random pick is kept in R, so a chip change re-rolls only its own line ── */
  var R={},LV=[],LVK={};
  function keep(k,fn){if(!(k in R))R[k]=fn();return R[k]}
  function one(a){return a[Math.floor(Math.random()*a.length)]}
  function pickN(a,n){var c=a.slice(),o=[];while(o.length<n&&c.length)o.push(c.splice(Math.floor(Math.random()*c.length),1)[0]);return o}
  function v(k,t){t=String(t);LV.push(t);LVK[t]=k;return t}

  /* ── fixed lines (section 1) ── */
  var LOOK='Look: natural grade with warm highlights, skin in its own true color, warm and alive, never gray; the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; warm midtones and warm, amber-brown shadows, never blue or gray; whites stay clean; rich but real color, crisp with moderate contrast, fine grain; real lens character: very slight lateral chromatic aberration on high-contrast edges toward the frame edges, and a gentle bloom around lamps and bright windows, never obvious or exaggerated';
  var AVOID='Avoid: plastic or airbrushed skin, color patches on the face, a cut-out or composited look, fold lines or packaging creases in clothing, stock-photo posing, god rays, lens flare, sharpening halos or glow around people, HDR, a teal-orange grade, an orange cast';
  var NEVER='Never include: readable text, words, numbers, logos or signage, except that any visible keyboard is a US English QWERTY layout in a clean sans-serif: the number row 1 to 0, then Q W E R T Y U I O P, A S D F G H J K L, Z X C V B N M, and a long space bar between the command and option keys; no paper, printed pages, printed slides, notebooks, sketches or outlines; no phone in a hand; no cans or bottles; any laptop lid is plain, with no logo';
  var HAIR='Hair: styled and groomed for a workday, neat and in place, with natural texture and a few fine strands at the hairline only, never across the face or drawn on the skin; never messy, windswept, frizzy or wet-looking, never helmet-stiff or plastic';
  var SKIN='Skin: real skin straight from the camera, like an unedited raw file, on every skin tone: one even, continuous color across the face, the same tone from forehead to chin; texture comes only from the light, fine pores catching the key light where it rakes across and softening on the shadow side; deep and dark skin keeps visible texture and true undertones on both the lit and shadow sides, even in a wider shot; matte with only a soft natural sheen on the high points; skin keeps its own true color, and clothing color never spills onto it';
  var SET='Set dressing: lived in, not styled; any cup, pen or object sits within easy reach of their hand, where they would really set it down, never in a corner of the frame or behind the laptop; a plant lives only where window light would keep it alive, by the window, never placed to fill the space beside them, never framing them and never on the desk next to the laptop; nothing arranged as a still life; every object rests on a surface or the floor with a contact shadow, nothing floats; the room is clean and minimal, a few real, recognizable things (furniture, a lamp, a window) in simple, orderly shapes; shadows and the space below desks and tables stay plain and quiet, never filled with undefined objects or clutter';
  var SKIN_H='Skin: real, detailed skin on the hands for every skin tone: knuckle creases, fine lines and visible texture, never glossy, waxy or smoothed; skin keeps its own true color, clothing color never spills onto it';
  var SCREEN_BLANK=function(dev){return 'Screen: '+dev+' is on and completely blank: a flat, even light grey rectangle inside its thin bezel, all 4 corners visible, nothing overlapping it, no interface, icons or text, ready for a screenshot in post'};

  /* ── times, wins, places and poses (sections 3 and 6) ──
     Each time sets the light and its own wins; the Setting chip picks the place; the place's posture tag picks the pose. */
  var ALL=['Office','Lobby','Elevator','Campus','Home','Home office','Café','In transit','Coworking','Hotel'];
  var TIMES=[
    {k:'7:30',time:'7:30 a.m.',light:'soft early-morning daylight with warm patches of low sun',types:['Sun','Backlit','Soft'],sets:ALL,tags:['s','st','pe','le','so','h'],
      wins:['the first draft is done before the day starts','the outline clicks over the first coffee','the overnight edits from the team are all in','the opening slide finally says it','the deck is ready before anyone else is up','the agenda is set before the first call']},
    {k:'9:00',time:'9:00 a.m.',light:'bright, clean morning light',types:['Sun','Soft','Backlit'],sets:ALL,tags:['s','st','h','w','le','so','pe','el'],
      wins:['a final tweak lands on the way in','the numbers update in one pass','the deck is shared before the 9:30','the last slide clicks into place on the way','the reply comes back: "looks great"','the story order finally makes sense']},
    {k:'10:55',time:'10:55 a.m.',light:'open window light',types:['Soft','Backlit'],sets:['Office','Lobby','Elevator','Campus','Coworking','Hotel','Café','Home office','Home'],tags:['w','st','el'],
      wins:['they walk in ready','the deck is up on screen before anyone sits down','the last check is done at the door','a colleague says "this looks sharp" on the way in','they walk in with time to spare','the one-pager is open and ready']},
    {k:'11:30',time:'11:30 a.m.',light:'bright midday light',types:['Soft','Sun'],sets:['Office','Coworking','Hotel'],tags:['pr'],screen:true,
      wins:['they win the room','the high-stakes pitch hits its turning point','the toughest question gets the best answer','the skeptic at the table starts nodding','the room asks for the next slide before it comes up','the pitch lands the way it was rehearsed','the room leans in','the room goes quiet on the key slide','someone asks for the deck before it ends','the chart makes the point on its own','the questions are the good kind','the decision gets made in the room']},
    {k:'12:30',time:'12:30 p.m.',light:'hard midday sun',types:['Sun'],sets:ALL,tags:['h','s','st'],company:true,
      wins:['the idea gets a laugh','a colleague says "that’s the slide"','the plan comes together over lunch','a rough idea becomes a slide in minutes','they both agree on the headline','a quick win worth a grin']},
    {k:'2:00',time:'2:00 p.m.',light:'soft, even afternoon light',types:['Soft'],sets:['Office','Home office','Home','Coworking','Hotel','Café'],tags:['s','pe'],act:'on a video call',
      wins:['the client on the call says "send me that"','the call ends 10 minutes early','the client asks to share the deck with their team','the follow-up deck is sent before the call ends','the client asks, "can we use this for the board?"','the client nods along on the video call']},
    {k:'4:45',time:'4:45 p.m.',light:'low late-afternoon sun, clear rather than golden',types:['Sun','Backlit','Soft'],sets:ALL,tags:['so','le','s','pe','st'],
      wins:['the deck is sent: the exhale','the last comment is resolved','the proposal goes out on time','the deck is approved without a change','the inbox finally goes quiet','the laptop eases halfway closed, done']},
    {k:'6:15',time:'6:15 p.m.',light:'the last daylight fading toward dusk, cool outside, with a few lamps on inside',types:['Backlit','Sun','Soft'],sets:['Office','Lobby','Elevator','Campus','Home office','Coworking','Hotel','In transit','Home'],tags:['s','pe','le','w','st','el'],dim:true,
      wins:["tomorrow's deck is done",'the week’s last deck goes out','the team’s slides are merged and clean','the deck is locked and the coat goes on','the morning review is prepped','the room empties and the work is done']}
  ];
  /* role wins mix in about 2 times in 5, so a leader's win reads like a leader's */
  var RWINS={
    'Marketing':['the campaign story finally clicks','the launch deck gets a yes from the brand team','the hero slide lands on the first try','the results slide makes the numbers sing','the creative review ends early'],
    'Sales':['the prospect asks for the proposal by Friday','the renewal deck gets a nod','the pricing slide answers the question before it’s asked','the demo deck lands with the buyer','the forecast review goes smoothly'],
    'Business development':['the partner says "let’s do this"','the pitch earns a second meeting','the market map makes the case in one slide','the deal summary is ready ahead of the call','the intro deck opens the door'],
    'Consultants & analysts':['the client signs off on the recommendation','the findings deck tells the story in 10 slides','the steering committee nods along','the workshop readout lands with the client','the analysis finally fits on one slide'],
    'Team leader':['the team’s deck comes together in one pass','the team review ends with everyone aligned','a teammate’s slide gets the credit it deserves','the all-hands deck is locked','the quarterly plan lands with the team'],
    'C-suite':['the board deck is locked a day early','the investor update reads clear and calm','the all-hands story lands with the whole company','the strategy slide gets a yes from the board','the budget review wraps in half the time']
  };
  /* places per setting, each tagged with its posture: s seated · st standing · pe perched · le ledge · so sofa · w walking or arriving · pr presenting · h tall table */
  var PLACES={
    'Lobby':[['so','on a low lounge chair in the building lobby, the reception desk soft behind them'],['st','standing in the double-height lobby, daylight through the tall glass wall'],['w','crossing the lobby toward the elevators'],['le','on the wide steps of the atrium staircase'],['s','at a long communal table in the lobby café'],['h','at a standing bar by the lobby windows'],['el','in the elevator lobby, waiting for the brushed-steel doors to open']],
    'Elevator':[['el','in an elevator with dark walnut-paneled walls and brushed-steel doors, a few floor buttons glowing softly beside them'],['el','in a quiet elevator, the brushed-steel doors just about to open onto their floor'],['el','in a glass-walled elevator rising through the atrium'],['w','stepping out of the elevator into the hallway']],
    'Campus':[['w','on the walkway between two campus buildings'],['s','at a table in the campus courtyard, trees overhead'],['le','sitting on a low stone wall in the courtyard'],['st','on the rooftop terrace, the city behind them'],['s','at a café table on the rooftop terrace'],['w','crossing the glass skybridge between buildings'],['so','on a bench under the trees on the campus green'],['st','on the landing of the open staircase between floors'],['s','in a small glass phone booth on the office floor, the door closed']],
    'Office':[['s','at a wide desk by the window on the open office floor'],['s','in a glass-walled meeting room'],['s','at a long shared table on the open office floor, glass meeting rooms behind'],['s','in a quiet library-style booth'],['h','at a tall table in the break-out area'],['st','at the kitchen bar in the office'],['so','on a low sofa in the office lounge'],['pe','on the edge of a desk on the open floor'],['le','at a window ledge in a quiet corner of the office'],['st','at a standing desk on the open office floor'],['w','across the open floor'],['w','in the hallway outside a meeting room'],['w','at a meeting-room door, about to step in'],['pr','in a meeting room, at a wall-mounted screen'],['pr','at the head of a long boardroom table, beside a wall-mounted screen']],
    'Home':[['st','at the kitchen counter'],['s','at the dining table'],['so','on the sofa'],['so','in an armchair by a bookcase'],['le','on a window seat'],['st','at a breakfast bar'],['s','at a table in a sunroom'],['s','at a balcony table, the door open behind them'],['s','at the kitchen table'],['h','on a stool at the kitchen island'],['w','down the hallway at home, on the way out']],
    'Home office':[['s','at their desk by the window'],['s','at a desk in a converted spare room'],['st','at a standing desk'],['le','at the window ledge'],['s','at a desk in a garden studio'],['pe','on the edge of their desk'],['st','at the kitchen counter before heading to the desk'],['so','on a reading chair in the corner of the study']],
    'Café':[['s','at a café window table'],['h','at a tall café table'],['so','in a deep café armchair by the window'],['s','at a small marble table'],['s','on a long bench in a bakery café'],['s','at a café terrace table under an awning'],['h','on a stool at the coffee bar'],['s','at a table in a bookshop café'],['w','stepping out of a café door']],
    'In transit':[['s','in a train seat by the window'],['s','at a quiet airport gate'],['so','in an airport lounge armchair'],['h','at a counter in a station café'],['s','at a train table seat'],['s','in a ferry lounge seat by the window'],['w','through a bright airport concourse'],['s','in a quiet carriage on a high-speed train'],['s','in the back seat of a car between meetings, the city passing in the window'],['w','up the stairs out of the subway, into the street'],['w','along a sunlit neighborhood street on the way to the meeting, its local character in the buildings, trees and traffic; shop names and signs soft and unreadable'],['s','in the back seat of a taxi, the partition and the street outside clearly visible'],['s','in a window seat on a city bus, the street sliding past'],['s','on a subway car bench, the doors and the platform lights beyond'],['st','on a train station platform as the train pulls in'],['s','at an airport gate, a plane parked beyond the tall windows']],
    'Coworking':[['s','at a long communal table in a coworking space'],['h','at a tall table by the coworking coffee bar'],['so','on a lounge sofa in a coworking space'],['s','in a glass phone booth in a coworking space'],['pe','on a stool by the coworking window'],['st','at a standing bar along the coworking window'],['w','across a coworking floor'],['pr','in a small coworking meeting room, at a wall-mounted screen'],['s','in a quiet corner pod in a coworking space']],
    'Hotel':[['s','at the desk in a hotel room'],['so','in a hotel lobby armchair'],['h','at a tall table in a hotel lobby'],['s','at a table in a hotel café'],['le','on the window seat of a hotel room'],['w','through a hotel lobby'],['pr','in a hotel conference room, at a wall-mounted screen']]
  };
  var POSES={
    el:['standing still, facing the doors, weight settled','standing tall, a leather bag strap over one shoulder','standing, weight on one leg, at ease','leaning a shoulder lightly on the wall, about to step forward'],
    s:['sitting back in the chair, one arm loose over the backrest','leaning in, elbows on the table','turned a little in the chair toward the window','one leg crossed over the other, the laptop square in front of them','sitting forward, both hands on the keyboard','half turned toward someone just out of frame, one hand on the trackpad','settled back, reaching for a cup without looking','sitting sideways on the chair, one arm over the back'],
    st:['standing, one hip against the counter','standing, weight on one leg, a hand on the laptop','standing over the laptop, leaning on both palms','standing, reaching across to the trackpad mid-thought','standing, half turned toward someone just out of frame'],
    pe:['perched, one foot on the floor','perched, the laptop balanced on one knee','perched, arms loosely folded, eyes on the screen','perched, leaning back on one hand'],
    le:['leaning on the ledge, the laptop open beside them','sitting on the ledge, knees up, the laptop resting on them','leaning a shoulder on the window frame, the laptop on one forearm','half sitting on the ledge, one foot on the floor'],
    so:['cross-legged, the laptop on their knees','curled into the corner, the laptop on a cushion','feet up on the coffee table, the laptop on their lap','sitting forward on the edge of the cushion','stretched out, one arm along the back'],
    w:['mid-stride, the laptop under one arm','walking with the laptop open on one forearm, eyes on the last slide','slowing at the door, glancing at the laptop one last time','walking side by side with a colleague','turning back mid-stride to answer someone'],
    pr:['standing at the head of the table, mid-sentence','stepping back from the screen to let the slide speak','standing, a clicker loose in one hand, turned toward the room','leaning on the table edge, answering a question','walking the length of the table as they talk','seated at the table, presenting from their chair, leaning in','standing behind a chair, both hands resting on its back, mid-point','pausing mid-sentence, letting the key line land','half turned to the screen, glancing back at the room','listening to a question, head tilted, about to answer'],
    h:['leaning on the tall table, the laptop between their hands','on a stool, one foot on the rung','standing at the tall table, a cup beside the laptop','leaning in over the table, mid-laugh']
  };
  var BODY=['shoulders relaxed, settled in their body','shoulders loose, breathing out','easy and unhurried, the tension gone','settled in, a hand resting on the laptop'];
  var BODY_PEAK=['weight forward, fully in it','energy high, voice carrying the room','grounded and sure, every gesture deliberate','animated and present, the room with them'];
  var BODY_BEFORE=['alert and leaning in','shoulders square, moving with purpose','energy gathering, ready to go','quick and light, a step ahead of the moment'];
  var MOMENT_TAIL=', caught mid-movement and unaware of the camera, just after the peak: the expression settling on its own, never a smile for the camera';
  /* the moment can sit just before, at or just after the peak; the peak is for presenting, before and after for everything else */
  var PHASE={
    before:{lead:'just before ',tail:', caught mid-movement and unaware of the camera, the momentum building: focused, sure and leaning into it, never a smile for the camera'},
    peak:{lead:'',tail:', caught at the peak, unaware of the camera: fully in it, mid-delivery and convincing, the energy at its height; never a pose for the camera'},
    after:{lead:'',tail:MOMENT_TAIL}};
  function phaseFor(tag){var opts=tag==='pr'?['before','peak','peak','after']:tag==='el'?['before']:['before','after'];var p=keep('phase',function(){return one(opts)});if(opts.indexOf(p)<0){p=one(opts);R.phase=p}return p}
  var STOCK=' no hands on the chin or face, no posed smiles at the screen, no fist pumps, high fives, thumbs up, jumping or finger guns';

  /* ── casting (section 4) ── */
  var AGE_RANGE={'20s':[24,29],'30s':[31,39],'40s':[41,49],'50s':[51,59]};
  var PERSON={Female:'woman',Male:'man',Other:'person'};
  var ROLE={'Marketing':'in marketing','Sales':'in sales','Business development':'in business development','Consultants & analysts':'in consulting','Team leader':'who leads a team','C-suite':'C'};
  var CHIEF=['chief executive','chief financial officer','chief marketing officer','chief operating officer','chief revenue officer'];
  var HERITAGE={'Mixed heritage':'mixed-heritage'};
  var MARKS=[['slightly crooked lower teeth'],['laugh lines',30],['a few grey strands',36],['salt-and-pepper stubble',38,'Male'],['a receding hairline',38,'Male'],['uneven single eyelids',0,null,['East Asian','Southeast Asian']]];
  var HAND_MARKS=['short, unpolished nails','visible veins on the backs of the hands'];
  var STYLING=['tortoiseshell glasses','gold-rimmed glasses','rimless glasses','bold, thick-framed glasses','a simple ring','stacked silver rings','a steel watch','small hoop earrings','small stud earrings','a woven bracelet','reading glasses pushed up on the head','a knit beanie'];
  function styl(pool,n){var o=[],c=pickN(pool,pool.length);c.forEach(function(x){if(o.length<n&&!(/glasses/.test(x)&&o.some(function(y){return /glasses/.test(y)}))&&!(/watch/.test(x)&&o.some(function(y){return /watch/.test(y)})))o.push(x)});return o}
  var HAND_STYLING=['a simple ring','a steel watch','a woven bracelet','a leather-strap watch'];
  var ASSIST=['a hearing aid','a simple wooden walking cane with a clean, curved crook handle, hooked over the edge of the table','a wheelchair'];
  function beanieOK(sel){return !sel._pr&&!/C-suite|Team leader/.test(sel.role||'')&&(/^Home/.test(sel.setting||'')||/20s|30s/.test(sel.age||''))}
  function ageOf(sel){var r=AGE_RANGE[sel.age]||[31,39];return keep('ageN',function(){return r[0]+Math.floor(Math.random()*(r[1]-r[0]+1))})}
  function who(sel){var age=ageOf(sel),h=HERITAGE[sel.race]||sel.race,p=PERSON[sel.gender]||'person',b=(AD.BUILDS&&AD.BUILDS[sel.build])||'an average build',r=ROLE[sel.role]||'in marketing';if(r==='C')r='who is the company\u2019s '+v('chief',keep('chief',function(){return one(CHIEF)}));
    return v('ageN',age+'-year-old')+' '+h+' '+p+' '+r+', with '+b}
  function marks(sel,hands){var age=ageOf(sel);if(hands)return keep('marks',function(){return pickN(HAND_MARKS,1)});
    return keep('marks',function(){if(Math.random()<0.4)return [];var ok=MARKS.filter(function(m){return age>=(m[1]||0)&&(!m[2]||m[2]===sel.gender)&&(!m[3]||m[3].indexOf(sel.race)>-1)}).map(function(m){return m[0]});return pickN(ok,1)})}
  function castLine(sel,hands){var m=marks(sel,hands),dressy=!hands&&(/blazer|coat|turtleneck|suit/.test(wardrobeLine(sel))||/^(senior|exec)$/.test(stageOf(sel))),pool=hands?HAND_STYLING:STYLING.filter(function(x){return (x!=='a knit beanie'||beanieOK(sel))&&(!dressy||!/earrings|beanie|woven bracelet/.test(x))}),st=keep('styling',function(){return styl(pool,Math.random()<0.5?1:2)}),as=keep('assist',function(){return !hands&&Math.random()<1/15?one(ASSIST):''});
    if(st.some(function(x){return pool.indexOf(x)<0})){st=styl(pool,st.length);R.styling=st}
    return 'Cast: a real person, never a model; '+(m.length?v('marks',m.join(', '))+', barely noticeable; ':'')+v('styling',st.join(' and '))+(as?'; '+v('assist',as)+', shown as part of their day':'')}

  /* ── wardrobe color (section 5) ── */
  /* each hue carries the warm, natural colors that pair with it for the rest of the outfit */
  var PAIRS={a:['cream','camel','khaki','charcoal','oatmeal'],n:['cream','camel','white','stone','tan'],r:['oatmeal','warm grey','olive','cream','camel'],m:['denim blue','cream','olive','stone','charcoal']};
  var RAMPS=[
    ['faded azure, like well-washed chambray','#7FA6B8','a',['chambray shirt','oxford-cloth shirt','crisp poplin shirt','fine-gauge knit polo']],
    ['deep azure denim, broken in','#2E5A6B','a',['denim jacket','wool crewneck','corduroy overshirt','unstructured wool-blend blazer']],
    ['soft greyed azure','#CCDEE6','a',['knit sweater','linen shirt','fine merino crewneck','washed-silk shirt']],
    ['darkest navy that reads near-black','#002533','n',['wool blazer','crewneck sweater','fine merino turtleneck','unstructured wool-blend blazer']],
    ['deep, muted plum-raspberry','#6E3B52','r',['wool blazer','knit sweater','fine merino crewneck','suede jacket']],
    ['muted magenta wine','#57293E','r',['ribbed knit sweater','velvet blazer','leather jacket','fine merino turtleneck']],
    ['soft greyed rose','#E4CDD7','r',['linen shirt','silk shirt','fine-gauge knit polo']],
    ['dusty azure blue, softened','#7FB4CC','a',['fine merino crewneck','poplin shirt','knit cardigan']],
    ['deep, inky azure','#1D5670','a',['wool blazer','fine merino turtleneck','suede jacket']],
    ['pale greyed magenta-pink','#D7B4C4','r',['knit cardigan','poplin shirt','fine-gauge knit polo']]
  ];
  var NEUTRAL=[['charcoal wool blazer','oatmeal fine-knit crewneck'],['camel wool coat','cream merino turtleneck'],['soft black fine-merino crewneck','charcoal wool trousers'],['grey flannel blazer','white crewneck tee'],['oatmeal chunky-knit cardigan','charcoal trousers'],['dark olive wool overshirt','cream knit']];
  function wardrobeLine(sel,sleeve){if(sel.wear==='Neutral'){var nu=keep('neutral',function(){return one(NEUTRAL)});if(!NEUTRAL.some(function(x){return x[0]===nu[0]})){nu=one(NEUTRAL);R.neutral=nu}var w=sleeve?'the sleeve of '+(/^[aeiou]/.test(nu[0])?'an ':'a ')+nu[0]:(/^[aeiou]/.test(nu[0])?'an ':'a ')+nu[0]+' over '+(/^[aeiou]/.test(nu[1])?'an ':'a ')+nu[1];return 'Wardrobe: '+v('neutral',w)+', in quiet neutrals (charcoal, oatmeal, camel, cream, soft black), no brand color and never a bright color, worn the way real clothes are: sophisticated but lived in, its material shown with true fidelity (the knit of merino, the weave of wool, the nap of flannel); '+v('sil',silFor(sel))+'; knits drape and soften with the body; any wrinkles come only from movement, at the elbow, the inside of the arm and the waist; never fold lines, packaging creases or a pressed grid; contemporary workwear that fits who they are, never sloppy, athletic or logoed'}var r=keep('ramp',function(){return one(RAMPS)}),gs=r[3];if(r[2]==='r'&&sel.gender==='Male'){var nj=gs.filter(function(x){return !/blazer|jacket|overshirt|cardigan/.test(x)});if(nj.length)gs=nj}var g=keep('garment',function(){return one(gs)});if(gs.indexOf(g)<0){g=one(gs);R.garment=g}var pr=keep('pair',function(){return pickN(PAIRS[r[2]],2)});if(pr.some(function(x){return PAIRS[r[2]].indexOf(x)<0})){pr=pickN(PAIRS[r[2]],2);R.pair=pr}
    var what=sleeve?'the sleeve of '+(/^[aeiou]/.test(g)?'an ':'a ')+g:(/^[aeiou]/.test(g)?'an ':'a ')+g;
    return 'Wardrobe: '+v('garment',what)+' in '+v('ramp',r[0]+' ('+r[1]+')')+', the same hue as our brand color, worn the way real clothes are: sophisticated but lived in, its material shown with true fidelity (the knit of merino, the nap of suede, the weave of wool, the soft sheen of silk); the color belongs in this room and in a workplace, never vivid, uniform or costume-like; it stands out from the light rather than matching it; the rest of the outfit in '+v('pair',pr.join(' and '))+', colors that pair well with it, never another bright color; '+v('sil',silFor(sel))+'; knits drape and soften with the body; any wrinkles come only from movement, at the elbow, the inside of the arm and the waist; never fold lines, packaging creases or a pressed grid; contemporary workwear that fits who they are, never sloppy, athletic or logoed'}
  /* silhouettes span the workplace: tailored to oversized; oversized is for the fashion-forward, mostly 20s and 30s */
  function silFor(sel){var young=/20s|30s/.test(sel.age||''),opts=young?['tailored and well fitted','a relaxed, easy fit','an oversized, fashion-forward silhouette with a clean drape']:['tailored and well fitted','tailored and well fitted','a relaxed, easy fit'];var s=keep('sil',function(){return one(opts)});if(opts.indexOf(s)<0){s=one(opts);R.sil=s}return s}

  /* ── light (section 2) ── */
  var TYPE_LINE={'Low-key':'low-key and cinematic, a soft glint of the key on the nearest surfaces',Sun:'hard-edged patches of sun across the table, floor and hands',Soft:'soft window light from one side with no direct sun, overcast or bounced off a pale wall, still directional',Backlit:'a window glows behind them and rims their hair and shoulders without blowing out; a little warm bounce lifts the face'};
  function lightType(sel,row){var want=sel.light&&sel.light!=='Mixed'?sel.light:null;if(want)return want;return keep('ltype',function(){var ty=row.types||['Soft'];return ty.indexOf('Sun')>-1&&Math.random()<0.5?'Sun':one(ty)})}
  /* the grade follows the light: warm for sun, backlight, low-key and the ends of the day; neutral-cool for soft or bright midday daylight */
  var LIGHTCTX=null,CURTAG=null,LASTMO=null;
  var LOOK_COOL=LOOK.replace('natural grade with warm highlights, skin in its own true color, warm and alive, never gray; the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; warm midtones and warm, amber-brown shadows, never blue or gray','natural, warm-neutral daylight grade, clean and airy: clean whites, skin warm in the light and in the shadows on every skin tone, warm midtones and shadows, never blue, gray or sterile');
  function gradeLook(){if(!LIGHTCTX)return LOOK;var t=LIGHTCTX.t,h=parseInt(LIGHTCTX.time,10),pm=/p\.m\./.test(LIGHTCTX.time||'');if(pm&&h<12)h+=12;if(t==='Soft')return h>=8&&h<17?LOOK_COOL:LOOK;if(t==='Sun'||t==='Backlit'||t==='Low-key')return LOOK;return h>=11&&h<=15?LOOK_COOL:LOOK}
  function lightLine(sel,row,opt){opt=opt||{};var t=lightType(sel,row);if(t==='Soft'&&row&&/sun/.test(row.light||''))row=Object.assign({},row,{light:row.light.replace(' with warm patches of low sun','').replace('low late-afternoon sun, clear rather than golden','soft late-afternoon daylight, no direct sun').replace('hard midday sun','bright, open midday daylight')});LIGHTCTX={t:t,time:row&&row.time};t=t,face=opt.hands?'the hands are the brightest skin in the frame':'the face is the brightest skin in the frame';
    /* a named key light from one side, so the face is lit and the shoulder rims, never flat */
    var lk=t==='Low-key';var key=opt.hands?'':opt.key?opt.key:opt.el?'warm light from one side and a little in front is the key light, raking across the face and near shoulder, with a soft rim from a warm downlight overhead; their face turned toward it':lk?'a single warm key light from one side and a little in front, raking across the face and near shoulder, almost no fill; their face turned toward it':(row.dim?'a warm lamp to one side and a little in front is the key light, lighting the near side of the face; the window behind adds a soft rim along the far shoulder and hair':t==='Backlit'?'a window behind rims their hair and far shoulder; a second window or a lamp to one side and a little in front is the key light on the face, so the face is never left in shadow':t==='Sun'?'a shaft of sun from a window to one side and a little in front is the key light, falling across the face and near shoulder, with a soft rim along the far shoulder; their face turned toward it':'a large window to one side and a little in front is the key light, wrapping the face, with a soft rim along the far shoulder; their face turned toward it');
    var s='Light: '+(lk&&!row.dim?'a dim, quiet interior':v('time',row.light))+(key?'; '+key:'')+'; it lands on the person and on what they’re working on ('+(opt.what||'hands, laptop, the person they’re talking to')+'); '+face+', clearly lit, never in the dark'+(opt.hands||opt.key?'':'; a small, natural catchlight from the key light in both eyes')+(lk?'; everything beyond the light falls 2 to 3 stops into deep, rich shadow, the room barely there, never murky or crushed':'; the room falls a stop darker around them, never gloomy')+'; warm where the sun or a lamp lands, warm-neutral everywhere else, never an orange cast; '+v('ltype',lk?TYPE_LINE[t]:opt.el?'the walls and steel around them falling into warm shadow, a soft glint on the metal':row.dim&&t!=='Backlit'?'warm pools of lamplight across the table and hands, the windows cool':opt.hands&&t==='Backlit'?'a window glows behind and rims the hands and the edge of the laptop without blowing out':TYPE_LINE[t]);
    if(row.dim&&!opt.el&&!opt.closed)s+='; the screen adds only a faint, neutral fill on the hands or chin, never tinted, never the main light on the face';
    return s+'; never the sun disc in frame, haze beams or a spotlight on a black background'}

  /* ── choosing a time that fits the setting and light chips, then a place and a pose ── */
  function rowFor(sel,desk){var st=sel.setting||'Office',pl0=PLACES[st]||PLACES.Office;
    var cp=propNamed(sel.prop),carry=!!(cp&&cp.lap)&&!desk;var dre=desk==='portrait'?/^(w|pr)$/:/^(w|pr|el)$/;if(desk&&!pl0.some(function(x){return !dre.test(x[0])}))pl0=PLACES.Office;
    function placesFor(r){var p=pl0.filter(function(x){return r.tags.indexOf(x[0])>-1&&(!desk||!dre.test(x[0]))});if(sel._pref){var q=p.filter(function(x){return x[0]===sel._pref});if(q.length)p=q}else if(sel._nopr){var q2=p.filter(function(x){return x[0]!=='pr'});if(q2.length)p=q2}if(carry){var c=p.filter(function(x){return /^(w|el|st|le)$/.test(x[0])});if(c.length)p=c}if(sel.light==='Low-key'){var dk=p.filter(function(x){return !/glass-walled elevator|skybridge|rooftop|courtyard|under the trees|campus green|daylight|tall glass/.test(x[1])});if(dk.length)p=dk}return p}
    var fits=TIMES.filter(function(r){return r.sets.indexOf(st)>-1&&placesFor(r).length});if(!fits.length)fits=TIMES.filter(function(r){return placesFor(r).length});if(!fits.length)fits=TIMES.slice();
    if(sel.light&&sel.light!=='Mixed'){var m=fits.filter(function(r){return r.types.indexOf(sel.light)>-1});if(m.length)fits=m}
    if(sel.shot==='Two-shot'){var c=fits.filter(function(r){return !r.screen});if(c.length)fits=c}
    var k=keep('time',function(){return one(fits).k}),row=TIMES.filter(function(r){return r.k===k})[0];
    if(fits.indexOf(row)<0){row=one(fits);R.time=row.k}
    var places=placesFor(row);if(!places.length)places=pl0.filter(function(x){return !dre.test(x[0])});if(!places.length)places=PLACES.Office.filter(function(x){return !/^(w|pr)$/.test(x[0])});
    var pk=keep('place',function(){return one(places)[1]}),pl=places.filter(function(x){return x[1]===pk})[0];if(!pl){pl=one(places);R.place=pl[1]}
    var poses=POSES[pl[0]],pose=keep('pose',function(){return one(poses)});if(poses.indexOf(pose)<0){pose=one(poses);R.pose=pose}
    var rw=RWINS[sel.role]||[],win=keep('win',function(){return rw.length&&Math.random()<0.4?one(rw):one(row.wins)});if(row.wins.indexOf(win)<0&&rw.indexOf(win)<0){win=one(row.wins);R.win=win}
    var place=pl[1]+(row.act&&!/^(w|pr)$/.test(pl[0])?', '+row.act:'');
    return {row:row,place:place,pose:pose,tag:pl[0],win:win}}

  /* ── frames (sections 6 and 9) ── */
  var LENS={'Close-up':'85mm, close on the face and shoulders','Medium shot':'50mm, waist-up','Two-shot':'50mm, waist-up, the 2 of them together, the light favoring the professional','Wide shot':'35mm, the whole person and the room around them'};
  var GRAND='from a slight low angle, looking up a little, giving them quiet stature and a sense of grandness';
  var ANGLES=['from eye level',GRAND,'over a colleague\u2019s shoulder','through a soft, out-of-focus foreground object that is really in the room: a glass on the table, a chair back, or the leaves of a potted plant standing on the floor or a ledge between the camera and them','at arm\u2019s length, a blurred shoulder or laptop edge soft in the foreground','from a high angle, looking down into the moment','in a tight crop that cuts through a shoulder, the camera right inside the moment','low at table height, the laptop edge soft in the foreground'];
  var WALK_CLOSE='85mm, close on the face and shoulders, moving alongside them as they walk';
  var MOTION='; natural, subtle motion: only a slight blur in the hand swinging mid-stride or a lifting strand of hair; the face sharp; the person and the room share the same light and focus falloff, never a streaked background or a cut-out, composited look';
  var IMMERSED='; immersed and intimate: the camera is inside the moment, close enough to reach out and shake their hand';
  var KINETIC='immersed and intimate: the camera inside the moment, close enough to reach out and shake their hand';
  /* presenting rooms get their own camera positions, each one complete on its own */
  var PR_CAM=['from behind the seated room, the backs of 2 colleagues soft in the foreground','from standing height at the back of the room, looking over the seated heads at them, a little above eye level','from low near the end of the table, looking up a little, giving them stature and a sense of grandness','from beside the table at seated height, '+KINETIC,'from eye level across the table, between two colleagues’ shoulders'];
  function angle(sel,row,tag){var a=ANGLES.concat([KINETIC,KINETIC]);if(sel.shot!=='Two-shot'&&!row.company)a.splice(2,1);if(sel.style==='Portrait')a=[ANGLES[0],GRAND];if(tag==='w'&&sel.shot==='Close-up')a=[BEAT_ANGLE[(LASTMO&&LASTMO.b)||phaseFor(tag)]||BEAT_ANGLE.during];if(sel.shot==='Wide shot')a=a.filter(function(x){return x!==KINETIC&&!/tight crop/.test(x)});if(tag==='w')a=a.filter(function(x){return !/table height|tabletop|laptop edge|foreground object/.test(x)});if(tag==='el')a=[BEAT_ANGLE.before,'from just outside the open doors, a little above eye level, looking in at them'];if(tag==='pr'){var pb=(LASTMO&&LASTMO.b)||phaseFor(tag);a=pb==='before'?[PR_CAM[1],PR_CAM[0]]:pb==='after'?[PR_CAM[2]]:[PR_CAM[3],PR_CAM[4],PR_CAM[0]]}if(sel.style!=='Portrait'&&tag!=='pr'&&tag!=='el'&&!(tag==='w'&&sel.shot==='Close-up')){var bt=(LASTMO&&LASTMO.b)||phaseFor(tag);var dp=depthPool(sel,tag,bt),ph=dp.map(function(x){return x[1]}),solo=sel.shot!=='Two-shot'&&!row.company;if(solo)dp=dp.filter(function(x){return x[0]!=='shoulder'});
      var g2=keep('angle',function(){var f=dp.filter(function(x){return x[0]!==LASTDEPTH});if(!f.length)f=dp;var pk=wpick(f.map(function(x){return [x[0],x[2]]}));LASTDEPTH=pk;for(var i=0;i<dp.length;i++)if(dp[i][0]===pk)return dp[i][1]});if(dp.map(function(x){return x[1]}).indexOf(g2)<0){var pk2=wpick(dp.map(function(x){return [x[0],x[2]]}));for(var j=0;j<dp.length;j++)if(dp[j][0]===pk2)g2=dp[j][1];R.angle=g2}return g2}
    var g=keep('angle',function(){return one(a)});if(a.indexOf(g)<0){g=one(a);R.angle=g}return g}
  function copyBit(sel,gfx){if(!sel.copy||sel.copy==='None')return '';if(gfx)return '; clear, empty space on one side for a headline';
    return '; open space on one side for a headline in white type: on that side the background falls soft, mid-to-dark and low in contrast, deep and neutral, any lived-in objects there out of focus, with no window, lamp or bright highlight behind it; only that side darkens, the light on the person and the rest of the room stay as they are'}

  /* ── A pro ── */
  /* portrait: at ease and confident; a device can rest in the lap or hand, never in use */
  var PPOSE={
    sit:['sitting back at ease, one arm resting on the table','forearms loosely on the table, hands relaxed together','seated sideways to the table, an elbow over the back of the chair','one hand loosely around a drink','the laptop closed on their lap, a hand resting on it','a phone held loosely in one hand on their lap, screen away, not in use'],
    stand:['leaning against the table edge, hands resting at their sides','standing easy, a closed laptop held loosely at their side','standing, a tablet held loosely against them, not in use','leaning a shoulder on the wall, arms loosely folded']};
  var PBEFORE=['just before they sit down to build the presentation that has to land','just before they walk on stage','just before they face the room','just before the video call that matters begins'];
  var PAFTER=['right after the presentation goes well','right after they finish the perfect slide','right after the room says yes'];
  var PFEEL=['quiet satisfaction','pride','excitement','determination','dedication and commitment','openness, ready to collaborate'];
  function portraitMoment(f){var ph=keep('phase',function(){return one(['before','after'])});if(ph==='peak'){ph='after';R.phase=ph}
    var m=keep('pm',function(){return ph==='before'?one(PBEFORE):(Math.random()<0.5?'right after '+f.win:one(PAFTER))});
    var feel=keep('pfeel',function(){return one(PFEEL)});
    return 'Moment: '+v('pm',m)+'; the feeling is '+v('pfeel',feel)+'; at ease in their own space, nothing in their hands is working; the setting tells their professional story, not the pose; no typing, pointing or holding the laptop open toward us, no hands on the chin or face'}
  var DETAILS=['a hand resting on the closed laptop, a drink beside it','fingers lifting off the trackpad after the last click','a hand easing the laptop lid down, a drink beside it','both hands loose on the keyboard, the work done'];
  function pro(sel){
    if(sel.style==='Video call')return videoCall(sel);
    var cp0=propNamed(sel.prop);
    if((sel.style||'Candid')==='Candid'&&/^(Office|Home office|Home|Hotel|Coworking)$/.test(sel.setting||'Office')&&sel.shot!=='Two-shot'&&!(sel.float&&sel.float!=='No')&&!(cp0&&cp0.lap)&&keep('vc',function(){return Math.random()<1/6}))return videoCall(sel);
    var style=sel.style||'Candid',MO=LASTMO=momentFor(sel,{detail:style==='Detail'}),dsk=style==='Detail'?true:style==='Portrait'?'portrait':false;
    var f=CURTAG=rowFor(Object.assign({},sel,MO&&!dsk?(MO.p?{_pref:'pr'}:MO.o?{_pref:'w'}:{_nopr:1}):{}),dsk),row=f.row,L=[];if(MO&&!MO.d)f.win=MO.w;
    if(style==='Portrait'){var pp=/^(st|le|el)$/.test(f.tag)?PPOSE.stand.filter(function(x){return !/table/.test(x)||(/table|desk|counter/.test(f.place)&&f.tag!=='el')}):PPOSE.sit,pq=keep('ppose',function(){return one(pp)});if(pp.indexOf(pq)<0){pq=one(pp);R.ppose=pq}f.pose=v('ppose',pq)}
    if(style==='Detail'){
      var d=MO?MO.w:keep('detail',function(){return one(DETAILS)});if(!MO&&DETAILS.indexOf(d)<0){d=one(DETAILS);R.detail=d}var open=!/closed|closing|lid down/.test(d);
      L.push('Photo: an editorial detail photograph of a professional’s hands just after a little win at work, the light landing on the hands and the laptop; candid, settled-in and quietly successful, buoyed by optimism; a real, unretouched moment');
      L.push('Subject: the hands of a '+who(sel)+', '+v('place',f.place)+', '+tierFeel(MO)+', at '+v('time',row.time)+'; no face in frame');
      L.push(MO?'Moment: '+v('mom',d)+'; the hands mid-moment, natural and unposed;'+STOCK:'Moment: '+v('detail',d)+', right after '+v('win',f.win)+'; the hands settling, the work done;'+STOCK);
      var DP=/\b(mug|cup|glass|drink|tumbler)\b/.test(d)?null:momentProp(MO,'s',f.place);if(DP&&!DP.lap)L.push(propLine(DP));
      L.push(lightLine(sel,row,{hands:true,what:'hands and laptop'}));
      L.push('Frame: '+v('lens',sel.shot==='Close-up'?'85mm, close on the hands':'50mm, the hands and the laptop')+', '+v('angle',keep('angleD',function(){return one(['from just above the table edge','from eye level across the table','at a low angle along the tabletop'])}))+(open?'; the laptop’s keyboard and trackpad fill the lower half of the frame, the keys a touch soft in a natural depth of field, never tilt-shift or miniature-looking':'; the closed laptop fills the lower half of the frame')+copyBit(sel));
      L.push(wardrobeLine(sel,true));
      L.push(castLine(sel,true));L.push(SKIN_H);
      L.push(open?'Screen: the laptop screen faces away from the camera or sits out of frame':'Screen: the laptop is closed');
      return L;
    }
    var P=MO?momentProp(MO,f.tag,f.place):propFor(sel,f.tag),carry=P&&P.lap?P.t:'';
    if(carry){if(/laptop|tablet|phone|device/.test(f.pose))f.pose=f.tag==='w'?'mid-stride, unhurried':'standing, weight on one leg, at ease';f.pose+=', '+v('carry',carry)}
    var portrait=style==='Portrait',solo=sel.shot!=='Two-shot'&&!row.company,fl=sel.float&&sel.float!=='No';
    L.push(portrait?'Photo: an editorial portrait of a professional in their element, the light landing on them; comfortably confident and quietly successful, buoyed by optimism; a real, unretouched moment':'Photo: a candid editorial photograph of a professional’s little win at work, the light landing on them and their idea; candid, settled-in, in flow and quietly successful, buoyed by optimism; a real, unretouched moment');
    var place=f.place;if(!solo&&!/colleague/.test(place+f.pose))place+=', a colleague beside them, mid-reaction and unposed';if(solo&&sel.shot==='Wide shot'&&!/^(Home|Home office|Hotel|In transit|Elevator)$/.test(sel.setting||'')&&keep('group',function(){return Math.random()<0.4})&&!/^(w|pr)$/.test(f.tag))place+=', 2 colleagues working around them';if(f.tag==='pr'&&!/colleagues/.test(place))place+=', colleagues seated around the table';
    if(MO&&MO.c&&solo&&!portrait&&!/colleague/.test(place+f.pose))place+=', talking it through with one colleague beside or across from them, the colleague softer and secondary';
    L.push('Subject: a '+who(sel)+', '+v('place',place)+', '+tierFeel(MO)+', '+(portrait?f.pose:v('pose',f.pose))+', at '+v('time',row.time));
    var BODYS=/^(w|el)$/.test(f.tag)?BODY.filter(function(x){return !/settled|resting on the laptop/.test(x)}):BODY;var body=keep('body',function(){return one(BODYS)});if(BODYS.indexOf(body)<0){body=one(BODYS);R.body=body}
    if(portrait)L.push(portraitMoment(f));
    else if(f.tag==='el'){body=keep('bodyB',function(){return one(BODY_BEFORE)});L.push('Moment: just before '+v('win',f.win)+', a held breath before the doors open: composed, sure and quietly confident, unaware of the camera, never a smile for the camera; '+v('bodyB',body)+';'+STOCK)}
    else{var ph=phaseFor(f.tag);if(ph==='peak'){body=keep('bodyP',function(){return one(BODY_PEAK)});L.push('Moment: '+PHASE[ph].lead+v('win',f.win)+PHASE[ph].tail+'; '+v('bodyP',body)+';'+STOCK)}else if(ph==='before'){body=keep('bodyB',function(){return one(BODY_BEFORE)});L.push('Moment: '+PHASE[ph].lead+v('win',f.win)+PHASE[ph].tail+'; '+v('bodyB',body)+';'+STOCK)}else L.push('Moment: '+PHASE[ph].lead+v('win',f.win)+PHASE[ph].tail+'; '+v('body',body)+';'+STOCK)}
    L.push(portrait?'Gaze: into the lens, settled and comfortably confident, an easy half-smile or a calm, steady look, as if a friend just asked how it’s going; never a posed grin':f.tag==='el'?'Gaze: eyes level, on the doors about to open or just past the camera, already in the room in their head; a quiet, confident half-smile at most; never at the lens':carry?'Gaze: eyes level, ahead toward where they’re going or on the colleague with them; never at the lens, never gazing up':'Gaze: eyes level, on the screen, the presentation or the colleague they’re with; never at the lens, never gazing up or off into the distance');
    L.push(lightLine(sel,row,f.tag==='el'?{el:true,closed:true,what:'their face, hands and the closed laptop'}:carry?{closed:true,what:'their face, hands and the closed laptop'}:{}));
    var lens35=!portrait&&(sel.shot==='Medium shot'||!sel.shot)&&keep('l35',function(){return Math.random()<0.6});
    var lens=lens35?'35mm, shot from close, about an arm\u2019s length away, waist-up, the photographer right there in the moment with them':portrait?(sel.shot==='Wide shot'?'50mm, waist-up, with the room around them':sel.shot==='Medium shot'?'85mm, chest-up':'85mm, close on the face and shoulders'):LENS[sel.shot]||LENS['Medium shot'];
    if(f.tag==='w'&&sel.shot==='Close-up')lens=WALK_CLOSE;else if(f.tag==='w'&&!/35mm|50mm/.test(lens))lens='50mm, waist-up';if(f.tag==='w'&&lens35)lens='35mm, close, waist-up';
    var fr='Frame: '+v('lens',lens)+', '+v('angle',angle(sel,row,f.tag))+(f.tag==='w'?MOTION:'');
    if(fl)fr+='; frame it wide, with open, uncluttered air around them, above each shoulder and beside the laptop, for blank floating slides added in post';
    L.push(fr+copyBit(sel));
    L.push(wardrobeLine(sel));
    L.push(castLine(f.tag==='pr'?Object.assign({},sel,{_pr:true}):sel));L.push(SKIN);
    L.push(HAIR);
    L.push(f.tag==='pr'?SCREEN_BLANK('the wall-mounted screen'):(carry||f.tag==='el')?'Screen: the laptop is closed':portrait?'Screen: no screen faces the camera; any laptop, tablet or phone is closed, set aside or resting, never in use':'Screen: the laptop screen faces away from the camera');
    L.splice(L.length-1,0,P&&!P.lap?propLine(P):carry?'Prop: only the closed laptop they carry':portrait?'Prop: nothing beyond the laptop, tablet, phone or cup the pose names':'Prop: none; only the laptop');
    return L;
  }
  function videoCall(sel){
    if(!('time' in R))R.time=one(['2:00','2:00','2:00','9:00','4:45','6:15']);
    var VM=momentFor(sel,{video:true}),f=rowFor(sel,true),row=f.row,L=[];if(VM)f.win=VM.w;
    L.push('Photo: a candid editorial photograph from the point of view of their laptop\u2019s webcam: a professional on a video call, in a little win, the light landing on them; close and intimate, buoyed by optimism; a real, unretouched moment');
    L.push('Subject: a '+who(sel)+', '+v('place',f.place.replace(/, on a video call$/,''))+', on a video call, at '+v('time',row.time));
    /* each pose: [what they do, where they look, talk or listen]; listening poses never land on the peak */
    var VCP=[
      ['one hand mid-gesture, low and loose','into the lens, mid-sentence','t'],
      ['leaning in toward the camera, mid-sentence','into the lens, earnest and direct','t'],
      ['sitting back, laughing at something someone on the call just said','just off the lens, toward a face on the screen, still laughing','l'],
      ['presenting their shared slides, eyes flicking between the lens and the screen','down at their screen for a beat, about to look back up','t'],
      ['pausing to let the point land, eyebrows raised, hands still','into the lens, waiting for the reaction','l'],
      ['counting the next three steps on their fingers, mid-explanation','into the lens, mid-sentence','t'],
      ['sitting forward, elbows on the desk, answering a tough question','into the lens, steady and sure','t'],
      ['nodding slowly as the client talks, about to come back in','into the lens, listening closely','l'],
      ['sitting back, one hand around '+'a drink'+', listening','into the lens, relaxed and listening','l'],
      ['one elbow on the desk, chin clear of the hand, taking it in','into the lens, thoughtful','l'],
      ['leaning toward the lens to hear the question','into the lens, attentive','l'],
      ['tilting the laptop screen as the call begins, a quick smile','just below the lens, at the faces arriving on screen','l'],
      ['a slow half-smile as the decision comes in','into the lens, quietly pleased','l'],
      ['hands resting on the desk, letting the client finish','into the lens, patient and present','l']];
    var VCG=VCP.map(function(x){return x[0]});
    var VCW=['the client asks to see that slide again','the pitch on the call wins the room','the toughest question on the call gets the best answer','the decision-maker unmutes to say yes','every face on the call is nodding','the room on the other end leans in'];
    var g=keep('vcg',function(){return one(VCG)});if(VCG.indexOf(g)<0){g=one(VCG);R.vcg=g}
    var vw=VM?'':keep('vcw',function(){return Math.random()<0.5?one(VCW):''}),win=vw||f.win;
    var gp=VCP[VCG.indexOf(g)],vopt=gp[2]==='t'?['before','peak','peak','after']:['before','after'],vph=keep('vcph',function(){return one(vopt)});if(vopt.indexOf(vph)<0){vph=one(vopt);R.vcph=vph}var VT=PHASE[vph];
    L.push('Moment: '+VT.lead+v(vw?'vcw':'win',win)+VT.tail+'; '+v('vcg',g)+';'+STOCK+', no both hands raised toward the camera');
    L.push('Gaze: '+gp[1]+', as if into the faces on the call'+(gp[2]==='l'?'; warm and open, a hint of a smile, clearly on their side; never skeptical, bored, stern or impatient':'')+'; never posed');
    L.push(lightLine(sel,row,{what:'face and hands'}));
    L.push('Frame: '+v('lens',keep('vcLens',function(){return one(['35mm from the laptop\u2019s webcam, just below eye level','35mm from the laptop\u2019s webcam, a touch low, looking up a little, giving them quiet stature'])}))+'; the soft top edge of the laptop screen in the lower frame'+copyBit(sel));
    var hp=keep('vcHead',function(){return Math.random()<1/10});
    L.push(wardrobeLine(sel));L.push(castLine(sel)+(hp?'; slim wireless headphones on, quiet and secondary':''));L.push(SKIN);L.push(HAIR);
    var VP=VM?momentProp(VM,'s'):propFor(sel,'s');L.push(VP&&!VP.lap?propLine(VP):'Prop: none; only the laptop');
    L.push('Screen: the camera is the laptop; no screen faces the camera');
    return L;
  }
  var CUPS=['a matte black stoneware mug','a speckled handmade ceramic mug','a clear double-walled glass of tea','a brushed-steel insulated tumbler','a slim thermos-style travel cup','a small espresso cup on its saucer','a plain white diner-style mug','a squat glazed mug in a deep blue','a tall, minimal porcelain cup','a café cortado in a small glass','a plain takeaway cup with a lid, no logo','a short enamel camp mug'];
  function cup(){var c=keep('cup',function(){return one(DRINK_IN)});if(DRINK_IN.indexOf(c)<0){c=one(DRINK_IN);R.cup=c}return c}
  function cupGo(){var c=keep('cupGo',function(){return one(DRINK_GO)});if(DRINK_GO.indexOf(c)<0){c=one(DRINK_GO);R.cupGo=c}return c}
  var PROPS=['a drink','a glass of water','folded reading glasses','a set of keys'];
  /* ── props: a library the Auto pick draws from, or 1 chosen by name. Every prop tells the story of their day but stays secondary.
     fit = the place tags it suits (w walking, el elevator, st standing, le ledge, h tall table, s seated, so sofa, pe perched, pr presenting room);
     sets = only in these settings; lap = the laptop is carried closed ── */
  var CARRY=/^(w|el|st|le)$/,REACH=/^(s|so|pe|h|le|st)$/,SEAT=/^(s|so|pe|h)$/;
  var PROPLIB=[
    {k:'Laptop to chest',g:'Carry',t:'the closed laptop held flat against the chest, one arm wrapped around it',fit:CARRY,lap:1},
    {k:'Laptop at side',g:'Carry',t:'the closed laptop held loosely at the waist or down by one leg, arms relaxed',fit:CARRY,lap:1},
    {k:'Laptop under the arm',g:'Carry',t:'the closed laptop tucked under one arm',fit:CARRY,lap:1},
    {k:'Leather tote',g:'Carry',t:'a structured leather tote on one shoulder, plain and unbranded',fit:CARRY},
    {k:'Messenger bag',g:'Carry',t:'a canvas-and-leather messenger bag worn across the body',fit:CARRY},
    {k:'Backpack',g:'Carry',t:'a slim, minimal backpack on one shoulder',fit:/^(w)$/,sets:['In transit']},
    {k:'Coat over the arm',g:'Carry',t:'a wool coat folded over one forearm',fit:CARRY},
    {k:'Folded umbrella',g:'Carry',t:'a slim folded umbrella held loosely in one hand',fit:/^(w|el|st)$/,sets:['Lobby','Campus','Elevator','In transit','Hotel','Office']},
    {k:'Bike helmet',g:'Carry',t:'a matte bike helmet held by its strap',fit:/^(w|st|le)$/,sets:['Campus','Lobby','Coworking','Office']},
    {k:'Takeaway coffee',g:'Carry',t:'a plain takeaway cup with a lid, no logo, in one hand',fit:/^(w|el|st|le|h)$/},
    {k:'Carry-on',g:'Travel',t:'one hand on the handle of a small, plain hard-shell carry-on',fit:/^(w|st|le|el)$/,sets:['In transit','Hotel','Lobby','Elevator']},
    {k:'Trench coat',g:'Travel',t:'a trench coat folded over the arm',fit:CARRY,sets:['In transit','Hotel','Lobby','Elevator','Campus']},
    {k:'Mug',g:'Within reach',t:'a drink, within reach',fit:REACH},
    {k:'Glass of water',g:'Within reach',t:'a glass of water, within reach',fit:REACH},
    {k:'Reading glasses',g:'Within reach',t:'folded reading glasses set down beside the laptop',fit:REACH},
    {k:'Sunglasses',g:'Within reach',t:'folded sunglasses set down on the table',fit:REACH,sets:['Café','Campus','In transit','Hotel','Lobby','Coworking']},
    {k:'Earbuds',g:'Within reach',t:'slim wireless earbuds, small and barely noticed',fit:REACH},
    {k:'Keys',g:'Within reach',t:'a set of keys set down on the table',fit:REACH},
    {k:'Phone face down',g:'Within reach',t:'a phone lying face down on the table, not in use',fit:SEAT},
    {k:'Wireless mouse',g:'Within reach',t:'a plain wireless mouse beside the laptop',fit:/^(s|h|pe)$/,sets:['Office','Home office','Coworking','Hotel']},
    {k:'Tablet face down',g:'Within reach',t:'a tablet lying face down beside the laptop',fit:SEAT},
    {k:'Pastry',g:'Within reach',t:'a small plate with a half-eaten pastry',fit:SEAT,sets:['Café','Home','Hotel','In transit']},
    {k:'Fruit bowl',g:'Within reach',t:'a shallow bowl with a few pieces of fruit at the edge of the table',fit:SEAT,sets:['Home','Home office']},
    {k:'Cardigan on the chair',g:'Within reach',t:'a knit cardigan hung over the chair back',fit:/^(s|pe)$/},
    {k:'Throw on the sofa',g:'Within reach',t:'a soft wool throw over the arm of the sofa',fit:/^(so)$/,sets:['Home','Hotel','Coworking','Lobby']},
    {k:'Slide clicker',g:'Presenting',t:'a slim presentation clicker held low in one hand',fit:/^(pr|st|w|el)$/},
    {k:'Water at the front',g:'Presenting',t:'a glass of water set on the table at the front of the room',fit:/^(pr)$/}
  ];
  AD.PROPS=PROPLIB.map(function(p){return [p.g,p.k]});
  var PROP_RULE='; it tells the story of their day but stays secondary: real, matte and unbranded, held naturally or resting within reach with a contact shadow, never the sharpest or brightest thing in the frame';
  function propNamed(k){for(var i=0;i<PROPLIB.length;i++)if(PROPLIB[i].k===k)return PROPLIB[i];return null}
  /* the prop for this shot: a chosen one, none, or an Auto pick that fits the place; Auto leaves about 1 in 4 shots with no prop */
  function propFor(sel,tag){var p=sel.prop||'Auto';if(p==='None'||p==='No prop')return null;
    if(p!=='Auto'&&p!=='Prop')return propNamed(p);
    if(keep('propNone',function(){return Math.random()<0.25}))return null;
    var fit=PROPLIB.filter(function(x){return x.fit.test(tag)&&(!x.sets||x.sets.indexOf(sel.setting||'Office')>-1)});if(!fit.length)return null;
    var k=keep('propK',function(){return one(fit).k}),q=null;for(var i=0;i<fit.length;i++)if(fit[i].k===k)q=fit[i];if(!q){q=one(fit);R.propK=q.k}return q}
  function propLine(P){return P?'Prop: '+v('prop',P.t)+PROP_RULE:null}
  /* ── story moments: the win each image is about, from ad-moments.js, picked by career stage (follows age) and place tier ── */
  function wpick(a){var t=0,i;for(i=0;i<a.length;i++)t+=a[i][1];var r=Math.random()*t;for(i=0;i<a.length;i++){r-=a[i][1];if(r<=0)return a[i][0]}return a[a.length-1][0]}
  var STAGE_W={'20s':[['early',8],['mid',2]],'30s':[['early',35],['mid',65]],'40s':[['mid',5],['senior',5]],'50s':[['senior',1]]};
  function stageOf(sel){if(sel.role==='C-suite')return 'exec';var w=STAGE_W[sel.age]||STAGE_W['30s'],ok=w.map(function(x){return x[0]}),s=keep('stage',function(){return wpick(w)});if(ok.indexOf(s)<0){s=wpick(w);R.stage=s}return s}
  var TIERS=[['major',45],['second',30],['regional',25]];
  var TIER_FEEL={major:'in a major city',second:'in a mid-size second city',regional:'in a regional town, the space modern and well equipped'};
  function momentFor(sel,opts){var M=AD.MOMENTS||[];if(!M.length)return null;opts=opts||{};var st=stageOf(sel),ti=keep('tier',function(){return wpick(TIERS)}),set=sel.setting||'Office';
    function ok(m,strict){return m.s===st&&!!m.d===!!opts.detail&&!(m.fr&&(sel.style&&sel.style!=='Candid'||opts.video))&&(!opts.video||m.v)&&m.set.indexOf(set)>-1&&(!strict||m.t==='any'||m.t===ti)}
    var c=M.filter(function(m){return ok(m,1)});if(!c.length)c=M.filter(function(m){return ok(m,0)});if(!c.length)return null;
    var k=keep('mom',function(){return one(c).w}),m=null;for(var i=0;i<c.length;i++)if(c[i].w===k)m=c[i];if(!m){m=one(c);R.mom=m.w}
    if(m.t!=='any')R.tier=m.t;return m}
  var VIEWS={major:[['any window looks out on the building across the street, never a skyline',55],['any window looks out on street trees and the street below, never a skyline',37],['any window may show a city skyline, soft and secondary',8]],second:[['any window looks out on low-rise brick, street trees or the water, never a skyline',1]],regional:[['any window looks out on trees, low hills or a quiet street, never a skyline',1]]};
  function tierFeel(m){var t=(m&&m.t!=='any'&&m.t)||R.tier||'major',el=CURTAG&&CURTAG.tag==='el',w=keep('view',function(){return wpick(VIEWS[t])}),ok=VIEWS[t].map(function(x){return x[0]});if(ok.indexOf(w)<0){w=wpick(VIEWS[t]);R.view=w}return el?TIER_FEEL[t]:TIER_FEEL[t]+'; '+v('view',w)}
  /* a moment's prop: 1 of its own, or none about 3 in 10 times; laptop carries stay possible when they're on the move */
  function art(p){return /^(a|an|the|one|two|both)\b/i.test(p)||/\b(earbuds|glasses|sunglasses|headphones|keys|runners)\b/.test(p)?p:(/^[aeiou]/i.test(p)?'an ':'a ')+p}
  function momentProp(m,tag,place){if(CARRY.test(tag)&&keep('lapc',function(){return Math.random()<0.3})){var lc=PROPLIB.filter(function(x){return x.lap}),k=keep('lapk',function(){return one(lc).k});return propNamed(k)||lc[0]}
    if(!m||!m.pr.length)return null;var pl=(place||'')+' '+(tag||''),fit=m.pr.filter(function(x){return (!/sofa|couch/.test(x)||/sofa|couch|so\b/.test(pl))&&(!/chair/.test(x)||/^(s|pe|h)$/.test(tag))});if(!fit.length)return null;var p=keep('mprop',function(){return Math.random()<0.3?'':one(fit)});if(p&&fit.indexOf(p)<0){p=one(fit);R.mprop=p}return p?{t:art(p)}:null}
  /* drinks: a real coffee or tea in a vessel that fits it; never a logo, never a bottle or can */
  var DRINK_IN=['a flat white in a ceramic cup and saucer','a latte in a wide stoneware cup','a cortado in a small glass','a cappuccino in a ceramic cup','an espresso in a small cup on its saucer','an americano in a handmade stoneware mug','a mug of drip coffee','a matcha latte in a double-walled glass','a cup of bright green matcha','an iced latte in a tall glass with ice','an iced coffee in a tall glass','a cold brew over ice in a short glass','an iced matcha latte in a tall glass','a chai latte in a ceramic mug','a glass of green tea','a cup of black tea with milk','a glass mug of herbal tea','a glass of sparkling water with a slice of lemon'];
  var DRINK_GO=['a latte in a plain paper cup with a lid, no logo','an iced coffee in a clear to-go cup with ice, no logo','an iced matcha latte in a clear to-go cup, no logo','a flat white in a reusable ceramic travel cup','a cold brew in a clear to-go cup, no logo','a tea in a plain paper cup with a lid, no logo'];
  /* depth: 6 treatments with set shares, so a series never looks the same; never the same one twice in a row */
  var LASTDEPTH=null;
  var BEAT_ANGLE={before:'from just above eye level and close, looking down a little, leaning in on their focus',during:'from eye level, the way a colleague in the room would see them',after:'from a slight low angle, looking up a little, giving them quiet stature, kept subtle'};BEAT_ANGLE.peak=BEAT_ANGLE.during;
  /* every frame shoots past something real in the room; the beat sets the angle */
  var DEPTH=[['edge','past only a sliver of a soft, out-of-focus laptop corner, glass or chair back at the very edge of the frame',24],
    ['big','past a large, very soft, out-of-focus foreground: a colleague’s shoulder or back filling about a third of the frame, the person sharp beyond it',14],
    ['shoulder','over a colleague’s shoulder, the colleague soft in the near foreground, the professional sharp',14],
    ['glass','through a glass wall or an open doorway, a few faint, soft reflections on the glass, the professional clear and sharp',10]];
  function depthPool(sel,tag,bt){var d=DEPTH.slice();if(tag==='w')d=d.filter(function(x){return x[0]==='edge'});if(sel.shot==='Close-up')d=d.filter(function(x){return x[0]!=='big'});if(sel.shot==='Wide shot')d=d.map(function(x){return x[0]==='big'?[x[0],x[1],3]:x});var an=BEAT_ANGLE[bt]||BEAT_ANGLE.during;return d.map(function(x){return [x[0],an+', '+x[1],x[2]]})}


  /* ── brand graphic space (section 8) ── */
  var GFX_LIGHT={Side:'a soft clear azure blue glow (#00B9FF) from the left and a soft rose pink glow (#DB2475) from the right',Halo:'a soft azure and rose glow behind the panel, so it reads as lit from behind',Corner:'a soft azure glow rising from the bottom-left corner and a soft rose glow from the top-right corner, the panel floating in the dark between them'};
  function gfx(sel,kind){
    var light=keep('gfxL',function(){return one(['Side','Halo','Corner'])}),dark=sel.ground==='Dark';var samp=sel.ground==='Sampled'&&/^#[0-9A-F]{6}$/i.test(sel.sampleHex||'');
    var subj=kind==='editor'?'one blank editor window (16:10)':keep('gfxN',function(){return one(['one blank slide (16:9)','several blank slides (16:9) on one single flat plane, in a loose grid, receding together in perspective'])});
    return ['Image: a minimal 3D product render, as if made in Cinema 4D with Redshift or Octane, not a photograph: one hero panel on a seamless studio ground, matte surfaces, soft studio lighting, a soft contact shadow, generous empty space; calm and premium, like a high-end, enterprise-grade tech product launch',
      'Subject: '+v('gfxN',subj)+', floating at a gentle angle, with open space around it for interface callouts added later'+copyBit(sel,1),
      'Panels: thin, softly rounded corners, a slight edge thickness catching the light; completely blank: a flat, even white surface, all 4 corners of the hero panel visible, nothing overlapping it, no interface, icons or text, ready for real '+(kind==='editor'?'UI':'slides')+' in post',
      'Focus: the hero panel is sharp; panels farther along the plane soften with natural depth of field, never motion-smeared',
      samp?'Ground: '+v('S:ground','an even '+(sel.sampleTone==='Dark'?'deep, dark ':'light, airy ')+sel.sampleHex+' space, a '+(sel.sampleTone==='Dark'?'shade':'tint')+' of '+(sel.sampleHand?'the color chosen for the slides':'the slides\u2019 own '+sel.sampleBase)+', with a gentle tonal gradient in the same hue and '+(sel.sampleTone==='Dark'?'a faint':'a soft')+' floor reflection; keep '+sel.sampleHex+' exactly, never shifted toward a mid-tone or another hue'):'Ground: '+v('S:ground',dark?'an even deep Base Blue (#002533) space':'an even Gallery Grey (#F0F3F5) space with a soft floor reflection'),
      samp?'Light: a soft glow in a lighter tone of '+sel.sampleHex+' from one side and a softer one from the other, in the same hue only, never azure, rose or Base Blue; the panel is the brightest thing in the frame and stands out clearly from the ground, white at its top edge softening to light grey; soft shadow beneath the panels':'Light: '+v('gfxL',GFX_LIGHT[light])+', kept apart, never blended into a purple or lavender wash; the panel is the brightest thing in the frame, white at its top edge softening to light grey; soft shadow beneath the panels',
      'Finish: subtle matte surfaces, fine grain; calm, restrained and premium',
      'Never include: readable text, numbers, logos, '+(samp?'':'purple gradients, ')+'glowing orbs, chromatic fringing, motion blur, lens flare, neon, glossy plastic; no paper, printed pages, printed slides, notebooks, sketches or outlines'];
  }

  /* ── Our product ── */
  function product(sel){
    var mode=sel.pshot||'Over the shoulder';if(mode==='Brand graphic space')return gfx(sel,'editor');
    var f=rowFor(sel,true),row=f.row,L=[],dev=keep('device',function(){return mode==='Screen close-up'?one(['laptop','laptop','tablet']):'laptop'});
    L.push('Photo: a candid editorial photograph of our product at work: a professional’s '+v('device',dev)+' in a real working moment, the light landing on their hands and the screen; settled-in and quietly successful, buoyed by optimism; a real, unretouched moment');
    var frame,subj;
    if(mode==='Screen close-up'){subj='the hands of a '+who(sel)+', on the '+dev+', '+f.place;frame='50mm, close on the screen and hands, '+v('pAng',keep('pAng',function(){return one(['light raking across them','from just below the table edge, looking up a little at the screen, giving the product stature'])}))+(dev==='laptop'?'; the laptop’s keyboard and trackpad fill the lower half of the frame, the keys a touch soft in a natural depth of field, never tilt-shift or miniature-looking':'; the tablet fills the lower half of the frame')}
    else if(mode==='Point of view'){subj='a '+who(sel)+', seen through their own eyes, '+f.place;frame='35mm point of view, looking down past their hands to the laptop; the keyboard and trackpad fill the lower half of the frame, the keys a touch soft in a natural depth of field, never tilt-shift or miniature-looking'}
    else {subj='a '+who(sel)+', seen from behind, '+f.place;frame='50mm over the shoulder'+v('pAng',keep('pAngO',function(){return one(['',', from a little below the shoulder, looking up past it'])}))+': the back of their head and shoulder soft in the near foreground, the screen facing the camera in the middle of the frame'}
    L.push('Subject: '+v('place',subj)+', at '+v('time',row.time));
    L.push('Moment: the last piece of the work just came together, caught just after the peak: the hands easing off the keyboard;'+STOCK);
    L.push(lightLine(sel,row,{hands:mode!=='Over the shoulder',key:mode==='Over the shoulder'?'a window to one side is the key light, catching the edge of their cheek, the near shoulder and their hands on the keyboard, with a soft rim along their hair':'',what:'hands and the '+dev}));
    L.push('Frame: '+v('lens',frame)+copyBit(sel));
    L.push(wardrobeLine(sel,mode!=='Over the shoulder'));
    L.push(castLine(sel,mode!=='Over the shoulder'));L.push(mode==='Over the shoulder'?SKIN:SKIN_H);
    if(mode==='Over the shoulder')L.push(HAIR);
    L.push(SCREEN_BLANK('the '+dev+' screen'));
    return L;
  }

  /* ── Our slides ── */
  function randomSel(){return keep('slideCast',function(){return {age:one(['20s','30s','40s','50s']),gender:one(['Female','Male']),race:one(AD.RACES),build:one(Object.keys(AD.BUILDS)),role:one(Object.keys(ROLE))}})}
  function slides(sel){
    var mode=sel.layout||'Meeting room';if(mode==='Brand graphic space')return gfx(sel,'slides');
    var L=[],p=sel.race&&sel.gender?sel:randomSel();
    if(mode==='Meeting room'){
      L.push('Photo: a candid editorial photograph of a meeting room just before a presentation, the room ready and calm, buoyed by optimism; a real, unretouched moment');
      L.push('Subject: an empty meeting room, chairs pulled in, a laptop open at the head of the table, the '+v('scr',keep('scr',function(){return one(['wall-mounted TV','projector screen'])}))+' on and waiting');
      L.push('Light: clear morning window light runs down the table and lands on the screen wall; the room falls a stop darker around it, never gloomy; true-to-life, warm color, never an orange cast; never the sun disc in frame, haze beams or god rays');
      L.push('Frame: 35mm, '+v('mrCam',keep('mrCam',function(){return one(['from the far end of the table at seated eye level','from low at the far end of the table, looking up a little, giving the room and the screen a sense of grandness','from standing height in the far corner, looking down the length of the table'])}))+', the screen in the upper third'+copyBit(sel));
      L.push(SCREEN_BLANK('the '+R.scr));
    }else if(mode==='Stage'){
      L.push('Photo: a candid editorial photograph of a professional presenting on a stage, the room leaning in; settled-in and quietly successful, buoyed by optimism; a real, unretouched moment');
      L.push('Subject: a '+who(p)+', presenting at the side of a stage beside a large projection screen; the audience is a real, mixed crowd of colleagues, every person clearly different: a range of ages, heritages, builds, hairstyles and clothes, some leaning in, one turned to a neighbor, hands resting in their laps, nothing in their hands, no laptops, notebooks or pens in the audience, never rows of matching faces or the same person repeated');
      var sph=phaseFor('pr'),sw=keep('stageWin',function(){return one(['they win the room','the room leans in','the room goes quiet on the key slide','the big idea lands with the whole room'])});
      L.push('Moment: '+PHASE[sph].lead+v('stageWin',sw)+PHASE[sph].tail+'; '+v('stPose',keep('stPose',function(){return sph==='before'?one(['stepping out onto the stage','walking to the center of the stage, finding the first line','pausing at the edge of the stage, taking in the room']):one(['mid-sentence to the room, hands low and natural, the screen behind them, never gestured at','walking the stage as they talk','stopped center stage, letting the key line land','turned toward one side of the audience, answering a question','one hand at chest height, shaping the idea'])}))+';'+STOCK);
      L.push('Light: '+v('stLight',keep('stLight',function(){return one(['a key light set high at the side of the room sculpts the presenter’s face, one side lit, the other in soft shadow; the glow of the projection screen edges their hair and shoulder from behind','a warm-neutral key light from the front and to one side lands on the presenter’s face and hands, with a clear shadow side; the bright screen behind them adds a soft edge of light','daylight from tall windows along one side of the room falls across the presenter, lighting one side of the face; the screen glows beside them'])}))+'; the house lights are down a little, the audience a stop or two darker but still readable; true-to-life, warm color, never an orange cast; never haze beams, god rays or a spotlight on a black background');
      L.push('Frame: '+v('stCam',keep('stCam',function(){return one(['35mm, from mid-audience, the soft backs of the audience out of focus in the foreground','35mm, from low in the front row, looking up a little at them, giving them stature and a sense of grandness','50mm, from the side of the stage, the audience soft beyond them'])}))+copyBit(sel));
      L.push(wardrobeLine(p));L.push(castLine(Object.assign({},p,{_pr:true})));L.push(SKIN);L.push(HAIR);
      L.push(SCREEN_BLANK('the projection screen'));
    }else{
      var dev=keep('device',function(){return one(['laptop','tablet'])});
      L.push('Photo: a candid editorial photograph of a professional sharing their slides with a colleague across a table, the light landing on them and their idea; settled-in, in flow and quietly successful, buoyed by optimism; a real, unretouched moment');
      L.push('Subject: a '+who(p)+', with a '+v('device',dev)+' resting on the table between them, turned toward a colleague across the table, one hand lightly steadying it; never held up to show the camera');
      L.push('Moment: the idea lands with the colleague'+MOMENT_TAIL+';'+STOCK);
      L.push('Gaze: on the colleague, never at the lens');
      L.push('Light: soft window light lands on the two of them and the '+dev+'; the faces are the brightest skin in the frame; the room falls a stop darker, never gloomy; true-to-life, warm color, never an orange cast; never the sun disc in frame or haze beams');
      L.push('Frame: 50mm, from beside the colleague’s shoulder, the '+dev+(dev==='tablet'?' lying on the table, its screen tilted toward the camera':' open on the table, its screen turned toward the camera')+copyBit(sel));
      L.push(wardrobeLine(p));L.push(castLine(p));L.push(SKIN);L.push(HAIR);
      L.push(SCREEN_BLANK('the '+dev+' screen'));
    }
    return L;
  }

  /* ── public API ── */
  function build(facet,sel){LV=[];LVK={};CURTAG=null;LASTMO=null;
    var L=facet==='Product'?product(sel):facet==='Presentation'?slides(sel):pro(sel);
    var gfxM=(facet==='Product'&&sel.pshot==='Brand graphic space')||(facet==='Presentation'&&sel.layout==='Brand graphic space');
    var wl=(L.filter(function(l){return /^Wardrobe:/.test(l)})[0]||'').split(', in quiet')[0];if(/\b(coat|blazer)\b/.test(wl))L=L.map(function(l){return /^Prop: [^;]*\b(coat|blazer|trench)\b/.test(l)?'Prop: none':l});
    if(!gfxM){var c=cup(),cg=cupGo();if(/^(In transit|Lobby|Elevator|Campus)$/.test(sel.setting||''))c=cg;L=L.map(function(l){return l.replace(/\ba drink to go\b/g,cg).replace(/\ba drink\b/g,c)});
      if(!L.some(function(l){return l.indexOf(c)>-1||l.indexOf(cg)>-1||/^Prop: .*(cup|mug|glass)/.test(l)})){var i=L.findIndex(function(l){return /^Screen:/.test(l)});var hasProp=L.some(function(l){return /^Prop: /.test(l)&&!/^Prop: (none|only|nothing)/.test(l)});var hasDrink=!hasProp&&!(CURTAG&&/^(w|el)$/.test(CURTAG.tag))&&keep('drink',function(){return Math.random()<0.5});L.splice(i<0?L.length:i,0,hasDrink?'Cup: '+v('cup',c)+', within reach; at most 1':'Cup: no drink or cup in frame')}
      var j=L.findIndex(function(l){return /^Screen:/.test(l)});L.splice(j<0?L.length:j,0,SET)}
    var gfxMode=(facet==='Product'&&sel.pshot==='Brand graphic space')||(facet==='Presentation'&&sel.layout==='Brand graphic space');
    if(!gfxMode){L.push(gradeLook(),facet==='Professional'&&sel.style==='Portrait'?NEVER.replace('no phone in a hand','no phone held up or in use'):NEVER,AVOID)}
    return L.join('\n')}
  /* trim (tested Nov 17): say each rule once, and put the camera second so framing carries weight */
  var STOCKRE=/; no hands on the chin or face, no posed smiles at the screen, no fist pumps, high fives, thumbs up, jumping or finger guns(, no both hands raised toward the camera)?/;
  function trimLines(t){var L=t.split('\n'),xa=[];
    function ix(k){for(var i=0;i<L.length;i++)if(L[i].indexOf(k+': ')===0)return i;return -1}
    function set(k,f){var i=ix(k);if(i>-1)L[i]=f(L[i])}
    set('Moment',function(l){var m=l.match(STOCKRE);if(m&&m[1])xa.push('both hands raised toward the camera');return l.replace(STOCKRE,'').replace(/;\s*$/,'')});
    set('Photo',function(l){return l.replace('; candid, settled-in, in flow and quietly successful, buoyed by optimism; a real, unretouched moment','; quietly successful, buoyed by optimism; real and unretouched').replace('; settled-in, in flow and quietly successful, buoyed by optimism; a real, unretouched moment','; quietly successful, buoyed by optimism; real and unretouched').replace('; settled-in and quietly successful, buoyed by optimism; a real, unretouched moment','; quietly successful; real and unretouched').replace('; candid, settled-in and quietly successful, buoyed by optimism; a real, unretouched moment','; quietly successful; real and unretouched')});
    set('Light',function(l){return l.replace(/; it lands on the person and on what they’re working on \([^)]*\)/,'').replace('; warm where the sun or a lamp lands, warm-neutral everywhere else, never an orange cast','').replace('; never the sun disc in frame, haze beams or a spotlight on a black background','')});
    set('Wardrobe',function(l){return l.replace(' (the knit of merino, the nap of suede, the weave of wool, the soft sheen of silk)','').replace('; it stands out from the light rather than matching it','').replace(', colors that pair well with it, never another bright color',', never another bright color')});
    set('Hair',function(){return 'Hair: groomed for a workday, neat, with natural texture; any fine strands stay at the hairline; never messy, wet-looking or helmet-stiff'});
    set('Set dressing',function(){return 'Set dressing: lived in, not styled, clean and minimal; any object sits within reach where they would set it down, resting on a surface with a contact shadow, nothing floats or is arranged as a still life; any plant sits by a window where its light would keep it alive, never beside them, framing them or on the desk; shadows and the space below desks stay plain, never cluttered'});
    set('Skin',function(l){return l.replace('real skin straight from the camera, like an unedited raw file, on every skin tone: ','real skin straight from the camera, like an unedited raw file: ')});
    set('Avoid',function(l){return l+', staged gestures (hands on the chin, posed smiles, fist pumps, high fives, thumbs up, finger guns'+(xa.length?', '+xa.join(', '):'')+'), the sun disc in frame, haze beams'});
    var fi=ix('Frame');if(fi>1){var fr=L.splice(fi,1)[0];L.splice(1,0,fr)}
    return L.join('\n')}

  /* ── lean prompt (Dec 2026 test): the engine still makes every decision; the prompt says each one once,
     as a photographer's brief. Rules the model already follows move to the review checklist. ── */
  var PLTK={subway:1,bus:1,taxi:1,car:1,train:1,platform:1,gate:1,lounge:1,plane:1,ferry:1,lobby:1,cafe:1,street:1};
  function leanPro(t,sel){var out0=false;
    var L={};t.split('\n').forEach(function(l){var m=l.match(/^([A-Z][A-Za-z ]+): ([\s\S]*)$/);if(m)L[m[1]]=m[2]});
    function cl(x){return (x||'').split('; ').map(function(c){return c.replace(/,\s*(never|not)\b[\s\S]*$/,'').trim()}).filter(function(c){return c&&!/^(never|no |not |unaware)/i.test(c)})}
    function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
    function end(x){x=x.replace(/[;,\s]+$/,'');return /[.!?]$/.test(x)?x:x+'.'}
    var ph=L.Photo||'',detail=/detail photograph/.test(ph),portrait=/editorial portrait/.test(ph),cam=/webcam/.test(ph);
    var open=detail?'An editorial detail photograph of ':portrait?'An editorial portrait of ':cam?'A candid photograph from the point of view of their laptop webcam, of ':'An unposed editorial photograph of ';
    var sub=L.Subject||'',view='',nf=/no face in frame/.test(sub);
    sub=sub.replace(/; no face in frame/,'').replace(/; (any window (?:looks out on|may show) .*?(?:never a skyline|soft and secondary))(,)?/,function(m0,v1,c){view=v1;return c?',':''}).replace(/\s*,\s*,/g,',');
    sub=sub.replace(/, arms loosely folded(?=, the closed laptop)/,'');
    var FM=LASTMO&&LASTMO.fr&&!detail&&!portrait?LASTMO:null;
    if(FM){var PLT={subway:'in a subway car',bus:'on a city bus',taxi:'in the back seat of a taxi',car:'in the back seat of a car',train:'on a train',platform:'on a train platform',gate:'at an airport gate, a plane parked beyond the tall windows',lounge:'in an airport lounge',plane:'in a window seat on a plane',ferry:'on a ferry',lobby:'in the building lobby',cafe:'at a café window table',street:'on a real neighborhood street with its own local character: its architecture, materials, trees and traffic; shop names and signs soft and unreadable in the background'};
      var who=(sub.match(/^.*?build/)||[sub])[0],tier=(sub.match(/in a (?:major city|mid-size second city|regional town)/)||['in a major city'])[0],tm=(sub.match(/at \d[^,;]*$/)||[''])[0];
      if(/subway|taxi/.test(FM.pl))tier='in a major city';
      var plc=PLT[FM.pl]||FM.at;if(plc!==undefined){sub=who+(plc?', '+plc:'')+', '+tier+(tm?', '+tm:'');view=''}}
    var veh=/back seat|city bus|subway car|train seat|train table|carriage|ferry/.test(sub);
    if(FM)veh=/subway|bus|taxi|car|train|plane|ferry/.test(FM.pl);
    if(/subway|taxi/.test(sub))sub=sub.replace(/in a (?:mid-size second city|regional town)(?:, the space modern and well equipped)?/,'in a major city');
    if(veh){sub=sub.replace(/(in a (?:major city|mid-size second city|regional town)(?:, the space modern and well equipped)?), .*?, (at \d)/,'$1, settled into the seat, the closed laptop on their lap, $2');view=''}
    if(sel.setting==='In transit'&&/platform|gate|subway|stairs/.test(sub))view='';
    var CITY={major:['London','Dublin','New York','Chicago','Toronto','San Francisco','Sydney','Singapore','Berlin','Amsterdam'],second:['Portland, Maine','Edinburgh','Manchester','Melbourne','Montreal','Austin','Lisbon','Copenhagen']};
    if(/neighborhood street/.test(sub)){var tr=/mid-size second city/.test(sub)?'second':/regional town/.test(sub)?null:'major';
      if(!tr){sub=sub.replace(/on a real neighborhood street with its own local character: its architecture, materials, trees and traffic; shop names and signs soft and unreadable in the background/,'on the main street of the town center, its civic buildings, brick and stone, shop names and signs soft and unreadable').replace(/along a sunlit neighborhood street on the way to the meeting, its local character in the buildings, trees and traffic; shop names and signs soft and unreadable/,'along the sunlit main street of the town center on the way to the meeting, shop names and signs soft and unreadable')}
      if(tr){var cy=keep('city',function(){return one(CITY[tr])});if(CITY[tr].indexOf(cy)<0){cy=one(CITY[tr]);R.city=cy}
        var S1='on a real neighborhood street with its own local character: its architecture, materials, trees and traffic; shop names and signs soft and unreadable in the background',S2='along a sunlit neighborhood street on the way to the meeting, its local character in the buildings, trees and traffic; shop names and signs soft and unreadable';
        sub=sub.split(S1).join('on a street in the civic center of '+cy).split(S2).join('walking through the civic center of '+cy+' on the way to the meeting').replace(/,? ?in a (?:major city|mid-size second city)/,'');
        view='';out0=true}}
    var out=[];
    out.push(open+end(sub));
    if(typeof out0!=='undefined'&&out0)out.push('The city reads through the street itself: its architecture, stone and brick, paving, trees, buses and taxis, light and weather; never a famous landmark at the center of the frame; shop names and signs stay soft and unreadable.');
    var mo=FM?[]:cl(L.Moment).filter(function(c){return !/setting tells|nothing in their hands|^at ease in their own space/.test(c)});
    if(mo.length)out.push(cap(end(mo.join(', '))));
    if(FM){var BEAT={before:'Just before the win: a held breath, focused and ready, leaning toward what comes next; the feeling is potential.',during:'In the flow: the work is so easy it is second nature, and they have forgotten where they are; the feeling is ease and quiet command.',after:'Just after the win: the release, shoulders down; the feeling is quiet pride and hope.'};
      if(FM.pair){var HER=['Black','East Asian','South Asian','Latin American','Middle Eastern','White','Southeast Asian','Indigenous','mixed-heritage'].filter(function(h){return (sel.race||'').toLowerCase().indexOf(h.toLowerCase().split(/[ -]/)[0])<0}),AG=['in their late 20s','in their mid-30s','in their 40s','in their 50s'].filter(function(a){return a.indexOf((sel.age||'').slice(0,2))<0}),co=keep('colleague',function(){return one(HER)+', '+one(AG)+', '+one(['a different build','a taller, broader build','a slighter build'])+' and '+one(['short hair','close-cropped hair','long hair tied back','natural curls','grey at the temples'])});
      out.push('Just the two of them in the moment, no one else beside them; both faces visible, '+(/screen|slide|laptop/.test(FM.g)?'both looking at the same screen':'turned toward each other')+', the story between them readable on both faces. The colleague looks clearly like a different person: '+co+', dressed in their own clothes, a different color and cut from the outfit below.')}
      out.push('The frame: '+end(FM.fr.charAt(0).toLowerCase()+FM.fr.slice(1))+' '+BEAT[FM.b]+' One frozen instant, never a sequence.');if(/under (?:one|the other|an) arm|closed against|tucked|carried|carrying|laptop at their side|by its edge/.test(FM.fr)&&!/laptop bag/.test(FM.fr))out.push('The closed laptop is carried the way people really carry one: tucked under one arm against the ribs, or held loosely by its edge at their side, partly hidden by the body, an afterthought; never held up flat, hugged to the chest or angled toward the camera like a sign.')}
    var gz=FM?[(/^(ahead|each other|inward|eyes closed|out |the |on |the screen)/.test(FM.g)?'':'on ')+FM.g]:cl(L.Gaze);if(gz.length)out.push('Eyes: '+end(gz.join(', ').replace(/^eyes /,''))+' Their eyes carry the moment.');
    if(!detail){var lf=/laugh/i.test(out.join(' '))&&keep('laugh',function(){return Math.random()<0.25});out.push(FM?(/\blaugh(s|ing)?\b|a real laugh/.test(FM.fr)?'Expression: one real laugh, already easing; only one person laughs, the other smiling quietly.':FM.b==='during'?'Expression: absorbed and at ease, the face relaxed, a trace of a smile at most.':FM.b==='before'?'Expression: anticipation you can read: nerves turning into resolve, a breath out, the start of a small, private smile.':'Expression: a small, private smile, the tension gone.'):lf?'Expression: one real laugh, set off by someone off camera, already fading; only one person laughs.':'Expression: understated and real, a small, private smile at most, never a wide grin, never two people beaming at once.')}
    out=out.map(function(o){return /^Expression: /.test(o)?o.replace(/\.$/,'; any smile is real, either subtle and private or a full, real laugh, never a posed smile aimed at the screen or the camera.'):o});
    var brand=/same hue as our brand color/.test(L.Wardrobe||''),w=(L.Wardrobe||'').replace(/\ban? (charcoal (?:wool )?trousers)/g,'$1'),piece=w.split(', worn the way')[0].split(', in quiet neutrals')[0].replace(/, the same hue as our brand color/,''),rest=(w.match(/the rest of the outfit in ([^,;]+)/)||[])[1],fit=(w.match(/; (tailored and well fitted|a relaxed, easy fit|an oversized, fashion-forward silhouette with a clean drape)/)||[])[1],neu=/in quiet neutrals/.test(w);
    var cast=(L.Cast||'').replace(/^a real person, never a model;\s*/,''),cp=cast.split('; '),marks=cp.length>1&&/barely noticeable/.test(cp[0])?cp.shift().replace(/, barely noticeable/,''):'',sty=cp.join('; ').replace(/, shown as part of their day/,', simply part of their day');
    if(detail&&/^Home/.test(sel.setting||''))piece=piece.replace(/(camel|charcoal) wool coat/,'$1 merino sweater');
    if(detail)out.push('They wear '+piece+(brand?', a quiet, muted tint of our brand color':'')+(rest?', with '+rest:'')+(sty?'; '+sty:'')+(marks?'; '+marks:'')+'.');
    else out.push('They wear '+piece+(neu?' in quiet neutrals':'')+(brand?', a quiet, muted tint of our brand color, never bright; the brand color can be a small part of the outfit, glimpsed under a darker layer, it does not need to be the whole garment':'')+(rest?', with '+rest:'')+(fit?', '+fit:'')+', in tones that belong to the room, real fabric, lived in, no logos'+(sty?'; '+sty:'')+(marks?'; '+marks+', barely noticeable':'')+'.');
    if(!detail){var cm=sub.match(/(\d+)-year-old (.+?) (man|woman|person)\b/),cbd=(sub.match(/with (an? [^;]*?build)/)||[])[1]||'';if(cm){var cg=cm[3],cpn=cg==='woman'?'her':cg==='man'?'his':'their',ca=+cm[1],cart=/^[AEIOU]/i.test(cm[2])?'an ':'a ';out.push('Cast as written: '+cart+cm[2]+' '+cg+' in '+cpn+' '+(ca<30?'late 20s':ca<40?'30s':ca<50?'40s':'50s')+(cbd?', with '+cbd:'')+'; never default to another heritage, age or build'+(/colleague|beside them|with a colleague/.test(sub+(FM?FM.fr:''))&&!/colleagues|\bteam\b|the board|clients|audience|half circle|all-hands/.test(sub+(FM?FM.fr+' '+FM.g:''))&&!(FM&&FM.pair)?'. Just the two of them in frame, no one else: the one colleague is a clearly different person ('+colleagueOf(sel)+'), softer and secondary, in their own posture, never mirroring the hero\u2019s pose or arms; engaged in the moment, reading the screen or reacting to what the hero just said, never a blank stare and never laughing along':'')+'.')}
      out.push('A real person with an ordinary, characterful face, never a model; their own true skin tone and undertones exactly as cast, never lightened or darkened, with real texture in both light and shadow; their natural hair texture.')}
    if(!detail)out.push('Any outer layer, such as a cardigan, overshirt, blazer or coat, is a darker neutral: charcoal, soft black, deep olive or dark navy.');
    var pr=FM?'':L.Prop||'';if(pr&&!/^(none|only|nothing)/.test(pr))out.push('Also in frame, secondary: '+end(pr.split('; it tells')[0]));
    var cu=FM?'':L.Cup||'';if(cu&&!/^no /.test(cu))out.push(cap(end(cu.replace(/; at most 1/,''))));
    if(!out0&&/^(In transit|Lobby|Hotel|Elevator)$/.test(sel.setting||''))out.push('The setting reads at a glance through the space itself: the seats, doors, windows and light; any sign is small, far back and soft.');
    if(view)out.push(cap(end(view.replace('never a skyline','not a skyline'))));
    var li=cl(L.Light).filter(function(c){return !/^their face turned toward it$|brightest skin|catchlight|screen adds|falls a stop darker|^a window glows behind them/.test(c)}),seen={};li=li.filter(function(c){var k=c.slice(0,24);if(seen[k])return false;seen[k]=1;return true});
    var nds=0;li=li.filter(function(c){if(/no direct sun/.test(c)){nds++;return nds<2}return true});
    li.push(detail?'the hands are the brightest thing in the frame':'their face is the brightest thing in the frame');if(!/deep, rich shadow/.test(L.Light||''))li.push('lit by accident: the light comes from somewhere real and lands on them from one side, '+(sel.light==='Soft'?'soft, with a gentle fall-off and a soft edge along the hair or shoulder':'with a small, uneven hot spot and a soft rim')+'; their face falls from a lit side to a shadow side that stays readable, never black, and no highlight blows out; the space around them a step darker, the background dimmer still; never high-key, never golden; never flat');
    if(detail)li=li.map(function(c){return c.replace(' lifts the face',' lifts the hands')});
    var hr=(function(){var m=sub.match(/at (\d+):(\d+) (a|p)\.m\./);if(!m)return 12;var h=+m[1];if(m[3]==='p'&&h<12)h+=12;return h+(+m[2])/60})(),under=/subway|underground|tunnel/.test(sub)||(FM&&/subway/.test(FM.pl));
    var lowsun=!under&&(veh||/platform|station|gate|airport|lounge|ferry/.test(sub))&&((hr>=6.5&&hr<9.5)||(hr>=16.5&&hr<19.5));
    var midday=!under&&(veh||/platform|station|gate|airport|lounge|ferry/.test(sub))&&!lowsun;
    var plat=/platform|on the station steps|top of the station steps/.test(sub)&&!veh;if(lowsun&&plat)li=['low '+(hr<12?'morning':'evening')+' sun slants across the open platform from one side, lighting the side of their face and shoulder, long shadows across the platform, the canopy and tracks behind them in shade','their face is the brightest thing in the frame'];else if(lowsun)li=[keep('trLow',function(){return one(['the overhead lights are off or dim; the only strong light is low '+(hr<12?'morning':'evening')+' sun through the window beside them, a single band of light falling across their face, shoulder and hands','low '+(hr<12?'morning':'evening')+' sun through the window across from them lights their face from the front and to one side, warm and clear, the overhead lights dim','low sun through the window behind them edges their hair and shoulders, and light bouncing off the seat and table in front of them fills their face softly'])}),'the rest of the space sits in soft shade, still readable but a few stops darker','their face is the brightest thing in the frame'];
    else if(midday)li=['bright, even midday daylight through the windows is the key light, soft but still directional, falling across their face from that side','the space around them a little darker, never flat','their face is the brightest thing in the frame'];
    else if(under)li=[keep('trUnder',function(){return one(['the white overhead lights of the car, cabin or station are the key light: one pool of light catches their face and shoulders, raking from above and to one side, while the rest of the space falls off into soft shade','the bright light of the station platform beyond the window or open doors lights their face from the side, the inside of the car a stop darker','a lit panel or light strip just beside them lights the near side of their face, clean and white, the rest of the space falling off into soft shade'])}),'their face is the brightest thing in the frame'];
    if(out0||/main street of the town/.test(sub)){var SL={dusk:['the last daylight fading over the street, the street lamps and shop windows just coming on; the warm light of a shop window beside them falls across the near side of their faces, the far side in cool blue dusk','a street lamp just above and to one side has come on, a soft pool of warm light on their faces and shoulders, the street behind them in blue dusk','the bright window of a café beside them lights them from the side, warm on their faces, the street beyond in cool dusk'],
      low:['the low sun sits behind them and to one side, a warm rim of light along their hair and shoulders and catching the near side of each face, the street behind them in soft shade','they face into the low sun from a three-quarter angle, warm light across their faces and fronts, long shadows falling behind them down the street','the low sun rakes along the street from one side, lighting the near side of their faces and bodies, the far side falling into soft shade','direct low sun from one side lights their faces, the shadow side filled by warm light bouncing off the pale stone and pavement, the street behind them falling into shade'],
      mid:['hard midday sun cuts across the street from one side, lighting one side of their faces and bodies with a crisp edge, the buildings beside them in deep, readable shade','a hard shaft of sun between two buildings falls across them, their faces and shoulders in full sun while the street behind them sits in deep shade','high sun from one side and above lights their faces directly, crisp shadows under the brow and chin, warm light bouncing back up off the pale pavement','dappled sun through the street trees, their faces in a clear patch of light, the rest of the street in broken light and shade']};
      var sk=hr>=17.5||hr<7?'dusk':(hr>=15.5||hr<9.5)?'low':'mid',st=keep('stLight_'+sk,function(){return one(SL[sk])});if(!(FM&&FM.pair))st=st.replace(/faces and fronts/g,'face and front').replace(/faces and bodies/g,'face and body').replace(/each face/g,'their face').replace(/their faces/g,'their face');st+='; the light lands on them first: direct, directional light on their faces, a clear difference between the lit side and the shadow side, deep but readable shadows; never flat or directionless';li=[st,'their face is the brightest thing in the frame'];out0=true}
    var look=/daylight grade/.test(L.Look||'')?'warm-neutral daylight color, the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; the skin warm and alive on every skin tone, fair skin included, warm on the lit side and warm in the shadows, never gray, pale or washed out':'natural, warm color, the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; the skin warm and alive on every skin tone, fair skin included, warm on the lit side and warm in the shadows, never gray, pale or washed out; never orange or yellow';
    if(veh||/subway|platform|station/.test(sub))look='true, neutral color, the way a camera sees white transit lighting: whites stay white, skin stays true and warm, never gray, no yellow or golden cast';if(lowsun||midday)look='natural color, warm where the sun lands, the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; the skin warm and alive on every skin tone, fair skin included, warm on the lit side and warm in the shadows, never gray, pale or washed out; never orange or yellow';
    var fr=(L.Frame||'').split('; open space on one side')[0],frc=cl(fr);
    var copy=sel.copy&&sel.copy!=='None';
    if(!frc.some(function(c){return /\d+mm/.test(c)}))frc.unshift('35mm, shot from close, waist-up');
    if(FM&&FM.at!==undefined&&!PLTK[FM.pl])frc=frc.filter(function(c){return !/seated|back of the room|across the table|head of the table|over the heads/.test(c)});if(FM&&!frc.some(function(c){return /\d+mm/.test(c)}))frc.unshift('35mm, shot from close, waist-up, the room falling softly out of focus behind them');var noLap=FM&&!/laptop|screen|tablet|deck|slide|trackpad|keyboard/.test(FM.fr+' '+FM.g);if(FM&&FM.b!=='after'&&!noLap)frc.push('their face is sharper than the laptop');
    if(FM){frc=frc.map(function(c){return out0&&/glass wall or an open doorway/.test(c)?'the street softly out of focus behind them':out0?c.replace(/,? ?(?:with|past) only a sliver of a soft, out-of-focus laptop corner, glass or chair back at the very edge of the frame/,'').replace('the room falling softly','the street falling softly'):c}).filter(function(c){return c&&(/street|platform/.test(FM.pl)||!/motion|mid-stride|lifting strand|face sharp|same light and focus falloff/.test(c))&&!(veh&&/glass wall|doorway|reflections on the glass|professional clear and sharp/.test(c))});if(veh&&!frc.some(function(c){return /eye level|angle|shoulder|foreground|sliver/.test(c)}))frc.push('from eye level, a clean frame, the depth coming from the space falling softly out of focus behind them')}
    if(sel.shot==='Wide shot')frc=frc.map(function(c){c=c.replace(', close and intimate','');return out0||/platform|street/.test(sub)?c.replace('the whole person and the room around them','the whole person and the street around them').replace('the room falling softly','the street falling softly'):c});
    if(/^(Home|Home office)$/.test(sel.setting||''))frc=frc.map(function(c){return c.replace(/,? ?past a large, very soft, out-of-focus foreground: a colleague\u2019s shoulder or back filling about a third of the frame, the person sharp beyond it/,', past only a sliver of a soft, out-of-focus chair back or glass at the very edge of the frame').replace(/,? ?over a colleague\u2019s shoulder, the colleague soft in the near foreground, the professional sharp/,', past only a sliver of a soft, out-of-focus chair back or glass at the very edge of the frame')}).filter(function(c){return !/^(the person sharp beyond it|the colleague soft in the near foreground|the professional sharp)$/.test(c)});if(!frc.some(function(c){return /\d+mm/.test(c)}))frc.unshift(sel.shot==='Wide shot'?'35mm, the whole person and the room around them':'35mm, shot from close, waist-up');
    if(FM&&FM.pair)frc=frc.filter(function(c){return !/colleague’s shoulder|over a colleague|the person sharp beyond it|the colleague soft in the near foreground|the professional sharp$/.test(c)});
    if(FM&&!frc.some(function(c){return /\d+mm/.test(c)}))frc.unshift(out0?'35mm, shot from close, waist-up':'35mm, shot from close, waist-up, the room falling softly out of focus behind them');
    if(/a wheelchair/.test(t)&&/steps|stairs|staircase|climbing|escalator/.test(out.join(' '))){out=out.map(function(o){return o.replace(/a wheelchair, simply part of their day/,'a hearing aid, simply part of their day')});t=t.replace(/a wheelchair/g,'a hearing aid')}
    if(/a wheelchair/.test(t))out=out.map(function(o){return o.replace(/,? ?mid-stride/g,', on the move').replace(/\bwalking\b/g,'moving').replace(/\bwalks\b/g,'moves').replace(/, hand swinging[^,.;]*/g,'').replace(/at a standing bar/g,'at a low counter').replace(/on a (?:tall )?stool[^,]*/g,'at a low table by the window').replace(/at a standing desk/g,'at a desk').replace(/on the edge of a desk/g,'at a desk').replace(/\b(standing|perched)\b/g,'seated in their wheelchair').replace(/sitting sideways on the chair, one arm over the back/g,'turned a little in their wheelchair').replace(/on a long bench/g,'at a long table')});
    if(/a wheelchair/.test(t))frc=frc.filter(function(c){return !/mid-stride|swinging|lifting strand|same light and focus falloff/.test(c)}).map(function(c){return c.replace(/^natural, subtle motion:.*$/,'')}).filter(Boolean);
    var must=[];var sc=L.Screen||'';if(FM)sc=/under (?:one|the other) arm|laptop closed|closed on|just closed|closed against|laptop bag/.test(FM.fr)||!/laptop|screen|deck|slide/.test(FM.fr+FM.g)?'any laptop is closed':/laptop open|open laptop|the screen|one laptop/.test(FM.fr+FM.g)?'the laptop screen faces away from the camera':/closed/.test(FM.fr)?'the laptop is closed':sc;if(noLap)sc='';if(sc)must.push(sc.replace(/, ready for a screenshot in post/,', ready for a screenshot').replace(/, never in use$/,''));
    if(noLap)must.push('their hands are free: no laptop, tablet or device in their hands');else if(/laptop/.test(t))must.push('any laptop is a real one, matte graphite with a smooth, unmarked lid, its hinge and screen intact');
    if(nf)must.push('no face in frame');
    must.push('no readable text or logos on anything in focus; any signs, numbers or brand marks in the background stay small, soft and unreadable, only hinting at a real place; every screen in frame is off or faces away, except a screen the brief asks to keep blank; no paper, notebooks, cans or bottles; the desk is clear except what the moment names'+(portrait?'; no phone in use':'; no phone in a hand')+(detail?'':'; no hand on the chin or face'));
    var rev=!detail&&!copy&&!out0&&keep('rev',function(){return Math.random()<0.12});
    var lightTxt=rev?'Light: reversed: they are the darkest shape in the frame, a near-silhouette against a bright, minimal background of daylit window, pale wall or open sky; a little light still finds the edge of the face so the expression reads; the background stays clean and simple. Natural, warm color, the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; the skin warm and alive on every skin tone, fair skin included, warm on the lit side and warm in the shadows, never gray, pale or washed out.':'Light: '+end(li.join('; '))+' '+cap(look)+'.';
    if(!detail&&!noLap&&/laptop|tablet/.test(t)&&!/wall-mounted screen is on/.test(t))frc.push('any laptop or tablet stays soft and secondary, often an out-of-focus shape at the edge of the frame, never the sharpest thing in it');
    var B=[out.join(' '),lightTxt,'Camera: '+end(frc.join(', '))+' Leave a little room around them on every side, so the frame crops cleanly to 16:9 and 4:5. Medium-format color film, fine film grain, the face sharpest, straight out of camera, no retouching. Full bleed, no border.'];
    if(copy)B.push('Copy space: the room around them falls to darker, quiet tones, deep and low in contrast, with no bright windows or lamps behind them, so white type can sit beside them; the light stays on them.');
    B.push('Must hold: '+end(must.join('; ')));
    if(portrait)B.push('Feel: a confident, settled portrait of someone good at what they do, at ease with the camera without performing for it. Warm window light sculpts the face from one side and falls off into shadow; a close, off-center composition with real room around them; honest and a little imperfect.');else B.push('Feel: candid and unposed, '+({before:'the quiet moment just before the win',during:'lost in the flow of the work',peak:'lost in the flow of the work',after:'the quiet moment just after the win'}[FM?FM.b:(R.phase||'before')]||'the quiet moment just before the win')+', as if the photographer simply happened to be there. '+(rev?'A bold, graphic shape against the light;':out0?'The city light rakes across them and picks them out;':(veh||/subway|platform|station/.test(sub))?'Motivated light rakes across them and picks them out;':'Warm window light rakes across them and falls off into shadow;')+' a close, off-center composition with real room around them; honest, warm and a little imperfect.');
    return B.join('\n')}

  /* ── lean brief for people on the Product and Slides tabs: same casting, skin, wardrobe and must-holds as the Professional tab ── */
  function colleagueOf(sel){var HER=['Black','East Asian','South Asian','Latin American','Middle Eastern','White','Southeast Asian','Indigenous','mixed-heritage'].filter(function(h){return (sel.race||'').toLowerCase().indexOf(h.toLowerCase().split(/[ -]/)[0])<0}),AG=['in their late 20s','in their mid-30s','in their 40s','in their 50s'].filter(function(a){return a.indexOf((sel.age||'').slice(0,2))<0});return keep('colleague',function(){return one(HER)+', '+one(AG)+', '+one(['a different build','a taller, broader build','a slighter build'])+' and '+one(['short hair','close-cropped hair','long hair tied back','natural curls','grey at the temples'])})}
  function leanPeople(t,sel,facet){
    var L={};t.split('\n').forEach(function(l){var m=l.match(/^([A-Z][A-Za-z ]+): ([\s\S]*)$/);if(m)L[m[1]]=m[2]});
    function cl(x){return (x||'').split('; ').map(function(c){return c.replace(/,\s*(never|not)\b[\s\S]*$/,'').trim()}).filter(function(c){return c&&!/^(never|no |not |unaware)/i.test(c)})}
    function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
    function end(x){x=x.replace(/[;,\s]+$/,'');return /[.!?]$/.test(x)?x:x+'.'}
    var sub=L.Subject||'',hands=/^the hands of/.test(sub),back=/seen from behind/.test(sub),pov=/through their own eyes/.test(sub),face=!hands&&!back&&!pov,stage=/stage/.test(sub),pair=/colleague across the table/.test(sub);
    var m=sub.match(/(\d+)-year-old (.+?) (man|woman|person)\b/),age=m?+m[1]:35,her=m?m[2]:'',g=m?m[3]:'person',bld=(sub.match(/with (an? [^;]*?build)/)||[])[1]||'';
    var out=[],ph=(L.Photo||'').replace(/^a candid editorial photograph of /,'').split(';')[0];
    out.push('An unposed editorial photograph of '+ph+'. '+cap(end(sub)));
    var mo=cl(L.Moment).filter(function(c){return !/^caught|^fully in it|mid-movement/.test(c)});if(mo.length)out.push(cap(end(mo.join(', '))));
    if(pair)out.push('Just the two of them in the moment; both faces visible, the idea landing between them. The colleague looks clearly like a different person: '+colleagueOf(sel)+', dressed in their own clothes, a different color and cut from the outfit below.');
    var gz=cl(L.Gaze);if(gz.length)out.push('Eyes: '+end(gz.join(', ')));
    if(face)out.push(stage?'Expression: engaged and sure, mid-thought, the room with them; a small, real smile at most, never a showman’s grin; any smile is real, either subtle and private or a full, real laugh, never a posed smile aimed at the screen or the camera.':'Expression: understated and real, a small, private smile at most, never a wide grin; any smile is real, either subtle and private or a full, real laugh, never a posed smile aimed at the screen or the camera.');
    var pn=g==='woman'?'her':g==='man'?'his':'their',dec='in '+pn+' '+(age<30?'late 20s':age<40?'30s':age<50?'40s':'50s');
    var art=/^[AEIOU]/i.test(her||g)?'an ':'a ',who=(her?her+' ':'')+g+' '+dec+(bld?', with '+bld:'');
    if(hands)out.push('Cast as written: the hands belong to '+art+who+'; their true skin tone and undertones, knuckle creases, fine lines and visible texture; never default to another heritage, age or build.');
    else if(back||pov)out.push('Cast as written: '+art+who+'; their true skin tone at the neck, ear and hands, their natural hair texture; never default to another heritage, age or build.');
    else out.push('Cast as written: '+art+who+'; never default to another heritage, age or build. A real person with an ordinary, characterful face, never a model; their own true skin tone and undertones exactly as cast, never lightened or darkened, with real texture in both light and shadow; their natural hair texture.');
    var w=L.Wardrobe||'',brand=/same hue as our brand color/.test(w),piece=w.split(', worn the way')[0].split(', in quiet neutrals')[0].replace(/, the same hue as our brand color/,''),rest=(w.match(/the rest of the outfit in ([^,;]+)/)||[])[1];
    var cast=(L.Cast||'').replace(/^a real person, never a model;\s*/,'').replace(/^a real person, never a model$/,'');
    if(piece)out.push('They wear '+piece+(brand?', a quiet, muted tint of our brand color, never bright; it can be a small part of the outfit under a darker layer':'')+(rest?', with '+rest:'')+', real fabric, lived in, no logos'+(cast?'; '+cast:'')+'.');
    if(face)out.push('Any outer layer, such as a cardigan, overshirt, blazer or coat, is a darker neutral: charcoal, soft black, deep olive or dark navy.');
    var li=cl(L.Light).filter(function(c){return !/falls a stop darker|true-to-life color|brightest/.test(c)});li.push(hands?'the hands are the brightest skin in the frame':back||pov?'the light lands on them and the screen':pair?'their faces are the brightest things in the frame':'their face is the brightest thing in the frame');
    li.push('the light is natural and motivated, coming from where the scene’s own light comes from, and the space around them falls off into soft shade');
    var frc=cl((L.Frame||'').split('; open space on one side')[0]);
    var must=[];if(L.Screen)must.push(L.Screen.replace(/, ready for a screenshot in post/,', ready for a screenshot'));
    if(/laptop/.test(sub+(L.Frame||'')+(L.Photo||'')))must.push('any laptop is a real one, matte graphite with a smooth, unmarked lid, its hinge and screen intact');
    must.push('no readable text or logos on anything in focus; any signs or brand marks in the background stay small, soft and unreadable; no paper, notebooks, cans or bottles; no phone in a hand'+(face?'; no hand on the chin or face':''));
    var B=[out.join(' '),'Light: '+end(li.join('; '))+' Natural, warm color, the room’s color neutral to warm-neutral, the warmth living in their skin, never golden; the skin warm and alive on every skin tone, fair skin included, warm on the lit side and warm in the shadows, never gray, pale or washed out; never orange or yellow.','Camera: '+end(frc.join(', '))+' Medium-format color film, fine film grain, straight out of camera, full bleed with no border, no retouching.'];
    if(sel.copy&&sel.copy!=='None')B.push('Copy space: the space on one side falls to darker, quiet tones, low in contrast, so white type can sit there; the light stays on them.');
    B.push('Must hold: '+end(must.join('; ')));
    B.push('Feel: candid and unposed, '+(stage?'the moment the room is with them':facet==='Product'?'the quiet moment the work comes together':'the moment the idea lands')+', as if the photographer simply happened to be there; honest, warm and a little imperfect.');
    return B.join('\n')}
  /* ── model routing: GPT Image 2.5 Flare by default; a gaze-critical moment also gets a Gemini variant ── */
  AD.modelHint=function(facet,sel){var m=LASTMO,g=(m&&m.g)||'',crit=facet==='Professional'&&sel.style!=='Portrait'&&!!g&&!/^(the screen|each other|ahead|inward|eyes closed|out |down|the lens|into the lens)/.test(g)&&/beyond|across|through|the building|the window|the water/.test(g);
    return {model:'gemini-3.1-flash-image',label:'Gemini 3.1 Flash',alt:'gpt-image-2.5-flare',altLabel:'GPT Image 2.5 Flare',why:'Gemini leads for filmic texture and real expressions; use Flare only if Gemini drops the directional light'+(crit?' (keep the eyes on '+g.replace(/,.*$/,'')+')':'')}};
  AD.buildFull=function(facet,sel){LIGHTCTX=null;var t=build(facet,sel);return /^Image: /.test(t)?t:trimLines(t)};
  AD.build=function(facet,sel){var t=AD.buildFull(facet,sel);if(/^Image: /.test(t)||AD.LEAN===false)return t;if(facet==='Professional')return leanPro(t,sel);if(facet==='Product'||(facet==='Presentation'&&/^(Stage|Across the table)$/.test(sel.layout||'')))return leanPeople(t,sel,facet);return t};
  AD.hold=function(){R={}};AD.reroll=function(){R={}};
  AD.snap=function(){return JSON.parse(JSON.stringify(R))};AD.restore=function(s){R=JSON.parse(JSON.stringify(s||{}))};
  AD.lastVars=function(){return LV.slice()};AD.varKey=function(t){return LVK[t]};
  AD.unset=function(k){delete R[k];if(k==='ramp')delete R.garment;if(k==='time'){delete R.place;delete R.pose;delete R.win}if(k==='place')delete R.pose};
  AD.PSHOTS={'Screen close-up':1,'Over the shoulder':1,'Point of view':1,'Brand graphic space':1};
  AD.LAYOUTS={'Meeting room':1,'Stage':1,'Across the table':1,'Brand graphic space':1};
  AD.GROUNDS={'Light':1,'Dark':1,'Sampled':1};
  AD.ROLES={'Marketing':1,'Sales':1,'Business development':1,'Consultants & analysts':1,'Team leader':1,'C-suite':1};
  AD.SETTINGS={};ALL.forEach(function(k){AD.SETTINGS[k]=1});
  AD.V3=true;
})();
