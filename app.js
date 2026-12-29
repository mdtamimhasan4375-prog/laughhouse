"use strict";
/* LaughHouse — comedy club, Banani, Dhaka. All data lives in this browser (localStorage). */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("lh_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("lh_"+k,JSON.stringify(v))}};
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const fmtDate=d=>new Date(d+"T19:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const uid=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}

const COMICS=[
{id:"ayesha",name:"Ayesha Rahman",img:"images/comic-ayesha.jpg",style:"Observational · Family chaos",base:4820,home:"Dhaka",bio:"Ayesha turned a decade of teaching school in Mirpur into razor-sharp material about mothers, report cards and the national sport of giving unsolicited advice. Her 2025 special 'Amma Knows Best' sold out three weekends in a row.",known:"Amma Knows Best"},
{id:"rafid",name:"Rafid Chowdhury",img:"images/comic-rafid.jpg",style:"Storytelling · Office life",base:3910,home:"Chattogram",bio:"Ex-banker Rafid tells long, winding stories about corporate meetings that somehow end with the whole room crying with laughter. Deadpan delivery, devastating callbacks.",known:"Meeting-er Por Meeting"},
{id:"nusrat",name:"Nusrat Jahan",img:"images/comic-nusrat.jpg",style:"One-liners · Dating & apps",base:5240,home:"Dhaka",bio:"Nusrat writes jokes the way sprinters run — fast, tight, no wasted motion. Her bits on dating apps, rickshaw negotiations and group-chat politics have made her the club's most rebooked act.",known:"Seen 2:47 AM"},
{id:"tanvir",name:"Tanvir Ahmed",img:"images/comic-tanvir.jpg",style:"Satire · City life",base:3180,home:"Khulna",bio:"Tanvir takes on traffic, load-shedding, wedding seasons and every committee ever formed. Warm, fearless and always one punchline ahead of the room.",known:"Jam-e Achi"},
{id:"maya",name:"Maya Sarker",img:"images/comic-maya.jpg",style:"Improv · Characters",base:4460,home:"Dhaka",bio:"Maya can become twelve people in ninety seconds — the aunty, the bus conductor, the overconfident intern. Captain of the club improv troupe and a crowd favourite with first-timers.",known:"Baro Jon Ek Maya"},
{id:"arif",name:"Arif Hossain",img:"images/comic-arif.jpg",style:"Musical comedy",base:2870,home:"Sylhet",bio:"Arif writes original parody songs on guitar about hostel food, exam halls and heartbreak at the tea stall. Bring tissues — for laughing.",known:"Hostel-er Daal"},
{id:"ruma",name:"Ruma Begum",img:"images/comic-ruma.jpg",style:"Clean comedy · Family",base:5030,home:"Narail",bio:"At 61, Ruma is proof the funniest person at any family gathering was never the loudest. Gentle, wise and quietly lethal — her matinees draw three generations at once.",known:"Nani-r Golpo"},
{id:"sabbir",name:"Sabbir Khan",img:"images/comic-sabbir.jpg",style:"Crowd work · Roasts",base:6120,home:"Dhaka",bio:"Sabbir is the club's resident roast master. Nobody in the front row is safe, everybody leaves happy. His crowd-work clips are the reason half the city knows our address.",known:"Front Row, Sabdhan!"},
{id:"tania",name:"Tania Islam",img:"images/comic-tania.jpg",style:"Workplace · Tech humour",base:2640,home:"Rajshahi",bio:"Software engineer by day, Tania debugs office life on stage: stand-up meetings, 'quick calls' that eat afternoons, and code reviews written like breakup letters.",known:"It Works on My Machine"},
{id:"imran",name:"Imran Kabir",img:"images/comic-imran.jpg",style:"Hindilish · Bollywood bits",base:4380,home:"Dhaka",bio:"Imran switches between Bangla, English and Hindi mid-sentence and lands every punchline in all three. His Bollywood-logic bits are legendary with the late-show crowd.",known:"Picture Abhi Baki Hai"}];
const comic=id=>COMICS.find(c=>c.id===id);

const SHOWS=[
{id:"amma-knows-best",title:"Amma Knows Best",format:"Stand-up Special",lang:"Bangla",price:650,age:"13+",runtime:"90 min + interval",img:"images/comic-ayesha.jpg",mc:"sabbir",lineup:["ayesha","nusrat","tanvir"],dates:["2027-01-08","2027-01-09","2027-01-22","2027-02-05"],time:"8:00 PM",rating:4.9,reviews:412,desc:"Ayesha Rahman's hit special returns for four nights only. Report cards, rishta visits, the great tiffin-box economy — and the one time Amma was actually wrong. With Nusrat Jahan and Tanvir Ahmed opening."},
{id:"front-row-roast",title:"Front Row, Sabdhan! — The Roast",format:"Roast",lang:"Bangla / English",price:750,age:"18+",runtime:"100 min, no interval",img:"images/crowd-red.jpg",mc:"maya",lineup:["sabbir","imran","tania","rafid"],dates:["2027-01-15","2027-01-29","2027-02-12","2027-03-05"],time:"9:30 PM",rating:4.8,reviews:356,desc:"Sabbir Khan leads a merciless, good-natured roast of volunteers from the front rows, office bosses and one very brave local celebrity guest each night. Adults only, thick skin recommended."},
{id:"yes-and-dhaka",title:"Yes, And… Dhaka!",format:"Improv",lang:"Bangla / English",price:500,age:"All ages",runtime:"80 min + interval",img:"images/improv-stage.jpg",mc:"maya",lineup:["maya","arif","tania","ruma"],dates:["2027-01-10","2027-01-24","2027-02-07","2027-02-21","2027-03-07"],time:"7:00 PM",rating:4.7,reviews:289,desc:"Our house improv troupe builds an entire evening from your suggestions — a rickshaw race, a wedding gone wrong, a love story in a lift. No script, no safety net, different every single night."},
{id:"nani-golpo",title:"Nani-r Golpo — Family Matinee",format:"Family",lang:"Bangla",price:400,age:"All ages",runtime:"70 min, no interval",img:"images/comic-ruma.jpg",mc:"ayesha",lineup:["ruma","maya","arif"],dates:["2027-01-16","2027-01-30","2027-02-13","2027-02-27","2027-03-13"],time:"4:00 PM",rating:5.0,reviews:501,desc:"Ruma Begum's beloved clean-comedy matinee for three generations. Village tales, wedding mishaps and the world's strictest grandmother — bring the kids, bring Nani, leave with aching cheeks."},
{id:"late-show",title:"The 11 PM Late Show",format:"Late Show",lang:"English / Hindilish",price:800,age:"18+",runtime:"95 min, no interval",img:"images/mic-purple.jpg",mc:"sabbir",lineup:["imran","nusrat","sabbir","tania"],dates:["2027-01-09","2027-01-23","2027-02-06","2027-02-20","2027-03-06"],time:"11:00 PM",rating:4.8,reviews:438,desc:"Our loosest, latest, most unpredictable night. New material being tested live, surprise drop-ins, and Imran Kabir closing in three languages at once. Doors 10:30 PM, kitchen open till midnight."},
{id:"meeting-por-meeting",title:"Meeting-er Por Meeting",format:"Stand-up Special",lang:"Bangla / English",price:600,age:"13+",runtime:"85 min + interval",img:"images/comic-rafid.jpg",mc:"tanvir",lineup:["rafid","tania","ayesha"],dates:["2027-01-14","2027-01-28","2027-02-11","2027-02-25"],time:"8:00 PM",rating:4.6,reviews:204,desc:"Rafid Chowdhury's corporate survival guide: the meeting that could have been a message, the boss who says 'quick sync', and performance reviews written in riddles. Office teams get group rates."},
{id:"seen-247",title:"Seen 2:47 AM",format:"Stand-up Special",lang:"Bangla / English",price:650,age:"16+",runtime:"80 min + interval",img:"images/comic-nusrat.jpg",mc:"maya",lineup:["nusrat","maya","arif"],dates:["2027-01-21","2027-02-04","2027-02-18","2027-03-04"],time:"8:30 PM",rating:4.9,reviews:377,desc:"Nusrat Jahan on dating apps, situationships, and the blue ticks that ended a thousand romances. Her fastest hour yet — one-liners at machine-gun pace."},
{id:"hostel-daal",title:"Hostel-er Daal — Musical Comedy",format:"Musical",lang:"Bangla",price:550,age:"All ages",runtime:"75 min + interval",img:"images/guitar-stage.jpg",mc:"ruma",lineup:["arif","ruma","imran"],dates:["2027-01-17","2027-01-31","2027-02-14","2027-02-28"],time:"7:30 PM",rating:4.7,reviews:231,desc:"Arif Hossain sings original parody songs about hostel food, exam-week panic and tea-stall heartbreak, with Ruma Begum stealing scenes between numbers. Sing along if you dare."},
{id:"jam-e-achi",title:"Jam-e Achi — City Satire Night",format:"Stand-up Special",lang:"Bangla",price:600,age:"13+",runtime:"85 min + interval",img:"images/neon-street.jpg",mc:"sabbir",lineup:["tanvir","rafid","nusrat"],dates:["2027-02-03","2027-02-17","2027-03-03","2027-03-17"],time:"8:00 PM",rating:4.6,reviews:198,desc:"Tanvir Ahmed takes on Dhaka itself: the traffic, the footpaths, the wedding-season gridlock and the mysterious committee behind everything. A love letter written in punchlines."},
{id:"picture-abhi",title:"Picture Abhi Baki Hai",format:"Stand-up Special",lang:"Hindilish",price:700,age:"13+",runtime:"90 min + interval",img:"images/performer-green.jpg",mc:"maya",lineup:["imran","sabbir","ayesha"],dates:["2027-02-10","2027-02-24","2027-03-10","2027-03-24"],time:"8:30 PM",rating:4.8,reviews:322,desc:"Imran Kabir's trilingual hour on Bollywood logic, filmi parents and why every problem in a Hindi film is solved by a song in Switzerland. Bangla, English and Hindi — often in the same sentence."},
{id:"new-material",title:"New Jokes, Who Dis?",format:"Open Mic",lang:"Bangla / English",price:300,age:"16+",runtime:"110 min + interval",img:"images/hero-mic.jpg",mc:"tania",lineup:["tania","arif","maya","sabbir"],dates:["2027-01-12","2027-01-26","2027-02-09","2027-02-23","2027-03-09","2027-03-23"],time:"7:30 PM",rating:4.5,reviews:167,desc:"Twelve brave new comics, five minutes each, one very supportive room. Our famous open-mic night where tomorrow's headliners are born — sign up on the Open Mic page to take the mic yourself."},
{id:"valentine-roast",title:"Love & Other Disasters",format:"Special Event",lang:"Bangla / English",price:950,age:"18+",runtime:"100 min + interval",img:"images/friends-table-laugh.jpg",mc:"sabbir",lineup:["nusrat","imran","ayesha","sabbir"],dates:["2027-02-13","2027-02-14"],time:"9:00 PM",rating:4.9,reviews:289,desc:"Our Valentine's weekend spectacular: dating disasters, married-life confessions and a couples' roast segment. Includes a welcome mocktail for every guest and a photo corner in the lounge."}];
const show=id=>SHOWS.find(s=>s.id===id);

const MENU=[
{id:"burger",name:"Punchline Beef Burger",cat:"Mains",price:520,img:"images/burger-close.jpg",desc:"Smashed beef patty, cheddar, house sauce, brioche bun."},
{id:"burger-fries",name:"Headliner Burger & Fries",cat:"Mains",price:640,img:"images/burger-fries.jpg",desc:"Double patty, crispy fries, garlic aioli on a wooden board."},
{id:"wraps",name:"Callback Chicken Wraps",cat:"Mains",price:420,img:"images/wraps.jpg",desc:"Char-grilled chicken, slaw and lime in soft tortillas."},
{id:"thali",name:"Banani Sharing Thali",cat:"Mains",price:890,img:"images/thali.jpg",desc:"Curries, naan and kebab built for the whole table."},
{id:"pizza",name:"Brick-Wall Pizza",cat:"Mains",price:580,img:"images/pizza.jpg",desc:"Wood-fired base, mozzarella, peppers, chilli oil."},
{id:"fries",name:"Encore Fries",cat:"Snacks",price:220,img:"images/fries.jpg",desc:"Golden fries with smoked paprika salt."},
{id:"noodles",name:"Late-Show Noodle Soup",cat:"Snacks",price:360,img:"images/noodle-soup.jpg",desc:"Prawn noodle soup with herbs — kitchen till midnight."},
{id:"salad",name:"Green Room Salad",cat:"Snacks",price:300,img:"images/salad-bowl.jpg",desc:"Crunchy greens, grains and citrus dressing."},
{id:"mocktails",name:"Rainbow Mocktail Flight",cat:"Drinks",price:380,img:"images/mocktails.jpg",desc:"Four mini layered mocktails to share (or not)."},
{id:"citrus",name:"Acid-Yellow Citrus Cooler",cat:"Drinks",price:240,img:"images/citrus-cooler.jpg",desc:"Orange, soda and mint over crushed ice."},
{id:"lemon",name:"Spotlight Lemon Cooler",cat:"Drinks",price:220,img:"images/lemon-cooler.jpg",desc:"Lemon, tonic-style fizz and a twist of peel."},
{id:"juice",name:"Fresh Orange Juice",cat:"Drinks",price:200,img:"images/orange-juice.jpg",desc:"Squeezed to order, no added sugar."},
{id:"coffee",name:"Backstage Cappuccino",cat:"Drinks",price:180,img:"images/coffee.jpg",desc:"Double shot with steamed-milk art."},
{id:"brownie",name:"Mic-Drop Brownie",cat:"Desserts",price:260,img:"images/brownie.jpg",desc:"Warm chocolate brownie with raspberries."}];
const menuItem=id=>MENU.find(m=>m.id===id);

const CLASSES=[
{id:"standup-foundations",title:"Stand-Up Foundations",img:"images/workshop-sticky.jpg",teacher:"ayesha",weeks:"6 weeks · Sat 11 AM",price:6500,seats:16,taken:11,level:"Beginner",desc:"Find your voice, build a tight five minutes, and perform it on our stage at the graduation showcase. Joke structure, persona, and surviving your first silence."},
{id:"improv-101",title:"Improv 101: Yes, And",img:"images/improv-rehearsal.jpg",teacher:"maya",weeks:"8 weeks · Sun 4 PM",price:7500,seats:18,taken:13,level:"Beginner",desc:"Listening, agreement and building scenes from nothing. The most fun you can legally have on a Sunday — ends with a live show for friends and family."},
{id:"tight-five",title:"Tight Five: Advanced Writing",img:"images/workshop-laugh.jpg",teacher:"nusrat",weeks:"4 weeks · Wed 7 PM",price:5500,seats:12,taken:8,level:"Intermediate",desc:"For comics with stage time who want a bulletproof five minutes. Editing, tags, callbacks and killing your darlings with Nusrat Jahan."},
{id:"crowd-work",title:"Crowd Work & Hosting",img:"images/crowd-blue.jpg",teacher:"sabbir",weeks:"3 weeks · Thu 7 PM",price:4800,seats:14,taken:9,level:"Intermediate",desc:"MC skills, reading a room, and turning front-row strangers into the best part of the show — without ever being cruel. Taught by our roast master."},
{id:"musical-comedy",title:"Musical Comedy Lab",img:"images/drums-stage.jpg",teacher:"arif",weeks:"5 weeks · Fri 5 PM",price:6000,seats:12,taken:5,level:"All levels",desc:"Write parody songs that actually scan. Melody, rhyme, timing and performing with an instrument — bring a guitar or borrow ours."},
{id:"clean-comedy",title:"Clean Comedy & Storytelling",img:"images/workshop-group.jpg",teacher:"ruma",weeks:"4 weeks · Sat 3 PM",price:4500,seats:16,taken:7,level:"Beginner",desc:"Warm, family-friendly storytelling with Ruma Begum. Turn life experience into material every generation can enjoy."}];

const TIERS=[
{id:"regular",name:"Regular",price:990,off:10,perks:["10% off every ticket","Priority booking window (48h)","Free open-mic entry for you","Birthday-week free ticket"]},
{id:"frontrow",name:"Front Row",price:1990,off:15,perks:["15% off every ticket","Priority booking window (72h)","One guest pass every month","Free welcome mocktail each visit","Members-only new-material nights"]},
{id:"headliner",name:"Headliner",price:3490,off:20,perks:["20% off every ticket","First access to specials & roasts","Two guest passes every month","Free welcome mocktail + snack each visit","Backstage meet-and-greet invites","Free class workshop seat each quarter"]}];

const SEED_REVIEWS={
"amma-knows-best":[{name:"Farhana K.",stars:5,text:"I took my mother. She laughed, then denied everything on the rickshaw home. Perfect night.",date:"2026-12-18"},{name:"Rashed M.",stars:5,text:"Ayesha's timing is unreal. The tiffin-box bit had our whole table in tears.",date:"2026-12-20"}],
"front-row-roast":[{name:"Imtiaz R.",stars:5,text:"Got roasted for my haircut. Worth every taka. Sabbir is kind even when he's lethal.",date:"2026-12-12"}],
"yes-and-dhaka":[{name:"Sharmin A.",stars:4,text:"Our suggestion became a wedding in a lift. I still don't know how Maya did it.",date:"2026-12-15"}],
"nani-golpo":[{name:"Tanisha B.",stars:5,text:"Three generations, one table, nobody on their phone. Ruma apa is a treasure.",date:"2026-12-19"}],
"late-show":[{name:"Arman S.",stars:5,text:"Imran closed in three languages and the room lost it. Best late night in Banani.",date:"2026-12-21"}],
"valentine-roast":[{name:"Priya & Dev",stars:5,text:"We volunteered for the couples segment. Still married. Highly recommend.",date:"2026-02-15"}]};
const seedReviews=id=>SEED_REVIEWS[id]||[{name:"Club regular",stars:5,text:"Sharp writing, warm room, and the kitchen alone is worth the trip.",date:"2026-12-10"}];

/* seating */
const ZONES=[
{id:"front",name:"Front Tables",mult:1.6,units:8,per:4,prefix:"FT",note:"Cabaret tables right by the stage. In the splash zone for crowd work."},
{id:"booth",name:"Booths",mult:1.4,units:6,per:4,prefix:"B",note:"Padded booths along the brick wall — cosy, private, great sightlines."},
{id:"ga",name:"General Admission",mult:1.0,units:10,per:4,prefix:"GA",note:"Classic club rows in the middle of the room."},
{id:"balcony",name:"Balcony",mult:0.75,units:6,per:4,prefix:"BAL",note:"Raised balcony with a full view of stage and room."}];
const zonePrice=(s,z)=>Math.round(s.price*z.mult/10)*10;
function hashStr(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seatSold(showId,date,seatId){
  const booked=store.get("bookings",[]).some(b=>b.status==="confirmed"&&b.showId===showId&&b.date===date&&b.seats.includes(seatId));
  if(booked)return true;
  return hashStr(showId+date+seatId)%100<26;
}
function seatsLeft(showId,date){
  let left=0;for(const z of ZONES)for(let u=1;u<=z.units;u++)for(let s=1;s<=z.per;s++)if(!seatSold(showId,date,z.prefix+u+"-"+s))left++;
  return left;
}
const capacity=ZONES.reduce((a,z)=>a+z.units*z.per,0);

/* auth */
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+"::"+pw);
  if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
  let h1=0xdeadbeef,h2=0x41c6ce57;const s=salt+"::"+pw;
  for(let r=0;r<5000;r++)for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0");
}
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const me=()=>{const s=session();return s?users().find(u=>u.email===s.email)||null:null};
const membership=()=>store.get("membership",null);
const memberOff=()=>{const m=membership();if(!m)return 0;const t=TIERS.find(x=>x.id===m.tier);return t?t.off:0};

function stars(n){return '<span class="stars">'+"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n))+"</span>"}
function saveBtn(id){const on=store.get("saved",[]).includes(id);return `<button class="savebtn ${on?"on":""}" data-act="save" data-id="${id}" aria-label="Save show" title="Save show">${on?"♥":"♡"}</button>`}
function showCard(s,layout){
  const d=s.dates[0],left=seatsLeft(s.id,d);
  return `<article class="stub">${saveBtn(s.id)}<img src="${s.img}" alt="${esc(s.title)} at LaughHouse">
  <div class="body"><div class="chips"><span class="chip acid">${esc(s.format)}</span><span class="chip">${esc(s.lang)}</span><span class="chip">${esc(s.age)}</span>${left<=25?'<span class="chip hot">Selling fast</span>':""}</div>
  <h3><a href="show.html?id=${s.id}" style="color:inherit;text-decoration:none">${esc(s.title)}</a></h3>
  <div class="meta"><span>📅 ${fmtDate(d)} · ${s.time}</span><span>🎤 ${s.lineup.map(i=>esc(comic(i).name.split(" ")[0])).join(", ")}</span></div>
  <p class="mut small" style="margin:0">${esc(s.desc.slice(0,118))}…</p>
  <div class="small">${stars(s.rating)} <b>${s.rating}</b> <span class="mut">(${s.reviews} reviews)</span> · <span class="${left<=25?"coral":""}"><b>${left} seats left</b></span> for ${fmtDate(d)}</div></div>
  <div class="perf"></div><div class="foot"><span class="price">${taka(s.price)}<span class="small mut"> / seat</span></span>
  <span style="margin-left:auto" class="chips"><a class="btn ghost sm" href="show.html?id=${s.id}">Details</a><a class="btn sm" href="booking.html?id=${s.id}">Book seats</a></span></div></article>`;
}
function header(page){
  const u=me();
  const links=[["index.html","Home"],["shows.html","Shows"],["comedians.html","Comedians"],["openmic.html","Open Mic"],["classes.html","Classes"],["menu.html","Menu"],["membership.html","Membership"],["about.html","About"],["faq.html","FAQ"],["contact.html","Contact"]];
  return `<div class="topbar">🎤 This week at LaughHouse, Banani — <b>New Jokes, Who Dis?</b> Tuesday 7:30 PM · <b>The 11 PM Late Show</b> Saturday · Promo <b>LAUGH10</b> saves 10%</div>
  <header class="site"><div class="wrap nav"><a class="logo" href="index.html">Laugh<span>House</span></a>
  <button class="iconbtn burger" data-act="burger" aria-label="Menu">☰ Menu</button>
  <nav class="main" id="mainnav">${links.map(l=>`<a href="${l[0]}" class="${page===l[0]?"on":""}">${l[1]}</a>`).join("")}
  ${u?`<a href="dashboard.html" class="${page==="dashboard.html"?"on":""}">My Tickets</a><button class="iconbtn" data-act="logout">Log out (${esc(u.name.split(" ")[0])})</button>`
     :`<a href="login.html" class="${page==="login.html"?"on":""}">Log in</a><a href="signup.html" class="${page==="signup.html"?"on":""}">Sign up</a>`}
  <button class="iconbtn" data-act="theme" aria-label="Toggle theme">${document.body.classList.contains("light")?"🌙 Dark":"☀️ Light"}</button>
  </nav></div><div class="bulbs"></div></header>`;
}
function footer(){
  return `<footer class="site"><div class="wrap"><div class="fgrid">
  <div><a class="logo" href="index.html">Laugh<span>House</span></a>
  <p>Dhaka's home of stand-up, improv and very good fries. House 14, Road 5, Banani, Dhaka 1213.<br>Box office: <a href="tel:+8801712345678">+880 1712-345678</a> · <a href="mailto:hello@laughhouse.club">hello@laughhouse.club</a></p>
  <p class="small">Doors open 60 minutes before showtime. Kitchen till midnight on show nights.</p></div>
  <div><h3>Visit</h3><p><a href="shows.html">All shows</a><br><a href="booking.html">Book seats</a><br><a href="menu.html">Food &amp; drinks</a><br><a href="membership.html">Membership</a><br><a href="about.html">About the club</a></p></div>
  <div><h3>Perform</h3><p><a href="openmic.html">Open mic signup</a><br><a href="classes.html">Comedy classes</a><br><a href="comedians.html">Our comedians</a><br><a href="contact.html">Private hire</a><br><a href="faq.html">House rules &amp; FAQ</a></p></div>
  <div><h3>The Sunday Punchline</h3><p class="small">One email a week: new shows, presale codes, open-mic slots. No spam, only jokes.</p>
  <form id="newsform"><label for="newsemail">Email address</label><input id="newsemail" type="email" required autocomplete="email">
  <p style="margin-top:12px"><button class="btn sm" type="submit">Join the list</button></p><p class="err" id="newserr"></p></form></div>
  </div><div class="copy">© 2027 LaughHouse Comedy Club, Banani, Dhaka. All shows, comedians and prices on this site belong to the club. Please arrive 30 minutes early — latecomers are seated at a suitable break.</div></div></footer>`;
}
function shell(page,html){$("#app").innerHTML=header(page)+"<main>"+html+"</main>"+footer();bindCommon()}
function bindCommon(){
  const nf=$("#newsform");
  if(nf)nf.addEventListener("submit",e=>{e.preventDefault();const em=$("#newsemail").value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){$("#newserr").textContent="Please enter a valid email address.";return}
    const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);
    nf.innerHTML='<p class="acid"><b>✅ You are on the list.</b> First Punchline lands this Sunday.</p>';toast("Subscribed — see you Sunday!")});
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act,id=b.dataset.id;
  if(act==="theme"){const light=document.body.classList.toggle("light");store.set("theme",light?"light":"dark");b.textContent=light?"🌙 Dark":"☀️ Light"}
  if(act==="burger")$("#mainnav").classList.toggle("open");
  if(act==="logout"){store.set("session",null);toast("Logged out. See you at the next show!");location.href="index.html"}
  if(act==="save"){let s=store.get("saved",[]);const on=s.includes(id);s=on?s.filter(x=>x!==id):[...s,id];store.set("saved",s);
    $$(`[data-act="save"][data-id="${id}"]`).forEach(x=>{x.classList.toggle("on",!on);x.textContent=!on?"♥":"♡"});
    toast(!on?"Saved to your list ♥":"Removed from saved shows");if(document.body.dataset.page==="dashboard.html")renderDashboard()}
});

/* ---------- HOME ---------- */
function renderIndex(){
  const tonight=[...SHOWS].sort((a,b)=>a.dates[0].localeCompare(b.dates[0])).slice(0,6);
  const featured=SHOWS.filter(s=>["amma-knows-best","late-show","nani-golpo"].includes(s.id));
  shell("index.html",`
  <section class="hero"><img class="bgimg" src="images/hero-mic.jpg" alt="Microphone on the LaughHouse stage"><div class="shade"></div>
  <div class="wrap"><div class="inner"><span class="kicker">Banani · Dhaka · Est. 2019</span>
  <h1>Dhaka laughs <span class="hl">here.</span></h1>
  <p>Stand-up specials, improv, roasts and family matinees in a 120-seat brick-walled club — cabaret tables, a kitchen that stays open late, and the funniest room in the city, six nights a week.</p>
  <p class="chips"><a class="btn" href="shows.html">See this week's shows</a><a class="btn ghost" href="openmic.html">Take the mic yourself</a></p>
  <div class="stats"><div><b>120</b><span>Seats a night</span></div><div><b>10</b><span>Resident comics</span></div><div><b>6</b><span>Nights a week</span></div><div><b>4.8★</b><span>Average rating</span></div></div>
  </div></div><div class="bulbs"></div></section>

  <section><div class="wrap"><h2>Coming up <span class="pink">first</span></h2>
  <p class="mut">The next six nights on our stage. Front tables go fast — when a date sells out, the next one is already on sale.</p>
  <div class="grid">${tonight.map(s=>showCard(s)).join("")}</div>
  <p style="text-align:center;margin-top:26px"><a class="btn pink" href="shows.html">Browse all 12 shows</a></p></div></section>

  <section style="background:var(--bg2)"><div class="wrap"><div class="split">
  <img src="images/club-tables.jpg" alt="Candlelit cabaret tables inside LaughHouse">
  <div><span class="kicker">The room</span><h2>Brick wall. Low lights. <span class="acid">Big laughs.</span></h2>
  <p>We built LaughHouse the way comedy clubs are meant to be built: a low ceiling, tables close enough to hear every aside, and a stage you could reach out and touch. Four seating zones — front tables, booths, general admission and balcony — so every group finds its spot.</p>
  <ul><li><b>Front tables</b> — in the crowd-work splash zone</li><li><b>Booths</b> — cosy, padded, along the brick wall</li><li><b>General admission</b> — the heart of the room</li><li><b>Balcony</b> — full view, friendliest price</li></ul>
  <p><a class="btn sm" href="about.html">Inside the club</a> <a class="btn ghost sm" href="menu.html">See the menu</a></p></div>
  </div></div></section>

  <section><div class="wrap"><h2>Headliners <span class="acid">you will love</span></h2>
  <div class="grid">${featured.map(s=>showCard(s)).join("")}</div></div></section>

  <section style="background:var(--bg2)"><div class="wrap"><h2>Meet the <span class="pink">resident comics</span></h2>
  <div class="grid">${COMICS.slice(0,4).map(c=>comicCard(c)).join("")}</div>
  <p style="text-align:center;margin-top:24px"><a class="btn ghost" href="comedians.html">All 10 comedians</a></p></div></section>

  <section><div class="wrap"><div class="split">
  <div><span class="kicker">Open mic Tuesdays</span><h2>Five minutes. One mic. <span class="acid">Your turn.</span></h2>
  <p>Every Tuesday, twelve new comics take the stage at <b>New Jokes, Who Dis?</b> — our famous open-mic night. Slots open two weeks ahead and usually fill by the weekend. First time? Our host walks you through everything backstage.</p>
  <p class="chips"><a class="btn" href="openmic.html">Sign up for a slot</a><a class="btn ghost" href="classes.html">Take a class first</a></p></div>
  <img src="images/friends-table-laugh.jpg" alt="Friends laughing at a LaughHouse table">
  </div></div></section>


  <section><div class="wrap"><h2>Club nights, <span class="pink">caught on camera</span></h2>
  <div class="grid">${[["images/women-laugh-table.jpg","Friends mid-punchline at a front table"],["images/toast-party.jpg","A birthday toast before the late show"],["images/cafe-friends.jpg","Pre-show coffee in the lounge"],["images/crowd-orange.jpg","A full room under amber lights"],["images/festival-crowd.jpg","Our summer outdoor special"],["images/arena-pink.jpg","The big-room anniversary show"]].map(x=>`<article class="stub"><img src="${x[0]}" alt="${x[1]}"><div class="body"><p class="small mut" style="margin:0">${x[1]}</p></div></article>`).join("")}</div>
  </div></section>

  <section><div class="wrap"><div class="banner"><div><h2>Members laugh for less</h2>
  <p style="margin:6px 0 0">Up to 20% off every ticket, guest passes and first access to roasts and specials — from ${taka(990)}/month.</p></div>
  <a class="btn" href="membership.html">See membership</a></div></div></section>

  <section style="background:var(--bg2)"><div class="wrap"><h2>What the room <span class="acid">says</span></h2>
  <div class="grid">
  ${[["Farhana K.","Amma Knows Best","I took my mother. She laughed, then denied everything on the rickshaw home."],
     ["Imtiaz R.","Front Row Roast","Got roasted for my haircut in front of 120 people. Worth every taka."],
     ["Tanisha B.","Nani-r Golpo","Three generations, one table, nobody on their phone. A treasure."]]
     .map(r=>`<div class="panel"><div>${stars(5)}</div><p>“${r[2]}”</p><p class="mut small"><b>${r[0]}</b> · after ${r[1]}</p></div>`).join("")}
  </div></div></section>`);
}
function comicCard(c){
  const follows=store.get("follows",[]),on=follows.includes(c.id);
  return `<article class="stub"><img class="avatar" src="${c.img}" alt="${esc(c.name)}">
  <div class="body"><h3 style="margin:0">${esc(c.name)}</h3><div class="small acid"><b>${esc(c.style)}</b></div>
  <p class="mut small" style="margin:0">${esc(c.bio.slice(0,110))}…</p>
  <div class="small mut">Known for <b style="color:var(--ink)">${esc(c.known)}</b> · ${(c.base+(on?1:0)).toLocaleString()} followers</div></div>
  <div class="perf"></div><div class="foot"><button class="btn sm ${on?"pink":""}" data-act="follow" data-id="${c.id}">${on?"Following ✓":"Follow"}</button>
  <a class="btn ghost sm" href="comedians.html#${c.id}">Profile</a></div></article>`;
}

/* ---------- SHOWS ---------- */
let showState={q:"",format:"All",lang:"All",max:1000,sort:"date",view:"grid"};
function renderShows(){
  const formats=["All",...new Set(SHOWS.map(s=>s.format))];
  const langs=["All",...new Set(SHOWS.map(s=>s.lang))];
  shell("shows.html",`<section><div class="wrap">
  <span class="kicker">Jan – Mar 2027</span><h1>All <span class="pink">shows</span></h1>
  <p class="mut" style="max-width:680px">Twelve productions across the season — specials, improv, roasts, musical comedy and our Tuesday open mic. Every ticket includes your chosen seat; food and drinks can be pre-ordered at checkout.</p>
  <div class="chips" style="margin:18px 0">${formats.map(f=>`<button class="fchip ${showState.format===f?"on":""}" data-format="${esc(f)}">${esc(f)}</button>`).join("")}</div>
  <div class="toolbar">
    <div><label for="fq">Search shows or comedians</label><input id="fq" type="search" value="${esc(showState.q)}" autocomplete="off"></div>
    <div><label for="flang">Language</label><select id="flang">${langs.map(l=>`<option ${showState.lang===l?"selected":""}>${esc(l)}</option>`).join("")}</select></div>
    <div><label for="fmax">Max price: <b id="fmaxv">${taka(showState.max)}</b></label><input id="fmax" type="range" min="300" max="1000" step="50" value="${showState.max}"></div>
    <div><label for="fsort">Sort by</label><select id="fsort">
      <option value="date" ${showState.sort==="date"?"selected":""}>Next date</option>
      <option value="price-low" ${showState.sort==="price-low"?"selected":""}>Price: low to high</option>
      <option value="price-high" ${showState.sort==="price-high"?"selected":""}>Price: high to low</option>
      <option value="rating" ${showState.sort==="rating"?"selected":""}>Highest rated</option></select></div>
    <div style="flex:0"><label>View</label><div class="chips"><button class="fchip ${showState.view==="grid"?"on":""}" id="vgrid">▦ Grid</button><button class="fchip ${showState.view==="list"?"on":""}" id="vlist">☰ List</button></div></div>
  </div>
  <p class="mut" id="fcount"></p><div class="grid ${showState.view==="list"?"list":""}" id="showgrid"></div>
  </div></section>`);
  const draw=()=>{
    let list=SHOWS.filter(s=>{
      const q=showState.q.toLowerCase();
      const hay=(s.title+" "+s.format+" "+s.lineup.map(i=>comic(i).name).join(" ")).toLowerCase();
      return (!q||hay.includes(q))&&(showState.format==="All"||s.format===showState.format)
        &&(showState.lang==="All"||s.lang===showState.lang)&&s.price<=showState.max;
    });
    if(showState.sort==="date")list.sort((a,b)=>a.dates[0].localeCompare(b.dates[0]));
    if(showState.sort==="price-low")list.sort((a,b)=>a.price-b.price);
    if(showState.sort==="price-high")list.sort((a,b)=>b.price-a.price);
    if(showState.sort==="rating")list.sort((a,b)=>b.rating-a.rating);
    $("#fcount").textContent=list.length+" show"+(list.length===1?"":"s")+" found";
    $("#showgrid").className="grid"+(showState.view==="list"?" list":"");
    $("#showgrid").innerHTML=list.length?list.map(s=>showCard(s)).join("")
      :`<div class="panel"><h3>No shows match that mix</h3><p class="mut">Try a different format or raise the max price — or browse the full season.</p><button class="btn sm" id="freset">Reset filters</button></div>`;
    const r=$("#freset");if(r)r.onclick=()=>{showState={q:"",format:"All",lang:"All",max:1000,sort:"date",view:showState.view};renderShows()};
  };
  draw();
  $("#fq").addEventListener("input",e=>{showState.q=e.target.value;draw()});
  $("#flang").addEventListener("change",e=>{showState.lang=e.target.value;draw()});
  $("#fmax").addEventListener("input",e=>{showState.max=+e.target.value;$("#fmaxv").textContent=taka(showState.max);draw()});
  $("#fsort").addEventListener("change",e=>{showState.sort=e.target.value;draw()});
  $$("[data-format]").forEach(b=>b.onclick=()=>{showState.format=b.dataset.format;renderShows()});
  $("#vgrid").onclick=()=>{showState.view="grid";renderShows()};
  $("#vlist").onclick=()=>{showState.view="list";renderShows()};
}

/* ---------- SHOW DETAIL ---------- */
function renderShow(){
  const id=new URLSearchParams(location.search).get("id")||SHOWS[0].id;
  const s=show(id)||SHOWS[0];
  const mine=store.get("reviews",[]).filter(r=>r.showId===s.id);
  const all=[...mine,...seedReviews(s.id)];
  const avg=all.reduce((a,r)=>a+r.stars,0)/all.length;
  const similar=SHOWS.filter(x=>x.id!==s.id&&(x.format===s.format||x.lineup.some(i=>s.lineup.includes(i)))).slice(0,3);
  const u=me();
  shell("shows.html",`
  <section class="hero"><img class="bgimg" src="${s.img}" alt="${esc(s.title)}"><div class="shade"></div>
  <div class="wrap"><div class="inner"><span class="kicker">${esc(s.format)} · ${esc(s.lang)}</span>
  <h1>${esc(s.title)}</h1><p>${esc(s.desc)}</p>
  <div class="meta" style="color:#dfe4ff"><span>🕗 ${s.time}</span><span>⏱ ${esc(s.runtime)}</span><span>🔞 Age ${esc(s.age)}</span><span>${stars(s.rating)} ${s.rating} (${s.reviews} reviews)</span></div>
  </div></div><div class="bulbs"></div></section>
  <section><div class="wrap"><div class="cols"><div>
    <h2>On the <span class="acid">lineup</span></h2>
    <div class="grid">${s.lineup.map(i=>comicCard(comic(i))).join("")}</div>
    <p class="mut" style="margin-top:16px">🎙 Hosted by <b style="color:var(--ink)">${esc(comic(s.mc).name)}</b> (MC) · Doors 60 minutes before showtime · Kitchen open before and during the interval.</p>
    <h2 style="margin-top:36px">Audience <span class="pink">reviews</span></h2>
    <p>${stars(avg)} <b>${avg.toFixed(1)}</b> <span class="mut">from ${all.length} written reviews shown here</span></p>
    <div id="revlist">${all.map(r=>`<div class="review"><div>${stars(r.stars)}</div><p style="margin:4px 0">“${esc(r.text)}”</p><p class="mut small" style="margin:0"><b>${esc(r.name)}</b> · ${fmtDate(r.date)}</p></div>`).join("")}</div>
    <div class="panel" style="margin-top:22px"><h3>Write a review</h3>
    ${u?`<form id="revform"><label for="revstars">Your rating</label>
      <select id="revstars"><option value="5">★★★★★ — Loved it</option><option value="4">★★★★☆ — Great night</option><option value="3">★★★☆☆ — Good</option><option value="2">★★☆☆☆ — Mixed</option><option value="1">★☆☆☆☆ — Not for me</option></select>
      <label for="revtext">Your review</label><textarea id="revtext" rows="3" required minlength="8"></textarea>
      <p class="err" id="reverr"></p><button class="btn sm" type="submit">Post review as ${esc(u.name)}</button></form>`
    :`<p class="mut">Log in to share your night with the room.</p><p><a class="btn sm" href="login.html">Log in</a> <a class="btn ghost sm" href="signup.html">Create account</a></p>`}
    </div>
    <h2 style="margin-top:36px">You may also <span class="acid">like</span></h2>
    <div class="grid">${similar.map(x=>showCard(x)).join("")}</div>
  </div>
  <aside class="panel sticky"><h3>Pick a date</h3>
    ${s.dates.map(d=>{const left=seatsLeft(s.id,d);return `<p style="display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed var(--line);padding-bottom:10px">
      <span><b>${fmtDate(d)}</b><br><span class="small ${left<=25?"coral":"mut"}">${left} of ${capacity} seats left</span></span>
      <a class="btn sm" href="booking.html?id=${s.id}&date=${d}">Book</a></p>`}).join("")}
    <p class="price">${taka(s.price)} <span class="small mut">general admission</span></p>
    <p class="small mut">Front tables ${taka(zonePrice(s,ZONES[0]))} · Booths ${taka(zonePrice(s,ZONES[1]))} · Balcony ${taka(zonePrice(s,ZONES[3]))}. Members save up to 20%. Promo <b>LAUGH10</b> takes another 10% off at checkout.</p>
    <p><button class="btn ghost sm" data-act="save" data-id="${s.id}" style="position:static;width:auto;height:auto">${store.get("saved",[]).includes(s.id)?"♥ Saved":"♡ Save this show"}</button></p>
    <p class="small mut">Groups of 10+ save 15% automatically at the box office — call <a href="tel:+8801712345678">+880 1712-345678</a>.</p>
  </aside></div></div></section>`);
  const rf=$("#revform");
  if(rf)rf.addEventListener("submit",e=>{e.preventDefault();
    const text=$("#revtext").value.trim();
    if(text.length<8){$("#reverr").textContent="Please write a little more (at least 8 characters).";return}
    const revs=store.get("reviews",[]);
    revs.unshift({id:uid("RV"),showId:s.id,name:u.name,email:u.email,stars:+$("#revstars").value,text,date:new Date().toISOString().slice(0,10)});
    store.set("reviews",revs);toast("Review posted — thank you!");renderShow()});
}

/* ---------- BOOKING ---------- */
let bookState={showId:null,date:null,sel:[]};
function renderBooking(){
  const q=new URLSearchParams(location.search);
  const s=show(q.get("id"))||SHOWS[0];
  if(bookState.showId!==s.id){bookState={showId:s.id,date:q.get("date")&&s.dates.includes(q.get("date"))?q.get("date"):s.dates[0],sel:[]}}
  if(q.get("date")&&s.dates.includes(q.get("date"))&&bookState.date!==q.get("date")){bookState.date=q.get("date");bookState.sel=[]}
  const draw=()=>{
    const left=seatsLeft(s.id,bookState.date);
    const total=bookState.sel.reduce((a,x)=>a+x.price,0);
    shell("shows.html",`<section><div class="wrap">
    <span class="kicker">Book seats</span><h1>${esc(s.title)}</h1>
    <p class="mut">${esc(s.format)} · ${esc(s.lang)} · Age ${esc(s.age)} · ${esc(s.runtime)} · MC ${esc(comic(s.mc).name)}</p>
    <div class="toolbar"><div><label for="bshow">Show</label><select id="bshow">${SHOWS.map(x=>`<option value="${x.id}" ${x.id===s.id?"selected":""}>${esc(x.title)}</option>`).join("")}</select></div>
    <div><label for="bdate">Date</label><select id="bdate">${s.dates.map(d=>`<option value="${d}" ${d===bookState.date?"selected":""}>${fmtDate(d)} · ${s.time}</option>`).join("")}</select></div>
    <div style="flex:0"><label>Availability</label><p style="margin:0"><b class="${left<=25?"coral":"acid"}">${left} seats left</b> <span class="mut">of ${capacity}</span></p></div></div>
    <div class="cols"><div class="panel">
      <div class="stagebar">★ Stage ★</div>
      <p class="legend"><span><span class="sw"></span>Available</span><span><span class="sw sel"></span>Your pick</span><span><span class="sw sold"></span>Sold</span></p>
      ${ZONES.map(z=>`<div class="zone"><h3>${z.name} <span class="chip acid">${taka(zonePrice(s,z))} / seat</span></h3>
        <p class="mut small" style="margin:0 0 10px">${z.note}</p>
        <div class="tables">${Array.from({length:z.units},(_,u)=>`<div class="tableunit"><div class="tname">${z.id==="ga"?"Row":z.id==="balcony"?"Balcony row":z.id==="booth"?"Booth":"Table"} ${z.prefix}${u+1}</div>
          <div class="seats">${Array.from({length:z.per},(_,n)=>{const seatId=z.prefix+(u+1)+"-"+(n+1);
            const sold=seatSold(s.id,bookState.date,seatId),sel=bookState.sel.some(x=>x.seat===seatId);
            return `<button class="seat ${sold?"sold":sel?"sel":""}" data-seat="${seatId}" data-zone="${z.id}" ${sold?"disabled":""} aria-label="Seat ${seatId}${sold?", sold":""}">${n+1}</button>`}).join("")}
          </div></div>`).join("")}</div></div>`).join("")}
    </div>
    <aside class="panel sticky"><h3>Your seats</h3>
      ${bookState.sel.length?`<table>${bookState.sel.map(x=>`<tr><td><b>${x.seat}</b><br><span class="small mut">${esc(ZONES.find(z=>z.id===x.zone).name)}</span></td><td style="text-align:right">${taka(x.price)}</td><td><button class="iconbtn" data-remove="${x.seat}" aria-label="Remove seat ${x.seat}">✕</button></td></tr>`).join("")}
      <tr><td class="total">Subtotal</td><td class="total" style="text-align:right">${taka(total)}</td><td></td></tr></table>
      <p class="small mut">Seats are held for you through checkout. Promo <b>LAUGH10</b> and member discounts apply on the next step, where you can also pre-order food and drinks.</p>
      <p><button class="btn" id="toCheckout" style="width:100%">Continue to checkout →</button></p>
      <p><button class="btn ghost sm" id="clearSel" style="width:100%">Clear selection</button></p>`
      :`<p class="mut">Tap any available seat on the map. Tables and booths seat four — book a whole table for your group, or mix zones.</p>
      <img src="images/brick-wall.jpg" alt="Exposed brick wall inside LaughHouse" style="border-radius:12px;margin-top:10px">`}
      <p class="small mut" style="margin-top:14px">Need step-free seating or a group of 10+? Call the box office on <a href="tel:+8801712345678">+880 1712-345678</a> and we will sort the best table in the house.</p>
    </aside></div></div></section>`);
    $("#bshow").onchange=e=>{bookState={showId:e.target.value,date:null,sel:[]};location.href="booking.html?id="+e.target.value};
    $("#bdate").onchange=e=>{bookState.date=e.target.value;bookState.sel=[];draw()};
    $$("[data-seat]").forEach(b=>b.onclick=()=>{
      const seat=b.dataset.seat,zone=ZONES.find(z=>z.id===b.dataset.zone);
      const i=bookState.sel.findIndex(x=>x.seat===seat);
      if(i>=0)bookState.sel.splice(i,1);
      else{if(bookState.sel.length>=12){toast("Maximum 12 seats per online booking — call us for larger groups.");return}
        bookState.sel.push({seat,zone:zone.id,price:zonePrice(s,zone)})}
      draw()});
    $$("[data-remove]").forEach(b=>b.onclick=()=>{bookState.sel=bookState.sel.filter(x=>x.seat!==b.dataset.remove);draw()});
    const tc=$("#toCheckout");
    if(tc)tc.onclick=()=>{store.set("hold",{showId:s.id,date:bookState.date,time:s.time,seats:bookState.sel,heldAt:Date.now()});location.href="checkout.html"};
    const cs=$("#clearSel");if(cs)cs.onclick=()=>{bookState.sel=[];draw()};
  };
  draw();
}

/* ---------- CHECKOUT ---------- */
let payMethod="bkash";
function renderCheckout(){
  const hold=store.get("hold",null);
  const preorder=store.get("preorder",{});
  const preItems=Object.entries(preorder).filter(([,q])=>q>0);
  if((!hold||!hold.seats.length)&&!preItems.length){
    shell("shows.html",`<section><div class="wrap"><div class="panel" style="max-width:640px;margin:30px auto;text-align:center">
    <h1>Nothing held <span class="pink">yet</span></h1><p class="mut">Pick a show and choose your seats first — they will be held here while you check out. You can also pre-order food and drinks from the menu.</p>
    <p><a class="btn" href="shows.html">Browse shows</a> <a class="btn ghost" href="menu.html">See the menu</a></p></div></div></section>`);return;
  }
  const s=hold?show(hold.showId):null;
  const u=me();
  const addons=["burger-fries","mocktails","fries","brownie","citrus","wraps"].map(menuItem);
  const draw=(promoApplied)=>{
    const seatTotal=hold?hold.seats.reduce((a,x)=>a+x.price,0):0;
    const foodTotal=preItems.reduce((a,[id,q])=>a+menuItem(id).price*q,0)
      +addons.reduce((a,m)=>{const el=$("#addon-"+m.id);return a+(el&&el.checked?m.price:0)},0);
    const sub=seatTotal+foodTotal;
    const promoOff=promoApplied?Math.round(sub*0.10):0;
    const memOff=Math.round((sub-promoOff)*memberOff()/100);
    const total=sub-promoOff-memOff;
    const sum=$("#summary");if(!sum)return;
    sum.innerHTML=`<table>
      ${hold?`<tr><td><b>${esc(s.title)}</b><br><span class="small mut">${fmtDate(hold.date)} · ${hold.time}<br>Seats: ${hold.seats.map(x=>x.seat).join(", ")}</span></td><td style="text-align:right">${taka(seatTotal)}</td></tr>`:""}
      ${preItems.map(([id,q])=>`<tr><td>${esc(menuItem(id).name)} × ${q}<br><span class="small mut">Pre-order — served at your table</span></td><td style="text-align:right">${taka(menuItem(id).price*q)}</td></tr>`).join("")}
      ${addons.filter(m=>{const el=$("#addon-"+m.id);return el&&el.checked}).map(m=>`<tr><td>${esc(m.name)} × 1</td><td style="text-align:right">${taka(m.price)}</td></tr>`).join("")}
      <tr><td>Subtotal</td><td style="text-align:right">${taka(sub)}</td></tr>
      ${promoOff?`<tr><td class="acid">Promo LAUGH10 (−10%)</td><td style="text-align:right" class="acid">−${taka(promoOff)}</td></tr>`:""}
      ${memOff?`<tr><td class="acid">Member discount (−${memberOff()}%)</td><td style="text-align:right" class="acid">−${taka(memOff)}</td></tr>`:""}
      <tr><td class="total">Total due</td><td class="total" style="text-align:right">${taka(total)}</td></tr></table>`;
    return {seatTotal,foodTotal,sub,promoOff,memOff,total};
  };
  shell("shows.html",`<section><div class="wrap"><span class="kicker">Checkout</span><h1>Almost <span class="acid">laughing</span></h1>
  <div class="cols"><div>
  <form id="coform" novalidate>
    <div class="panel"><h3>1 · Your details</h3><div class="row">
      <div><label for="coname">Full name</label><input id="coname" required autocomplete="name" value="${u?esc(u.name):""}"></div>
      <div><label for="cophone">Mobile number</label><input id="cophone" required autocomplete="tel" value="${u?esc(u.phone||""):""}"></div></div>
      <label for="coemail">Email for your e-ticket</label><input id="coemail" type="email" required autocomplete="email" value="${u?esc(u.email):""}">
      <p class="err" id="coerr1"></p></div>
    <div class="panel" style="margin-top:20px"><h3>2 · Food &amp; drink pre-order <span class="mut small">(optional, served at your table)</span></h3>
      ${addons.map(m=>`<label style="display:flex;gap:12px;align-items:center;font-weight:600;border-bottom:1px dashed var(--line);padding:10px 0;margin:0">
        <input type="checkbox" id="addon-${m.id}" style="width:auto"> <img src="${m.img}" alt="" style="width:54px;height:40px;object-fit:cover;border-radius:8px">
        <span style="flex:1">${esc(m.name)}<br><span class="small mut">${esc(m.desc)}</span></span><b>${taka(m.price)}</b></label>`).join("")}
      <p class="small mut">Want the full menu? <a href="menu.html">Add items from the menu page</a> and they will appear here.</p></div>
    <div class="panel" style="margin-top:20px"><h3>3 · Promo code</h3>
      <div style="display:flex;gap:10px"><input id="promo" autocomplete="off" aria-label="Promo code"><button class="btn sm" type="button" id="applyPromo">Apply</button></div>
      <p class="small mut">Hint from the top of the page: <b>LAUGH10</b> saves 10%.</p><p class="err" id="promoerr"></p></div>
    <div class="panel" style="margin-top:20px"><h3>4 · Payment</h3>
      <div class="paytabs">${[["bkash","bKash"],["nagad","Nagad"],["card","Card"]].map(p=>`<button type="button" data-pay="${p[0]}" class="${payMethod===p[0]?"on":""}">${p[1]}</button>`).join("")}</div>
      <div id="payfields"></div><p class="err" id="coerr2"></p>
      <p style="margin-top:18px"><button class="btn pink" type="submit" style="width:100%">${hold?"Pay &amp; confirm booking":"Pay &amp; confirm pre-order"}</button></p>
      <p class="small mut">Free date change up to 48 hours before showtime from your dashboard. Tickets are transferable — just share the booking reference.</p></div>
  </form></div>
  <aside class="panel sticky"><h3>Order summary</h3><div id="summary"></div>
  ${hold?`<img src="${s.img}" alt="" style="border-radius:12px;margin-top:14px">`:`<img src="images/mocktails.jpg" alt="" style="border-radius:12px;margin-top:14px">`}
  ${memberOff()?`<p class="small acid"><b>Member discount active:</b> ${memberOff()}% off applied automatically.</p>`:`<p class="small mut">Members save up to 20% on every order. <a href="membership.html">Join LaughHouse</a></p>`}
  </aside></div></div></section>`);
  let promoApplied=false;
  const payFields=()=>{
    $("#payfields").innerHTML=payMethod==="card"
      ?`<label for="cardno">Card number</label><input id="cardno" inputmode="numeric" autocomplete="cc-number" maxlength="19">
        <div class="row"><div><label for="cardexp">Expiry (MM/YY)</label><input id="cardexp" autocomplete="cc-exp" maxlength="5"></div>
        <div><label for="cardcvv">CVV</label><input id="cardcvv" inputmode="numeric" autocomplete="cc-csc" maxlength="4"></div></div>
        <label for="cardname">Name on card</label><input id="cardname" autocomplete="cc-name">`
      :`<label for="payphone">${payMethod==="bkash"?"bKash":"Nagad"} account number</label><input id="payphone" inputmode="numeric" autocomplete="tel" maxlength="11">
        <label for="paytxn">Transaction ID (after sending payment)</label><input id="paytxn" autocomplete="off">
        <p class="small mut">Send the total to our merchant number <b>01712-345678</b> (${payMethod==="bkash"?"bKash":"Nagad"}), then enter the Transaction ID from the confirmation SMS.</p>`;
  };
  payFields();draw(promoApplied);
  $$("[data-pay]").forEach(b=>b.onclick=()=>{payMethod=b.dataset.pay;$$("[data-pay]").forEach(x=>x.classList.toggle("on",x===b));payFields()});
  addons.forEach(m=>$("#addon-"+m.id).addEventListener("change",()=>draw(promoApplied)));
  $("#applyPromo").onclick=()=>{
    const code=$("#promo").value.trim().toUpperCase();
    if(code==="LAUGH10"){promoApplied=true;$("#promoerr").textContent="";toast("LAUGH10 applied — 10% off!")}
    else{promoApplied=false;$("#promoerr").textContent="That code is not valid. Check the spelling and try again."}
    draw(promoApplied)};
  $("#coform").addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#coname").value.trim(),phone=$("#cophone").value.replace(/[\s-]/g,""),email=$("#coemail").value.trim();
    const err1=$("#coerr1"),err2=$("#coerr2");err1.textContent="";err2.textContent="";
    if(name.length<3){err1.textContent="Please enter your full name.";return}
    if(!/^01[3-9]\d{8}$/.test(phone)){err1.textContent="Please enter a valid 11-digit mobile number (01XXXXXXXXX).";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err1.textContent="Please enter a valid email address for your e-ticket.";return}
    let payRef="";
    if(payMethod==="card"){
      const no=$("#cardno").value.replace(/\s/g,""),exp=$("#cardexp").value.trim(),cvv=$("#cardcvv").value.trim();
      if(!/^\d{15,16}$/.test(no)){err2.textContent="Card number must be 15–16 digits.";return}
      const m=exp.match(/^(\d{2})\/(\d{2})$/);
      if(!m||+m[1]<1||+m[1]>12||new Date(2000+ +m[2],+m[1])<new Date()){err2.textContent="Enter a valid future expiry date (MM/YY).";return}
      if(!/^\d{3,4}$/.test(cvv)){err2.textContent="CVV must be 3–4 digits.";return}
      if($("#cardname").value.trim().length<3){err2.textContent="Please enter the name on the card.";return}
      payRef="Card •••• "+no.slice(-4);
    }else{
      const pp=$("#payphone").value.replace(/[\s-]/g,""),txn=$("#paytxn").value.trim();
      if(!/^01[3-9]\d{8}$/.test(pp)){err2.textContent="Enter the 11-digit "+(payMethod==="bkash"?"bKash":"Nagad")+" number you paid from.";return}
      if(txn.length<6){err2.textContent="Enter the Transaction ID from your confirmation SMS.";return}
      payRef=(payMethod==="bkash"?"bKash":"Nagad")+" "+pp+" · Txn "+txn.toUpperCase();
    }
    const totals=draw(promoApplied);
    const food=[...preItems.map(([id,q])=>({id,q})),...addons.filter(m=>$("#addon-"+m.id).checked).map(m=>({id:m.id,q:1}))];
    const ref=uid("LH");
    const booking={ref,showId:hold?hold.showId:null,date:hold?hold.date:null,time:hold?hold.time:null,
      seats:hold?hold.seats.map(x=>x.seat):[],seatDetails:hold?hold.seats:[],food,
      name,phone,email,payMethod,payRef,subtotal:totals.sub,promoOff:totals.promoOff,memberOff:totals.memOff,
      total:totals.total,bookedAt:new Date().toISOString(),status:"confirmed"};
    const all=store.get("bookings",[]);all.unshift(booking);store.set("bookings",all);
    store.set("hold",null);store.set("preorder",{});
    shell("shows.html",`<section><div class="wrap"><div class="panel" style="max-width:680px;margin:20px auto;text-align:center">
      <div style="font-size:3rem">🎉</div><h1>You are <span class="acid">in!</span></h1>
      <p class="mut">Booking reference</p><div class="ticketref">${ref}</div>
      ${hold?`<p><b>${esc(s.title)}</b><br>${fmtDate(hold.date)} · ${hold.time} · Seats <b>${booking.seats.join(", ")}</b><br>
      <span class="mut">Doors 60 minutes early. Show this reference at the door — no printout needed.</span></p>`
      :`<p>Your food &amp; drink pre-order is confirmed. Show this reference at the bar counter.</p>`}
      ${food.length?`<p class="small mut">Pre-ordered: ${food.map(f=>esc(menuItem(f.id).name)+" × "+f.q).join(" · ")}</p>`:""}
      <p>Paid <b>${taka(totals.total)}</b> via ${esc(payRef)}<br><span class="small mut">E-ticket details saved for ${esc(email)}. Manage or cancel anytime from your dashboard.</span></p>
      <p class="chips" style="justify-content:center"><a class="btn" href="dashboard.html">View my tickets</a><a class="btn ghost" href="shows.html">More shows</a></p>
      </div></div></section>`);
    toast("Booking confirmed: "+ref);
  });
}

/* ---------- COMEDIANS ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest('[data-act="follow"]');if(!b)return;
  let f=store.get("follows",[]);const on=f.includes(b.dataset.id);
  f=on?f.filter(x=>x!==b.dataset.id):[...f,b.dataset.id];store.set("follows",f);
  toast(on?"Unfollowed "+comic(b.dataset.id).name:"Following "+comic(b.dataset.id).name+" — new dates will land in your dashboard.");
  if(document.body.dataset.page==="comedians.html")renderComedians();
  else if(document.body.dataset.page==="dashboard.html")renderDashboard();
  else b.textContent=on?"Follow":"Following ✓",b.classList.toggle("pink",!on);
});
function renderComedians(){
  const follows=store.get("follows",[]);
  shell("comedians.html",`<section><div class="wrap"><span class="kicker">Resident company</span>
  <h1>The <span class="pink">comedians</span></h1>
  <p class="mut" style="max-width:680px">Ten resident comics, ten very different ways to make a room lose it. Follow your favourites and their next dates will wait for you in your dashboard.</p>
  <div class="grid">${COMICS.map(c=>comicCard(c)).join("")}</div>
  ${COMICS.map(c=>{const upcoming=SHOWS.filter(s=>s.lineup.includes(c.id)||s.mc===c.id);
    return `<div class="panel" id="${c.id}" style="margin-top:26px"><div class="split">
    <img src="${c.img}" alt="${esc(c.name)}" style="max-height:340px">
    <div><h2 style="margin-top:0">${esc(c.name)}</h2>
    <p class="chips"><span class="chip acid">${esc(c.style)}</span><span class="chip">From ${esc(c.home)}</span><span class="chip">${(c.base+(follows.includes(c.id)?1:0)).toLocaleString()} followers</span></p>
    <p>${esc(c.bio)}</p><p class="mut">Signature show: <b style="color:var(--ink)">${esc(c.known)}</b></p>
    <h3>See ${esc(c.name.split(" ")[0])} live</h3>
    ${upcoming.length?upcoming.map(s=>`<p style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;border-bottom:1px dashed var(--line);padding-bottom:8px">
      <span><b>${esc(s.title)}</b><br><span class="small mut">${fmtDate(s.dates[0])} · ${s.time} · ${s.mc===c.id?"MC":"On the lineup"}</span></span>
      <a class="btn sm" href="booking.html?id=${s.id}">Book · ${taka(s.price)}</a></p>`).join(""):"<p class='mut'>New dates announced soon.</p>"}
    </div></div></div>`}).join("")}
  </div></section>`);
  if(location.hash){const el=$(location.hash);if(el)el.scrollIntoView()}
}

/* ---------- OPEN MIC ---------- */
const OPENMIC_NIGHTS=["2027-01-12","2027-01-26","2027-02-09","2027-02-23","2027-03-09","2027-03-23"];
const openmicTaken=(date,slot)=>hashStr("om"+date+slot)%100<38||store.get("openmic",[]).some(o=>o.date===date&&o.slot===slot);
function renderOpenMic(){
  const u=me();
  let selDate=OPENMIC_NIGHTS[0],selSlot=null;
  shell("openmic.html",`<section><div class="wrap">
  <div class="split"><div><span class="kicker">Tuesday nights</span><h1>Open mic: <span class="acid">your five minutes</span></h1>
  <p>Twelve slots, five minutes each, one warm and generous room. Whether it is your first time or your fiftieth, here is how it works:</p>
  <ol><li><b>Pick a night and a slot</b> below — slots open two weeks ahead.</li>
  <li><b>Arrive by 6:45 PM</b> and check in with our host backstage.</li>
  <li><b>Five minutes</b> on the brick-wall stage. The light at 4:30 means wrap up.</li>
  <li><b>Stay for the room</b> — performers get in free, plus one guest at half price.</li></ol>
  <p class="mut">House rules for the mic: original material only, no heckling other acts, and keep it club-clean before 9 PM. The best set each month wins a paid weekend spot.</p></div>
  <img src="images/hero-mic.jpg" alt="The open-mic microphone under the spotlight"></div>

  <h2 style="margin-top:40px">Upcoming <span class="pink">open-mic nights</span></h2>
  <div class="grid">${OPENMIC_NIGHTS.map(d=>{const taken=Array.from({length:12},(_,i)=>i+1).filter(n=>openmicTaken(d,n)).length;
    return `<article class="stub"><div class="body"><h3 style="margin:0">${fmtDate(d)}</h3>
    <div class="meta"><span>🕢 7:30 PM</span><span>🎤 12 slots</span><span>🎙 Host: Tania Islam</span></div>
    <p class="small ${12-taken<=3?"coral":"mut"}"><b>${12-taken} of 12 slots left</b></p></div>
    <div class="perf"></div><div class="foot"><span class="price">${taka(300)}<span class="small mut"> audience</span></span>
    <span style="margin-left:auto" class="chips"><a class="btn ghost sm" href="booking.html?id=new-material&date=${d}">Audience tickets</a></span></div></article>`}).join("")}</div>

  <div class="cols" style="margin-top:36px"><div class="panel"><h2 style="margin-top:0">Sign up to <span class="acid">perform</span></h2>
  <form id="omform" novalidate>
    <label for="omdate">Choose your night</label>
    <select id="omdate">${OPENMIC_NIGHTS.map(d=>`<option value="${d}">${fmtDate(d)} · 7:30 PM</option>`).join("")}</select>
    <label>Pick your slot <span class="mut small">(running order)</span></label>
    <div class="slotgrid" id="omslots"></div>
    <div class="row"><div><label for="omname">Your name</label><input id="omname" required autocomplete="name" value="${u?esc(u.name):""}"></div>
    <div><label for="omstage">Stage name (optional)</label><input id="omstage" autocomplete="off"></div></div>
    <div class="row"><div><label for="omemail">Email</label><input id="omemail" type="email" required autocomplete="email" value="${u?esc(u.email):""}"></div>
    <div><label for="omphone">Mobile</label><input id="omphone" required autocomplete="tel" value="${u?esc(u.phone||""):""}"></div></div>
    <label for="omstyle">Your style</label>
    <select id="omstyle"><option>Stand-up</option><option>Musical comedy</option><option>Characters / impressions</option><option>Storytelling</option><option>One-liners</option></select>
    <label for="omexp">Experience</label>
    <select id="omexp"><option>First time ever</option><option>Under 10 sets</option><option>10–50 sets</option><option>Regular performer</option></select>
    <p class="err" id="omerr"></p>
    <button class="btn pink" type="submit" style="width:100%">Claim my slot</button>
    <p class="small mut">We will confirm by email and SMS. Cancel anytime from your dashboard so another comic can take the slot.</p>
  </form></div>
  <aside><img src="images/audience-full.jpg" alt="A full house watching the stage" style="border-radius:16px">
  <div class="panel" style="margin-top:18px"><h3>First time?</h3>
  <p class="mut">Our <a href="classes.html">Stand-Up Foundations</a> class ends with a graduation showcase on this very stage — the friendliest first five minutes in Dhaka.</p>
  <p><a class="btn sm" href="classes.html">See classes</a></p></div></aside></div>
  </div></section>`);
  const drawSlots=()=>{
    $("#omslots").innerHTML=Array.from({length:12},(_,i)=>i+1).map(n=>{
      const taken=openmicTaken(selDate,n);
      return `<button type="button" class="slot ${taken?"taken":selSlot===n?"on":""}" data-slot="${n}" ${taken?"disabled":""}>Slot ${n}<br><span class="small">${taken?"Taken":"Open"}</span></button>`}).join("");
    $$("[data-slot]").forEach(b=>b.onclick=()=>{selSlot=+b.dataset.slot;drawSlots()});
  };
  drawSlots();
  $("#omdate").onchange=e=>{selDate=e.target.value;selSlot=null;drawSlots()};
  $("#omform").addEventListener("submit",e=>{
    e.preventDefault();const err=$("#omerr");err.textContent="";
    const name=$("#omname").value.trim(),email=$("#omemail").value.trim(),phone=$("#omphone").value.replace(/[\s-]/g,"");
    if(!selSlot){err.textContent="Please pick an open slot above.";return}
    if(name.length<3){err.textContent="Please enter your name.";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="Please enter a valid email address.";return}
    if(!/^01[3-9]\d{8}$/.test(phone)){err.textContent="Please enter a valid 11-digit mobile number.";return}
    if(openmicTaken(selDate,selSlot)){err.textContent="That slot was just taken — please pick another.";drawSlots();return}
    const entry={id:uid("OM"),date:selDate,slot:selSlot,name,stage:$("#omstage").value.trim(),email,phone,
      style:$("#omstyle").value,exp:$("#omexp").value,at:new Date().toISOString()};
    const all=store.get("openmic",[]);all.unshift(entry);store.set("openmic",all);
    shell("openmic.html",`<section><div class="wrap"><div class="panel" style="max-width:640px;margin:20px auto;text-align:center">
      <div style="font-size:3rem">🎤</div><h1>Slot <span class="acid">claimed!</span></h1>
      <p><b>${esc(entry.stage||name)}</b>, you are <b>Slot ${selSlot}</b> on <b>${fmtDate(selDate)}</b> at 7:30 PM.</p>
      <p class="mut">Arrive by 6:45 PM and check in with Tania backstage. Confirmation is on its way to ${esc(email)}. Your guest gets in at half price — book audience tickets for ${taka(300)}.</p>
      <p class="chips" style="justify-content:center"><a class="btn" href="dashboard.html">My signups</a><a class="btn ghost" href="booking.html?id=new-material&date=${selDate}">Guest tickets</a></p>
      </div></div></section>`);
    toast("Open-mic slot claimed — see you on stage!");
  });
}

/* ---------- CLASSES ---------- */
function renderClasses(){
  shell("classes.html",`<section><div class="wrap"><span class="kicker">LaughHouse School</span>
  <h1>Comedy <span class="pink">classes</span></h1>
  <p class="mut" style="max-width:700px">Learn from the comics you see on our stage. Small groups, honest feedback, and a real audience at the end of every course. All classes meet at the club in Banani.</p>
  <div class="grid">${CLASSES.map(c=>{const left=c.seats-c.taken-store.get("enrolments",[]).filter(e=>e.classId===c.id).length;
    return `<article class="stub"><img src="${c.img}" alt="${esc(c.title)}">
    <div class="body"><div class="chips"><span class="chip acid">${esc(c.level)}</span><span class="chip">${esc(c.weeks)}</span></div>
    <h3 style="margin:0">${esc(c.title)}</h3>
    <p class="mut small" style="margin:0">${esc(c.desc)}</p>
    <div class="small">With <b>${esc(comic(c.teacher).name)}</b> · <span class="${left<=4?"coral":""}"><b>${left} of ${c.seats} places left</b></span></div></div>
    <div class="perf"></div><div class="foot"><span class="price">${taka(c.price)}</span>
    <span style="margin-left:auto"><button class="btn sm" data-enrol="${c.id}" ${left<=0?"disabled":""}>${left<=0?"Class full":"Enrol now"}</button></span></div></article>`}).join("")}</div>
  <div class="split" style="margin-top:40px"><img src="images/workshop-overhead.jpg" alt="Students working together at a workshop table">
  <div><h2>How enrolment <span class="acid">works</span></h2>
  <ol><li>Reserve your place online — pay by bKash, Nagad or card.</li>
  <li>We email your welcome pack and first-session details.</li>
  <li>Graduation showcase on the main stage, friends invited.</li></ol>
  <p class="mut">Headliner members get one free workshop seat each quarter. Students get half-price show tickets for the whole course.</p>
  <p><a class="btn ghost sm" href="membership.html">Membership perks</a></p></div></div>
  </div></section>`);
  $$("[data-enrol]").forEach(b=>b.onclick=()=>enrolModal(CLASSES.find(c=>c.id===b.dataset.enrol)));
}
function enrolModal(c){
  const u=me();
  const bg=document.createElement("div");bg.className="modalbg";
  bg.innerHTML=`<div class="modal"><h2 style="margin-top:0">Enrol: ${esc(c.title)}</h2>
  <p class="mut">${esc(c.weeks)} · with ${esc(comic(c.teacher).name)} · <b style="color:var(--ink)">${taka(c.price)}</b></p>
  <form id="enrolform" novalidate>
    <label for="enname">Full name</label><input id="enname" required autocomplete="name" value="${u?esc(u.name):""}">
    <label for="enemail">Email</label><input id="enemail" type="email" required autocomplete="email" value="${u?esc(u.email):""}">
    <label for="enphone">Mobile</label><input id="enphone" required autocomplete="tel" value="${u?esc(u.phone||""):""}">
    <label for="enpay">Payment method</label>
    <select id="enpay"><option value="bkash">bKash</option><option value="nagad">Nagad</option><option value="card">Card at the club</option></select>
    <p class="err" id="enerr"></p>
    <p class="chips"><button class="btn pink" type="submit">Confirm enrolment</button>
    <button class="btn ghost" type="button" id="encancel">Cancel</button></p>
  </form></div>`;
  document.body.appendChild(bg);
  $("#encancel").onclick=()=>bg.remove();
  bg.addEventListener("click",e=>{if(e.target===bg)bg.remove()});
  $("#enrolform").addEventListener("submit",e=>{
    e.preventDefault();const err=$("#enerr");
    const name=$("#enname").value.trim(),email=$("#enemail").value.trim(),phone=$("#enphone").value.replace(/[\s-]/g,"");
    if(name.length<3){err.textContent="Please enter your full name.";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="Please enter a valid email address.";return}
    if(!/^01[3-9]\d{8}$/.test(phone)){err.textContent="Please enter a valid 11-digit mobile number.";return}
    const all=store.get("enrolments",[]);
    all.unshift({id:uid("CL"),classId:c.id,name,email,phone,pay:$("#enpay").value,price:c.price,at:new Date().toISOString()});
    store.set("enrolments",all);bg.remove();
    toast("Enrolled in "+c.title+" — welcome pack on its way to "+email);
    renderClasses();
  });
}

/* ---------- MENU ---------- */
let menuCat="All";
function renderMenu(){
  const cats=["All",...new Set(MENU.map(m=>m.cat))];
  const draw=()=>{
    const pre=store.get("preorder",{});
    const items=MENU.filter(m=>menuCat==="All"||m.cat===menuCat);
    const total=Object.entries(pre).reduce((a,[id,q])=>a+(menuItem(id)?menuItem(id).price*q:0),0);
    const count=Object.values(pre).reduce((a,q)=>a+q,0);
    shell("menu.html",`<section><div class="wrap"><span class="kicker">Kitchen &amp; bar</span>
    <h1>Food &amp; <span class="acid">drinks</span></h1>
    <p class="mut" style="max-width:700px">Order at your table, or pre-order here and we will have it ready when you sit down. Kitchen open from doors until midnight on show nights. Everything is halal; mocktails are alcohol-free.</p>
    <div class="chips" style="margin:16px 0">${cats.map(c=>`<button class="fchip ${menuCat===c?"on":""}" data-cat="${c}">${c}</button>`).join("")}</div>
    <div class="cols"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">
    ${items.map(m=>`<article class="stub"><img src="${m.img}" alt="${esc(m.name)}">
      <div class="body"><div class="chips"><span class="chip">${esc(m.cat)}</span></div>
      <h3 style="margin:0">${esc(m.name)}</h3><p class="mut small" style="margin:0">${esc(m.desc)}</p></div>
      <div class="perf"></div><div class="foot"><span class="price">${taka(m.price)}</span>
      <span style="margin-left:auto" class="qty"><button data-qty="-1" data-id="${m.id}" aria-label="Remove one ${esc(m.name)}">−</button>
      <b>${pre[m.id]||0}</b><button data-qty="1" data-id="${m.id}" aria-label="Add one ${esc(m.name)}">+</button></span></div></article>`).join("")}
    </div>
    <aside class="panel sticky"><h3>Your pre-order</h3>
    ${count?`<table>${Object.entries(pre).filter(([,q])=>q>0).map(([id,q])=>`<tr><td>${esc(menuItem(id).name)} × ${q}</td><td style="text-align:right">${taka(menuItem(id).price*q)}</td></tr>`).join("")}
      <tr><td class="total">Total</td><td class="total" style="text-align:right">${taka(total)}</td></tr></table>
      <p class="small mut">Pre-orders are served at your table during the show. Add seats first, or check out the food on its own for pickup at the bar.</p>
      <p><a class="btn" href="checkout.html" style="width:100%;text-align:center">Go to checkout</a></p>
      <p><button class="btn ghost sm" id="clearPre" style="width:100%">Clear pre-order</button></p>`
    :`<p class="mut">Nothing here yet. Tap + on anything that looks good — the Headliner Burger &amp; Fries is the room's favourite.</p>
      <img src="images/burger-fries.jpg" alt="Burger and fries on a wooden board" style="border-radius:12px">`}
    </aside></div></div></section>`);
    $$("[data-cat]").forEach(b=>b.onclick=()=>{menuCat=b.dataset.cat;draw()});
    $$("[data-qty]").forEach(b=>b.onclick=()=>{
      const pre2=store.get("preorder",{});const id=b.dataset.id;
      pre2[id]=Math.max(0,Math.min(20,(pre2[id]||0)+ +b.dataset.qty));
      if(!pre2[id])delete pre2[id];
      store.set("preorder",pre2);draw()});
    const cp=$("#clearPre");if(cp)cp.onclick=()=>{store.set("preorder",{});draw();toast("Pre-order cleared")};
  };
  draw();
}

/* ---------- MEMBERSHIP ---------- */
function renderMembership(){
  const m=membership();
  shell("membership.html",`<section><div class="wrap"><span class="kicker">LaughHouse members</span>
  <h1>Laugh more, <span class="pink">pay less</span></h1>
  <p class="mut" style="max-width:700px">Monthly membership with ticket discounts that apply automatically at checkout, guest passes and first dibs on the nights everyone wants. Cancel anytime from your dashboard.</p>
  ${m?`<div class="panel" style="border-color:var(--acid)"><h3>🎉 You are a ${esc(TIERS.find(t=>t.id===m.tier).name)} member</h3>
    <p class="mut">Member since ${fmtDate(m.since)} · ${memberOff()}% off applied at checkout · Renews ${fmtDate(m.renews)}</p>
    <p><button class="btn ghost sm" id="cancelMem">Cancel membership</button></p></div>`:""}
  <div class="grid" style="margin-top:24px">${TIERS.map(t=>`<article class="stub" ${t.id==="frontrow"?'style="border:3px solid var(--pink)"':""}>
    <div class="body"><div class="chips"><span class="chip ${t.id==="frontrow"?"pink":"acid"}">${t.off}% off tickets</span>${t.id==="frontrow"?'<span class="chip hot">Most popular</span>':""}</div>
    <h2 style="margin:0">${t.name}</h2><p class="price" style="margin:0">${taka(t.price)}<span class="small mut"> / month</span></p>
    <ul style="margin:6px 0;padding-left:20px">${t.perks.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>
    <div class="perf"></div><div class="foot"><button class="btn ${t.id==="frontrow"?"pink":""}" data-join="${t.id}" ${m&&m.tier===t.id?"disabled":""}>${m&&m.tier===t.id?"Current plan":"Join "+t.name}</button></div></article>`).join("")}</div>

  <div class="cols" style="margin-top:40px"><div class="panel"><h2 style="margin-top:0">Does it <span class="acid">pay off?</span></h2>
    <label for="calcShows">Shows you see each month: <b id="calcShowsV">2</b></label>
    <input id="calcShows" type="range" min="1" max="10" value="2">
    <label for="calcGuests">People per visit (including you): <b id="calcGuestsV">2</b></label>
    <input id="calcGuests" type="range" min="1" max="6" value="2">
    <label for="calcTicket">Average ticket price: <b id="calcTicketV">${taka(650)}</b></label>
    <input id="calcTicket" type="range" min="300" max="1000" step="50" value="650">
    <div id="calcOut" style="margin-top:16px"></div></div>
  <aside><img src="images/crowd-amber.jpg" alt="Audience with hands raised in amber light" style="border-radius:16px">
    <div class="panel" style="margin-top:18px"><h3>Members say</h3>
    <p>“Front Row paid for itself by the second Saturday. The guest passes make me look very generous.”</p>
    <p class="mut small"><b>Shakil H.</b> · member since 2024</p></div></aside></div>
  </div></section>`);
  const calc=()=>{
    const shows=+$("#calcShows").value,guests=+$("#calcGuests").value,ticket=+$("#calcTicket").value;
    $("#calcShowsV").textContent=shows;$("#calcGuestsV").textContent=guests;$("#calcTicketV").textContent=taka(ticket);
    const spend=shows*guests*ticket;
    $("#calcOut").innerHTML=`<p class="mut">You spend about <b style="color:var(--ink)">${taka(spend)}/month</b> on tickets.</p>
    <table>${TIERS.map(t=>{const save=Math.round(spend*t.off/100);const net=save-t.price;
      return `<tr><td><b>${t.name}</b></td><td>saves ${taka(save)}</td><td class="${net>=0?"acid":"coral"}"><b>${net>=0?"+"+taka(net):"−"+taka(-net)} / month</b></td></tr>`}).join("")}</table>
    <p class="small mut">Before counting guest passes, free mocktails and presale access.</p>`;
  };
  ["calcShows","calcGuests","calcTicket"].forEach(id=>$("#"+id).addEventListener("input",calc));calc();
  const cm=$("#cancelMem");if(cm)cm.onclick=()=>{store.set("membership",null);toast("Membership cancelled. You are welcome back anytime.");renderMembership()};
  $$("[data-join]").forEach(b=>b.onclick=()=>joinModal(TIERS.find(t=>t.id===b.dataset.join)));
}
function joinModal(t){
  const u=me();
  const bg=document.createElement("div");bg.className="modalbg";
  bg.innerHTML=`<div class="modal"><h2 style="margin-top:0">Join ${t.name}</h2>
  <p class="mut">${taka(t.price)}/month · ${t.off}% off every ticket · cancel anytime.</p>
  <form id="joinform" novalidate>
    <label for="jnname">Full name</label><input id="jnname" required autocomplete="name" value="${u?esc(u.name):""}">
    <label for="jnemail">Email</label><input id="jnemail" type="email" required autocomplete="email" value="${u?esc(u.email):""}">
    <label for="jnphone">Mobile</label><input id="jnphone" required autocomplete="tel" value="${u?esc(u.phone||""):""}">
    <label for="jnpay">Payment method</label>
    <select id="jnpay"><option value="bkash">bKash</option><option value="nagad">Nagad</option><option value="card">Card</option></select>
    <p class="err" id="jnerr"></p>
    <p class="chips"><button class="btn pink" type="submit">Start membership</button>
    <button class="btn ghost" type="button" id="jncancel">Cancel</button></p>
  </form></div>`;
  document.body.appendChild(bg);
  $("#jncancel").onclick=()=>bg.remove();
  bg.addEventListener("click",e=>{if(e.target===bg)bg.remove()});
  $("#joinform").addEventListener("submit",e=>{
    e.preventDefault();const err=$("#jnerr");
    const name=$("#jnname").value.trim(),email=$("#jnemail").value.trim(),phone=$("#jnphone").value.replace(/[\s-]/g,"");
    if(name.length<3){err.textContent="Please enter your full name.";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="Please enter a valid email address.";return}
    if(!/^01[3-9]\d{8}$/.test(phone)){err.textContent="Please enter a valid 11-digit mobile number.";return}
    const now=new Date(),renews=new Date(now);renews.setMonth(renews.getMonth()+1);
    store.set("membership",{tier:t.id,name,email,phone,pay:$("#jnpay").value,
      since:now.toISOString().slice(0,10),renews:renews.toISOString().slice(0,10)});
    bg.remove();toast("Welcome to LaughHouse, "+name.split(" ")[0]+"! "+t.off+"% off is now active.");
    renderMembership();
  });
}

/* ---------- ABOUT / CONTACT / FAQ ---------- */
function renderAbout(){
  shell("about.html",`<section><div class="wrap">
  <div class="split"><div><span class="kicker">Since 2019</span><h1>A brick wall in <span class="acid">Banani</span></h1>
  <p>LaughHouse started in 2019 with forty chairs, a borrowed microphone and a stubborn belief: Dhaka deserved a proper comedy club. Seven years on we run six nights a week from our 120-seat room on Road 5, Banani — stand-up specials, improv, roasts, musical comedy and a Tuesday open mic that has launched half the comics in the country.</p>
  <p>Our resident company of ten comics writes original material in Bangla, English and Hindilish. The kitchen serves burgers and mocktails till midnight, because nobody should have to choose between a punchline and dinner.</p>
  <div class="stats" style="color:var(--ink)"><div><b>2019</b><span>Founded</span></div><div><b>120</b><span>Seats</span></div><div><b>900+</b><span>Shows staged</span></div><div><b>10</b><span>Resident comics</span></div></div></div>
  <img src="images/brick-lounge.jpg" alt="The brick-walled LaughHouse lounge"></div>

  <h2 style="margin-top:44px">The <span class="pink">room</span></h2>
  <div class="grid">
  ${[["images/club-tables.jpg","Cabaret tables","Candlelit tables close to the stage — the classic club layout, built for laughter to travel."],
     ["images/brick-wall.jpg","The brick wall","Every great club has one. Ours has heard 900 shows and kept every secret."],
     ["images/cafe-interior.jpg","Bar & kitchen","Mocktails, burgers and late-night noodles, served at your table through the show."],
     ["images/crowd-blue.jpg","The balcony","Raised seating with a full view of stage and room — and the friendliest prices."],
     ["images/restaurant-tables.jpg","The dining corner","Quieter tables by the windows for dinner before the show."],
     ["images/studio-backstage.jpg","The recording corner","Where our comics tape sets and the Sunday Punchline podcast."],
     ["images/host-mic.jpg","The host's mic","Every night starts here — our MC warms the room before the first act."],
     ["images/amp-mic.jpg","Backstage gear","Amps, spare mics and the guitar that has survived 900 shows."]]
     .map(x=>`<article class="stub"><img src="${x[0]}" alt="${x[1]}"><div class="body"><h3 style="margin:0">${x[1]}</h3><p class="mut small" style="margin:0">${x[2]}</p></div></article>`).join("")}
  </div>

  <div class="cols" style="margin-top:40px"><div class="panel"><h2 style="margin-top:0">Group nights &amp; <span class="acid">private hire</span></h2>
  <p>Office parties, birthdays, team nights and full-room hire for up to 120 guests. We bring the comics, the kitchen and the sound system; you bring the people who need cheering up.</p>
  <ul><li>Groups of 10+ save 15% on tickets</li><li>Custom roast of your boss (with their permission, mostly)</li><li>Set menus from ${taka(650)} per guest</li><li>Full hire from ${taka(85000)} including a 60-minute show</li></ul>
  <p><a class="btn" href="contact.html">Plan a group night</a></p></div>
  <div class="panel"><h2 style="margin-top:0">House <span class="pink">rules</span></h2>
  <ul><li>Arrive 30 minutes early — latecomers wait for a break.</li>
  <li>Phones on silent, no filming during specials.</li>
  <li>Heckling is the MC's job. Yours is laughing.</li>
  <li>Age limits are printed on every show and enforced kindly.</li>
  <li>Front-row guests may become part of the show. You have been warned, lovingly.</li></ul>
  <p class="mut small">Full details on the <a href="faq.html">FAQ page</a>.</p></div></div>

  <div class="split" style="margin-top:40px"><img src="images/improv-stage.jpg" alt="Performers rehearsing on the LaughHouse stage">
  <div><h2>Backstage &amp; <span class="acid">beyond</span></h2>
  <p>Our school runs stand-up, improv and musical-comedy courses taught by the resident company, and our open mic gives twelve new voices a stage every Tuesday. Comedy is a craft; we are proud to be where Dhaka learns it.</p>
  <p class="chips"><a class="btn sm" href="classes.html">Comedy classes</a><a class="btn ghost sm" href="openmic.html">Open mic</a><a class="btn ghost sm" href="comedians.html">Meet the comics</a></p></div></div>
  </div></section>`);
}
function renderContact(){
  const u=me();
  shell("contact.html",`<section><div class="wrap"><span class="kicker">Talk to the club</span>
  <h1>Contact <span class="pink">LaughHouse</span></h1>
  <div class="cols"><div class="panel"><h3>Send a message</h3>
  <form id="ctform" novalidate>
    <div class="row"><div><label for="ctname">Your name</label><input id="ctname" required autocomplete="name" value="${u?esc(u.name):""}"></div>
    <div><label for="ctphone">Mobile (optional)</label><input id="ctphone" autocomplete="tel" value="${u?esc(u.phone||""):""}"></div></div>
    <label for="ctemail">Email</label><input id="ctemail" type="email" required autocomplete="email" value="${u?esc(u.email):""}">
    <label for="cttopic">Topic</label>
    <select id="cttopic"><option>Tickets &amp; bookings</option><option>Group night / private hire</option><option>Open mic &amp; performing</option><option>Classes</option><option>Membership</option><option>Press &amp; partnerships</option><option>Something else</option></select>
    <label for="ctmsg">Message</label><textarea id="ctmsg" rows="5" required minlength="10"></textarea>
    <p class="err" id="cterr"></p>
    <button class="btn pink" type="submit">Send message</button>
  </form><div id="ctdone"></div></div>
  <aside><div class="panel"><h3>Find us</h3>
  <p>🏠 House 14, Road 5, Banani, Dhaka 1213<br>📞 <a href="tel:+8801712345678">+880 1712-345678</a><br>✉️ <a href="mailto:hello@laughhouse.club">hello@laughhouse.club</a></p>
  <p class="mut"><b style="color:var(--ink)">Box office hours</b><br>Tue–Sun, 12:00 PM – 10:00 PM<br>Show nights: doors 60 minutes before showtime, kitchen till midnight.</p>
  <p class="mut"><b style="color:var(--ink)">Getting here</b><br>Five minutes from Banani bus stand; ride-share drop-off right at the door. Limited parking on Road 5 — the Gulshan-2 car park is a short walk.</p></div>
  <img src="images/neon-street.jpg" alt="Neon signs lighting the street at night" style="border-radius:16px;margin-top:18px"></aside>
  </div></div></section>`);
  $("#ctform").addEventListener("submit",e=>{
    e.preventDefault();const err=$("#cterr");err.textContent="";
    const name=$("#ctname").value.trim(),email=$("#ctemail").value.trim(),msg=$("#ctmsg").value.trim();
    if(name.length<3){err.textContent="Please enter your name.";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="Please enter a valid email address.";return}
    if(msg.length<10){err.textContent="Please write a little more so we can help (at least 10 characters).";return}
    const all=store.get("messages",[]);
    all.unshift({id:uid("MSG"),name,email,phone:$("#ctphone").value.trim(),topic:$("#cttopic").value,msg,at:new Date().toISOString()});
    store.set("messages",all);
    $("#ctform").style.display="none";
    $("#ctdone").innerHTML=`<p class="acid"><b>✅ Message sent, ${esc(name.split(" ")[0])}.</b></p><p class="mut">We reply within one working day — usually much faster on show days. For urgent ticket help call <a href="tel:+8801712345678">+880 1712-345678</a>.</p>`;
    toast("Message sent to LaughHouse");
  });
}
function renderFaq(){
  const faqs=[
  ["When should I arrive?","Doors open 60 minutes before showtime and we recommend arriving at least 30 minutes early to settle at your table and order food. Latecomers are seated at a suitable break so the show is not disturbed."],
  ["How does seating work?","You choose exact seats when you book: front tables and booths seat four, general admission rows and the balcony complete the 120-seat room. Your seats are held through checkout and marked sold once you pay, so nobody else can take them."],
  ["Can I change or cancel my booking?","Yes — date changes are free up to 48 hours before showtime, and cancellations from your dashboard refund to your original payment method within 3–5 working days. Inside 48 hours, tickets are transferable: just share the booking reference with a friend."],
  ["What do the age limits mean?","Family matinees welcome all ages. Most evening shows are 13+ or 16+, and roasts and late shows are 18+ because the material is adult. Age guidance is printed on every show page and checked kindly at the door."],
  ["Is food served during the show?","Yes. Order at your table before the show or during the interval, or pre-order from the menu page and we will serve it as you sit down. The kitchen stays open till midnight on show nights."],
  ["How do I perform at the open mic?","Pick a Tuesday and a slot on the Open Mic page. Arrive by 6:45 PM, check in with the host, and you get five minutes on stage. Performers enter free and one guest gets half price."],
  ["What does membership include?","Ticket discounts of 10–20% applied automatically at checkout, priority booking windows, guest passes and members-only nights depending on your tier. See the membership page for the savings calculator."],
  ["Can I book the whole club?","Yes — group nights for 10+ save 15%, and full private hire for up to 120 guests starts at ৳85,000 including a 60-minute show and set-menu options. Message us from the contact page."],
  ["Which languages are shows in?","Mostly Bangla, with English and Hindilish shows through the season. The language is printed on every show card so you can pick your perfect night."],
  ["Is the club accessible?","The main floor, including booths and general admission, is step-free, with an accessible washroom. Call the box office and we will reserve the best table for your group."]];
  shell("faq.html",`<section><div class="wrap" style="max-width:860px"><span class="kicker">Good to know</span>
  <h1>FAQ &amp; <span class="acid">house rules</span></h1>
  ${faqs.map((f,i)=>`<div class="acc ${i===0?"open":""}"><button type="button" data-acc>${esc(f[0])}<span>${i===0?"−":"+"}</span></button>
  <div class="ans">${esc(f[1])}</div></div>`).join("")}
  <div class="panel" style="margin-top:26px"><h3>Still curious?</h3>
  <p class="mut">Call the box office on <a href="tel:+8801712345678">+880 1712-345678</a> (Tue–Sun, 12–10 PM) or <a href="contact.html">send us a message</a>.</p></div>
  </div></section>`);
  $$("[data-acc]").forEach(b=>b.onclick=()=>{
    const acc=b.parentElement,open=acc.classList.contains("open");
    $$(".acc").forEach(a=>{a.classList.remove("open");a.querySelector("span").textContent="+"});
    if(!open){acc.classList.add("open");b.querySelector("span").textContent="−"}});
}

/* ---------- AUTH ---------- */
function authShell(page,title,inner){
  shell(page,`<section><div class="wrap"><div class="cols rev" style="max-width:980px;margin:0 auto">
  <aside><img src="images/mic-purple.jpg" alt="Microphone under purple stage lights" style="border-radius:18px;height:100%;object-fit:cover;min-height:340px"></aside>
  <div class="panel"><h1 style="font-size:2.2rem">${title}</h1>${inner}</div></div></div></section>`);
}
function renderLogin(){
  authShell("login.html","Welcome <span class='acid'>back</span>",`
  <p class="mut">Log in to see your tickets, saved shows and member discounts.</p>
  <form id="loginform" novalidate>
    <label for="liemail">Email</label><input id="liemail" type="email" required autocomplete="email">
    <label for="lipw">Password</label><input id="lipw" type="password" required autocomplete="current-password">
    <p class="err" id="lierr"></p>
    <button class="btn pink" type="submit" style="width:100%">Log in</button>
  </form>
  <p class="small mut" style="margin-top:16px"><a href="forgot.html">Forgot your password?</a> · New to LaughHouse? <a href="signup.html">Create an account</a></p>`);
  $("#loginform").addEventListener("submit",async e=>{
    e.preventDefault();const err=$("#lierr");err.textContent="";
    const email=$("#liemail").value.trim().toLowerCase(),pw=$("#lipw").value;
    const user=users().find(u=>u.email===email);
    if(!user){err.textContent="No account found for that email. Check it, or create an account.";return}
    if(await hashPw(pw,user.salt)!==user.hash){err.textContent="That password does not match. Try again, or reset it below.";return}
    store.set("session",{email});toast("Welcome back, "+user.name.split(" ")[0]+"!");
    location.href="dashboard.html";
  });
}
function renderSignup(){
  authShell("signup.html","Join the <span class='pink'>room</span>",`
  <p class="mut">One account for tickets, open-mic slots, classes and member discounts.</p>
  <form id="suform" novalidate>
    <label for="suname">Full name</label><input id="suname" required autocomplete="name">
    <label for="suemail">Email</label><input id="suemail" type="email" required autocomplete="email">
    <label for="suphone">Mobile</label><input id="suphone" required autocomplete="tel">
    <label for="supw">Password (8+ characters)</label><input id="supw" type="password" required autocomplete="new-password">
    <label for="supw2">Confirm password</label><input id="supw2" type="password" required autocomplete="new-password">
    <p class="err" id="suerr"></p>
    <button class="btn pink" type="submit" style="width:100%">Create account</button>
  </form>
  <p class="small mut" style="margin-top:16px">Already have an account? <a href="login.html">Log in</a></p>`);
  $("#suform").addEventListener("submit",async e=>{
    e.preventDefault();const err=$("#suerr");err.textContent="";
    const name=$("#suname").value.trim(),email=$("#suemail").value.trim().toLowerCase(),
      phone=$("#suphone").value.replace(/[\s-]/g,""),pw=$("#supw").value,pw2=$("#supw2").value;
    if(name.length<3){err.textContent="Please enter your full name.";return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="Please enter a valid email address.";return}
    if(!/^01[3-9]\d{8}$/.test(phone)){err.textContent="Please enter a valid 11-digit mobile number.";return}
    if(pw.length<8){err.textContent="Password must be at least 8 characters.";return}
    if(pw!==pw2){err.textContent="Passwords do not match.";return}
    const all=users();
    if(all.some(u=>u.email===email)){err.textContent="An account already exists for that email — try logging in.";return}
    const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    all.push({name,email,phone,salt,hash:await hashPw(pw,salt),joined:new Date().toISOString().slice(0,10)});
    store.set("users",all);store.set("session",{email});
    toast("Account created — welcome to LaughHouse, "+name.split(" ")[0]+"!");
    location.href="dashboard.html";
  });
}
function renderForgot(){
  authShell("forgot.html","Reset <span class='acid'>password</span>",`
  <p class="mut">Enter your account email and choose a new password. We will confirm the change here and by email.</p>
  <form id="fgform" novalidate>
    <label for="fgemail">Account email</label><input id="fgemail" type="email" required autocomplete="email">
    <label for="fgpw">New password (8+ characters)</label><input id="fgpw" type="password" required autocomplete="new-password">
    <label for="fgpw2">Confirm new password</label><input id="fgpw2" type="password" required autocomplete="new-password">
    <p class="err" id="fgerr"></p>
    <button class="btn pink" type="submit" style="width:100%">Set new password</button>
  </form>
  <p class="small mut" style="margin-top:16px">Remembered it after all? <a href="login.html">Back to log in</a></p>`);
  $("#fgform").addEventListener("submit",async e=>{
    e.preventDefault();const err=$("#fgerr");err.textContent="";
    const email=$("#fgemail").value.trim().toLowerCase(),pw=$("#fgpw").value,pw2=$("#fgpw2").value;
    const all=users(),user=all.find(u=>u.email===email);
    if(!user){err.textContent="No account found for that email.";return}
    if(pw.length<8){err.textContent="Password must be at least 8 characters.";return}
    if(pw!==pw2){err.textContent="Passwords do not match.";return}
    user.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    user.hash=await hashPw(pw,user.salt);
    store.set("users",all);
    toast("Password updated — log in with your new password.");
    location.href="login.html";
  });
}

/* ---------- DASHBOARD ---------- */
let dashTab="tickets";
function renderDashboard(){
  const u=me();
  if(!u){shell("dashboard.html",`<section><div class="wrap"><div class="panel" style="max-width:620px;margin:30px auto;text-align:center">
    <h1>Your <span class="pink">tickets</span> live here</h1>
    <p class="mut">Log in to see bookings, open-mic signups, saved shows, followed comedians and your reviews.</p>
    <p class="chips" style="justify-content:center"><a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></p>
    </div></div></section>`);return}
  const bookings=store.get("bookings",[]);
  const myBookings=bookings.filter(b=>(b.email||"").toLowerCase()===u.email.toLowerCase());
  const om=store.get("openmic",[]).filter(o=>(o.email||"").toLowerCase()===u.email.toLowerCase());
  const saved=store.get("saved",[]).map(show).filter(Boolean);
  const follows=store.get("follows",[]).map(comic).filter(Boolean);
  const myReviews=store.get("reviews",[]).filter(r=>r.email===u.email);
  const enrols=store.get("enrolments",[]).filter(e=>(e.email||"").toLowerCase()===u.email.toLowerCase());
  const m=membership();
  const tabs=[["tickets","🎟 My tickets ("+myBookings.length+")"],["openmic","🎤 Open mic ("+om.length+")"],
    ["saved","♥ Saved ("+saved.length+")"],["follows","⭐ Following ("+follows.length+")"],
    ["reviews","✍ Reviews ("+myReviews.length+")"],["classes","🎓 Classes ("+enrols.length+")"],["profile","👤 Profile"]];
  let body="";
  if(dashTab==="tickets"){
    body=myBookings.length?myBookings.map(b=>`<div class="panel" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <div><h3 style="margin:0">${b.showId?esc(show(b.showId).title):"Food & drink pre-order"}</h3>
      <p class="mut small" style="margin:4px 0">Ref <b style="color:var(--ink)">${b.ref}</b> · ${b.date?fmtDate(b.date)+" · "+b.time:"Pickup at the bar"}${b.seats.length?" · Seats "+b.seats.join(", "):""}<br>
      Paid ${taka(b.total)} via ${esc(b.payRef)}${b.food.length?"<br>Pre-order: "+b.food.map(f=>esc(menuItem(f.id).name)+" × "+f.q).join(", "):""}</p></div>
      <div><span class="chip ${b.status==="confirmed"?"acid":"hot"}">${esc(b.status)}</span>
      ${b.status==="confirmed"?`<p><button class="btn ghost sm" data-cancel-booking="${b.ref}">Cancel booking</button></p>`:""}</div></div></div>`).join("")
      :`<div class="panel"><h3>No tickets yet</h3><p class="mut">Your confirmed bookings will appear here with seat numbers and references.</p><a class="btn" href="shows.html">Find a show</a></div>`;
    if(myBookings.length)body+=`<p><button class="btn ghost sm" id="csvBtn">⬇ Export bookings as CSV</button></p>`;
  }
  if(dashTab==="openmic"){
    body=om.length?om.map(o=>`<div class="panel" style="margin-bottom:16px"><h3 style="margin:0">${fmtDate(o.date)} · Slot ${o.slot}</h3>
      <p class="mut small">Performing as <b style="color:var(--ink)">${esc(o.stage||o.name)}</b> · ${esc(o.style)} · ${esc(o.exp)}<br>Arrive by 6:45 PM, check in with the host backstage.</p>
      <button class="btn ghost sm" data-cancel-om="${o.id}">Cancel this slot</button></div>`).join("")
      :`<div class="panel"><h3>No open-mic signups</h3><p class="mut">Twelve slots every Tuesday. Your five minutes are waiting.</p><a class="btn" href="openmic.html">Claim a slot</a></div>`;
  }
  if(dashTab==="saved")body=saved.length?`<div class="grid">${saved.map(s=>showCard(s)).join("")}</div>`
    :`<div class="panel"><h3>Nothing saved yet</h3><p class="mut">Tap the heart on any show to keep it here.</p><a class="btn" href="shows.html">Browse shows</a></div>`;
  if(dashTab==="follows")body=follows.length?`<div class="grid">${follows.map(c=>comicCard(c)).join("")}</div>`
    :`<div class="panel"><h3>Not following anyone yet</h3><p class="mut">Follow your favourite comics and their dates will gather here.</p><a class="btn" href="comedians.html">Meet the comedians</a></div>`;
  if(dashTab==="reviews")body=myReviews.length?myReviews.map(r=>`<div class="panel" style="margin-bottom:16px">
    <div>${stars(r.stars)}</div><p style="margin:4px 0">“${esc(r.text)}”</p>
    <p class="mut small">On <a href="show.html?id=${r.showId}">${esc(show(r.showId)?show(r.showId).title:r.showId)}</a> · ${fmtDate(r.date)}</p>
    <button class="btn ghost sm" data-del-review="${r.id}">Delete review</button></div>`).join("")
    :`<div class="panel"><h3>No reviews yet</h3><p class="mut">After a show, tell the room how it went from the show page.</p><a class="btn" href="shows.html">Find a show</a></div>`;
  if(dashTab==="classes")body=enrols.length?enrols.map(e=>{const c=CLASSES.find(x=>x.id===e.classId);return `<div class="panel" style="margin-bottom:16px">
    <h3 style="margin:0">${esc(c?c.title:e.classId)}</h3><p class="mut small">${c?esc(c.weeks)+" · with "+esc(comic(c.teacher).name):""}<br>Enrolled ${fmtDate(e.at.slice(0,10))} · ${taka(e.price)} via ${esc(e.pay)}</p></div>`}).join("")
    :`<div class="panel"><h3>No classes yet</h3><p class="mut">Stand-up, improv and musical comedy, taught by our resident comics.</p><a class="btn" href="classes.html">See classes</a></div>`;
  if(dashTab==="profile")body=`<div class="panel" style="max-width:560px"><h3>Profile</h3>
    <form id="profform"><label for="pfname">Full name</label><input id="pfname" value="${esc(u.name)}" required autocomplete="name">
    <label for="pfemail">Email</label><input id="pfemail" value="${esc(u.email)}" disabled>
    <label for="pfphone">Mobile</label><input id="pfphone" value="${esc(u.phone||"")}" required autocomplete="tel">
    <p class="err" id="pferr"></p><button class="btn" type="submit">Save profile</button></form>
    <hr style="border-color:var(--line);margin:22px 0">
    <p class="mut small">Member since ${fmtDate(u.joined||"2027-01-01")} · ${m?"<b style='color:var(--ink)'>"+esc(TIERS.find(t=>t.id===m.tier).name)+" member</b> ("+memberOff()+"% off, renews "+fmtDate(m.renews)+")":"Not a member yet — <a href='membership.html'>join and save up to 20%</a>"}</p>
    <p><button class="btn ghost sm" data-act="logout">Log out</button></p></div>`;
  shell("dashboard.html",`<section><div class="wrap"><span class="kicker">My LaughHouse</span>
  <h1>Assalamu alaikum, <span class="acid">${esc(u.name.split(" ")[0])}</span></h1>
  ${m?`<p class="mut">🎉 ${esc(TIERS.find(t=>t.id===m.tier).name)} member — ${memberOff()}% off applied at checkout.</p>`:`<p class="mut">Members save up to 20% on every ticket. <a href="membership.html">See membership</a></p>`}
  <div class="tabs">${tabs.map(t=>`<button data-tab="${t[0]}" class="${dashTab===t[0]?"on":""}">${t[1]}</button>`).join("")}</div>
  ${body}</div></section>`);
  $$("[data-tab]").forEach(b=>b.onclick=()=>{dashTab=b.dataset.tab;renderDashboard()});
  $$("[data-cancel-booking]").forEach(b=>b.onclick=()=>{
    const all=store.get("bookings",[]);const bk=all.find(x=>x.ref===b.dataset.cancelBooking);
    if(bk){bk.status="cancelled";store.set("bookings",all);
      /* cancelled seats return to sale: seatSold only counts confirmed bookings via filter below */}
    toast("Booking cancelled — refund to your original payment method in 3–5 working days.");
    renderDashboard()});
  $$("[data-cancel-om]").forEach(b=>b.onclick=()=>{
    store.set("openmic",store.get("openmic",[]).filter(o=>o.id!==b.dataset.cancelOm));
    toast("Slot released — another comic thanks you.");renderDashboard()});
  $$("[data-del-review]").forEach(b=>b.onclick=()=>{
    store.set("reviews",store.get("reviews",[]).filter(r=>r.id!==b.dataset.delReview));
    toast("Review deleted.");renderDashboard()});
  const csv=$("#csvBtn");
  if(csv)csv.onclick=()=>{
    const rows=[["Reference","Show","Date","Time","Seats","Food pre-order","Total (BDT)","Payment","Status"],
      ...myBookings.map(b=>[b.ref,b.showId?show(b.showId).title:"Pre-order",b.date||"",b.time||"",b.seats.join(" "),
        b.food.map(f=>menuItem(f.id).name+" x"+f.q).join("; "),b.total,b.payRef,b.status])];
    const text=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));
    a.download="laughhouse-bookings.csv";a.click();URL.revokeObjectURL(a.href);
    toast("Bookings exported as CSV")};
  const pf=$("#profform");
  if(pf)pf.addEventListener("submit",e=>{
    e.preventDefault();const name=$("#pfname").value.trim(),phone=$("#pfphone").value.replace(/[\s-]/g,"");
    if(name.length<3){$("#pferr").textContent="Please enter your full name.";return}
    if(!/^01[3-9]\d{8}$/.test(phone)){$("#pferr").textContent="Please enter a valid 11-digit mobile number.";return}
    const all=users(),meUser=all.find(x=>x.email===u.email);
    meUser.name=name;meUser.phone=phone;store.set("users",all);
    toast("Profile saved.");renderDashboard()});
}

function render404(){
  shell("404.html",`<section><div class="wrap"><div class="panel" style="max-width:640px;margin:30px auto;text-align:center">
  <div style="font-size:3rem">🎤</div><h1>That joke <span class="pink">bombed</span></h1>
  <p class="mut">The page you are looking for has left the stage. The good news: twelve shows, ten comics and a very full menu are still here.</p>
  <p class="chips" style="justify-content:center"><a class="btn" href="index.html">Back home</a><a class="btn ghost" href="shows.html">See shows</a></p>
  </div></div></section>`);
}

/* ---------- ROUTER ---------- */
if(store.get("theme","dark")==="light")document.body.classList.add("light");
const page=document.body.dataset.page||"index.html";
const routes={"index.html":renderIndex,"shows.html":renderShows,"show.html":renderShow,"booking.html":renderBooking,
"checkout.html":renderCheckout,"comedians.html":renderComedians,"openmic.html":renderOpenMic,"classes.html":renderClasses,
"menu.html":renderMenu,"membership.html":renderMembership,"about.html":renderAbout,"contact.html":renderContact,
"faq.html":renderFaq,"login.html":renderLogin,"signup.html":renderSignup,"forgot.html":renderForgot,
"dashboard.html":renderDashboard,"404.html":render404};
(routes[page]||render404)();
