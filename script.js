const CONFIG = {
  "title": "For Meryem • A birthday story by Reda",
  "dedication": "A birthday gift from Reda",
  "greeting": "For you, ",
  "name": "Meryem",
  "seal": "For Meryem • From Reda",
  "open": "Tap to Open Your Gift",
  "back": "Back",
  "next": "Next",
  "mute": "Mute dialogue sounds",
  "unmute": "Enable dialogue sounds",
  "silent": "Dialogue sounds unavailable",
  "finish": "Tap to finish",
  "complete": "Tap to finish the line",
  "worlds": [
    "Seven Mysteries",
    "Literature Club",
    "Paris at Sunset",
    "Headspace",
    "Cloud Kingdom"
  ],
  "stamps": "World stamps",
  "locked": "Letter locked",
  "unlocked": "Letter unlocked",
  "cakeHint": "Tap both candles to make a wish",
  "candles": [
    "Blow out candle one",
    "Blow out candle eight"
  ],
  "wish": "Your wish is on its way!",
  "letterTitle": "And Finally, From Your Love, Reda",
  "skip": "Show Full Letter",
  "letter": "Happy 18th birthday, my love Meryem. Everyone you love came by to celebrate you, and I saved the last page just for us. Watching you turn 18 and grow into the wonderful person you are makes me happier than words can ever hold. You turn my ordinary days into blue skies, soft clouds, and quiet magic. Thank you for your laugh, your sweetness, and for being mine. Wherever 18 takes you, my hand is right here waiting for yours. Forever yours, Reda.",
  "surprise": "One last surprise",
  "scratch": "Scratch to reveal",
  "reveal": "Reveal without scratching",
  "prize": "Redeem anytime: one dreamy date night planned completely by Reda, your favorite treats, and endless hugs.",
  "replay": "Replay From the Gift Box",
  "settings": {
    "letterMs": 25,
    "dialogueMs": 34,
    "pauseMs": 116,
    "blipSeconds": 0.038,
    "volume": 0.047,
    "threshold": 0.55,
    "openingMs": 1100,
    "exitMs": 170
  },
  "pages": [
    {
      "name": "Hanako",
      "image": "assets/p1-hanako.webp",
      "line": "Eighteen already, Meryem?! Look at you all grown up—even the Seven Mysteries are cheering for you today!",
      "world": 0,
      "voicePitch": 366
    },
    {
      "name": "Nene Yashiro",
      "image": "assets/p1-nene.webp",
      "line": "Happy 18th birthday, Meryem! I’m so happy for you—you’re stepping into such a bright, grown-up chapter!",
      "world": 0,
      "voicePitch": 588
    },
    {
      "name": "Sayori",
      "image": "assets/p2-sayori.webp",
      "line": "Yay, happy 18th Meryem! I brought the biggest gift box because you’re officially all grown up now!",
      "world": 1,
      "voicePitch": 646
    },
    {
      "name": "Natsuki",
      "image": "assets/p2-natsuki.webp",
      "line": "I baked these cupcakes just for your 18th birthday! Don’t get used to it—I’m just really happy for you!",
      "world": 1,
      "voicePitch": 729
    },
    {
      "name": "Yuri",
      "image": "assets/p2-yuri.webp",
      "line": "Happy 18th, Meryem. Turning eighteen is such a graceful milestone, and I brought this cake to celebrate you.",
      "world": 1,
      "voicePitch": 438
    },
    {
      "name": "Monika",
      "image": "assets/p2-monika.webp",
      "line": "Happy 18th birthday, Meryem! Everyone in the club is smiling for you—enjoy every second of being 18!",
      "world": 1,
      "voicePitch": 523
    },
    {
      "name": "Marinette",
      "image": "assets/p3-marinette.webp",
      "line": "Happy 18th birthday, Meryem! Seeing you grow into eighteen feels like watching something truly miraculous!",
      "world": 2,
      "voicePitch": 562
    },
    {
      "name": "Cat Noir",
      "image": "assets/p3-catnoir.webp",
      "line": "Purr-fect milestone, Meryem! Eighteen looks amazing on you—we’re both so proud and happy for you!",
      "world": 2,
      "voicePitch": 322
    },
    {
      "name": "Omori",
      "image": "assets/p4-omori.webp",
      "line": "...Happy 18th, Meryem. You grew up really well. I’m glad today is bright for you.",
      "world": 3,
      "voicePitch": 258
    },
    {
      "name": "Kel",
      "image": "assets/p4-kel.webp",
      "line": "Woohoo, 18!! Happy birthday, Meryem! You’re officially a grown-up now—let’s celebrate huge!",
      "world": 3,
      "voicePitch": 452
    },
    {
      "name": "Hero",
      "image": "assets/p4-hero.webp",
      "line": "Happy 18th birthday, Meryem! I baked a fresh cake for you—I’m genuinely so happy to see you turn 18!",
      "world": 3,
      "voicePitch": 310
    },
    {
      "name": "Basil",
      "image": "assets/p4-basil.webp",
      "line": "Happy 18th, Meryem! I picked blue flowers to match your day—watching you bloom into 18 makes me so happy!",
      "world": 3,
      "voicePitch": 497
    },
    {
      "name": "Mari",
      "image": "assets/p4-mari.webp",
      "line": "Happy 18th birthday, Meryem. Be proud of how far you’ve grown—we’re all smiling and cheering for you.",
      "world": 3,
      "voicePitch": 405
    },
    {
      "name": "Cinnamoroll",
      "image": "assets/p5-cinnamoroll.webp",
      "line": "Happy 18th birthday, Meryem! You’re all grown up now, and my fluffy heart is so, so happy for you!",
      "world": 4,
      "voicePitch": 812
    }
  ]
};

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const {pages,settings,worlds} = CONFIG;
const candles = all(".candles button");
const cakePage = pages.length - 1;
const last = pages.length;
const done = new Set();
const collected = new Set();
let page = -1, busy = false, timer, typing = false, letterRead = false;
let context, output, muted = false;
const activeTones = new Set();

function node(tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}
document.title = CONFIG.title;
for (const id of ["dedication","seal","open","greeting","back","skip","surprise","reveal"]) {
  $("#"+id).textContent = CONFIG[id];
}
$("#cover em").textContent = CONFIG.name;
$("#title").textContent = CONFIG.letterTitle;
$("#scratch strong").textContent = CONFIG.prize;
$("canvas").setAttribute("aria-label",CONFIG.scratch);
candles.forEach((button,i)=>button.setAttribute("aria-label",CONFIG.candles[i]));

for (let i=0;i<55;i++) {
  const star=node("i","spark",i%3?"·":"✦");
  star.style.cssText="left:"+((i*37+3)%98)+"%;top:"+((i*53+9)%87)+"%;animation-delay:-"+(i%8)+"s";
  $("#stars").append(star);
}
for (let i=0;i<11;i++) {
  const petal=node("i","petal");
  petal.style.cssText="left:"+(i*9)+"%;animation-delay:-"+(i*2.7)+"s;animation-duration:"+(13+i%5)+"s";
  $("#petals").append(petal);
}
worlds.forEach(world=>{
  const stamp=node("span","stamp","★");
  stamp.title=world;
  stamp.setAttribute("aria-hidden","true");
  $("#starsRow").append(stamp);
});

// Keep each decoded WebP available as its own reusable image node.
const cache = new Map();
function prepare(person, priority="low") {
  if(cache.has(person.image)) return cache.get(person.image);
  const img = new Image();
  img.alt = person.name;
  img.decoding = "async";
  img.fetchPriority = priority;
  img.draggable = false;
  img.src = person.image;
  const ready = img.decode().catch(()=> {
    if(!img.complete) return new Promise(resolve=>{img.onload=img.onerror=resolve});
  });
  const entry = {img,ready};
  cache.set(person.image,entry);
  return entry;
}
const first = pages.slice(0,2);
first.forEach(person=>{
  const link=document.createElement("link");
  link.rel="preload";
  link.as="image";
  link.href=person.image;
  link.fetchPriority="high";
  document.head.append(link);
});
function idle(fn) {
  if (window.requestIdleCallback) window.requestIdleCallback(fn,{timeout:900});
  else setTimeout(fn,65);
}
function warm(index=2) {
  if(index<last) idle(()=>prepare(pages[index]).ready.then(()=>warm(index+1)));
}
Promise.all(first.map(person=>prepare(person,"high").ready)).then(()=>warm());

// Unlock Web Audio synchronously inside the opening tap on iOS.
function enableSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!context) {
      context = new Audio();
      output = context.createGain();
      output.gain.value = muted ? 0 : settings.volume;
      output.connect(context.destination);
    }
    if (context.state !== "running") context.resume().catch(()=>{});
  } catch {
    $("#sound").disabled=true;
    $("#sound").title=CONFIG.silent;
    $("#sound").setAttribute("aria-label",CONFIG.silent);
  }
}
function quiet() {
  for(const tone of activeTones) tone.stop();
  activeTones.clear();
}
function blip(pitch) {
  if (muted || !output || context.state!=="running" || document.hidden) return;
  const t=context.currentTime, end=t+settings.blipSeconds;
  const osc=context.createOscillator(), env=context.createGain();
  osc.type="sine";
  osc.frequency.setValueAtTime(pitch,t);
  osc.frequency.exponentialRampToValueAtTime(pitch*.77,end);
  env.gain.setValueAtTime(0,t);
  env.gain.linearRampToValueAtTime(1,t+.004);
  env.gain.exponentialRampToValueAtTime(.001,end);
  osc.connect(env).connect(output);
  activeTones.add(osc);
  osc.onended=()=>{activeTones.delete(osc);osc.disconnect();env.disconnect()};
  osc.start(t);
  osc.stop(end);
}
function soundUI(){
  const button=$("#sound");
  if(button.disabled)return;
  button.setAttribute("aria-pressed",String(muted));
  button.title = muted ? CONFIG.unmute : CONFIG.mute;
  button.setAttribute("aria-label",button.title);
}
soundUI();
$("#sound").onclick=()=>{
  muted=!muted;
  if(!muted)enableSound();
  if(output)output.gain.value=muted?0:settings.volume;
  if(muted)quiet();
  soundUI();
};
document.addEventListener("visibilitychange",()=>{if(document.hidden)quiet()});

function burst(origin=false){
  if(reduced.matches)return;
  const colors=origin?["#7ec8e3","#fff","#f5c96b"]:["#318fd5","#ffe093"];
  for(let i=0;i<54;i++){
    const bit=node("i","confetti");
    bit.style.background=colors[i%colors.length];
    bit.style.left=origin?"50%":i%2?"32%":"68%";
    bit.style.top=origin?"50%":"44%";
    document.body.append(bit);
    const dx=Math.random()*82-41;
    bit.animate([
      {transform:"translate3d(0,0,0)"},
      {transform:"translate3d("+dx*.8+"vw,"+(-12-Math.random()*32)+"vh,0) rotate(290deg)",offset:.37},
      {transform:"translate3d("+dx+"vw,54vh,0) rotate(720deg)",opacity:0}
    ],{duration:1200+Math.random()*650,easing:"ease-out"}).onfinish=()=>bit.remove();
  }
}
function stamps(){
  worlds.forEach((_,i)=>{
    if(pages.every((person,j)=>person.world!==i||done.has(j)) && (i!==pages[cakePage].world||candles.every(b=>b.disabled))) collected.add(i);
  });
  all(".stamp").forEach((stamp,i)=>stamp.classList.toggle("gold",collected.has(i)));
  const unlocked=collected.size===worlds.length;
  $("#starsRow").setAttribute("aria-label",CONFIG.stamps+" "+collected.size+" / "+worlds.length);
  $("#lock").classList.toggle("unlocked",unlocked);
  $("#lock").setAttribute("aria-label",unlocked?CONFIG.unlocked:CONFIG.locked);
}

function stopWriting(){
  clearTimeout(timer);
  typing=false;
  quiet();
  $("#meter").classList.remove("speaking");
}
function write(text, target, finish, person) {
  stopWriting();
  typing=true;
  let i=0;
  target.textContent="";
  function step(){
    if(i===text.length){finish();return}
    const char=text[i++];
    target.textContent=text.slice(0,i);
    if(person){
      const voiced=/[a-z0-9]/i.test(char);
      $("#meter").classList.toggle("speaking",voiced);
      if(voiced) blip(person.voicePitch);
      else quiet();
    }
    timer=setTimeout(step,person?(/[.!?,—]/.test(char)?settings.pauseMs:settings.dialogueMs):settings.letterMs);
  }
  if(reduced.matches)finish();
  else step();
}
function allowNext(){
  $("#next").hidden=false;
  $("#next").disabled=false;
}
function finishLine(){
  if(page<0||page===last||busy)return;
  stopWriting();
  done.add(page);
  $("#line span").textContent=pages[page].line;
  $("#dialogue").setAttribute("aria-label",pages[page].name+". "+pages[page].line);
  $("#dialogue").classList.add("complete");
  stamps();
  const cake=page===cakePage;
  const waiting=cake && collected.size<worlds.length;
  $("#hint").textContent=cake?(waiting?CONFIG.cakeHint:CONFIG.wish):"";
  if(!waiting)allowNext();
}
$("#dialogue").onclick=()=>{if(typing)finishLine()};
candles.forEach(button=>button.onclick=()=>{
  if(busy||page!==cakePage)return;
  if(typing)finishLine();
  button.disabled=true;
  if(candles.every(b=>b.disabled)){
    burst();
    finishLine();
  }
});
function finishLetter(){
  stopWriting();
  letterRead=true;
  $("#letter span").textContent=letterText;
  $("#skip").hidden=true;
}
const letterText=CONFIG.letter.replace(" Watching","\n\nWatching").replace(" You turn","\n\nYou turn").replace(" Forever","\n\nForever");
$("#letter").dataset.full=letterText;
$("#skip").onclick=()=>{finishLetter();$("main").scrollTop=0};
async function turn(index){
  if(busy||index<0||index>last)return;
  if(index===last && collected.size<worlds.length)return;
  if(index>page&&page>=0&&!done.has(page))return;
  busy=true;
  stopWriting();
  if(!muted && context?.state==="suspended")enableSound();
  const person=pages[index];
  const entry=person?prepare(person,"high"):null;
  if(entry){
    entry.img.fetchPriority="high";
    await Promise.race([entry.ready,new Promise(resolve=>setTimeout(resolve,1500))]);
  }
  const panel=$("#panel");
  if(page>=0&&page<last&&!reduced.matches){
    await panel.animate([{transform:"none",opacity:1},{transform:"translate3d("+(index>page?-35:35)+"px,0,0)",opacity:0}],{duration:settings.exitMs,easing:"ease-in"}).finished.catch(()=>{});
  }
  page=index;
  document.body.dataset.world=person?.world??"final";
  $("#cover").hidden=true;
  $("#reader").hidden=false;
  $("#scene").hidden=!person;
  $("#final").hidden=!!person;
  $("#back").disabled=index===0;
  $("#next").hidden=true;
  $("#next").disabled=true;
  $("#next").textContent=person?CONFIG.next:CONFIG.replay;
  $("#counter").textContent=(index+1)+" / "+(last+1);
  $("main").scrollTop=0;
  busy=false;
  if(person){
    $("#world").textContent=worlds[person.world];
    $("#portrait").replaceChildren(entry.img);
    $("#cake").hidden=index!==cakePage;
    $("#speaker").textContent=person.name;
    $("#dialogue").classList.remove("complete");
    $("#dialogue").setAttribute("aria-label",person.name+". "+CONFIG.complete);
    $("#hint").textContent=CONFIG.finish;
    $("#line").dataset.line=person.line;
    if(!reduced.matches)panel.animate([
      {opacity:0,transform:"translate3d(34px,10px,0) scale(.97)"},
      {opacity:1,transform:"translate3d(-3px,0,0) scale(1.01)",offset:.74},
      {opacity:1,transform:"none"}
    ],{duration:340,easing:"ease-out"});
    if(done.has(index))finishLine();
    else write(person.line,$("#line span"),finishLine,person);
    $("#dialogue").focus({preventScroll:true});
    $("main").scrollTop=0;
    if(pages[index+1])prepare(pages[index+1]);
  } else {
    $("#title").tabIndex=-1;
    $("#title").focus({preventScroll:true});
    $("main").scrollTop=0;
    $("#skip").hidden=letterRead;
    if(letterRead)finishLetter();
    else write(letterText,$("#letter span"),finishLetter);
    coat();
    allowNext();
  }
}
function replay(){
  stopWriting();
  page=-1;
  letterRead=false;
  done.clear();
  collected.clear();
  candles.forEach(b=>b.disabled=false);
  resetScratch();
  stamps();
  $("#portrait").replaceChildren();
  $("#reader").hidden=true;
  $("#cover").hidden=false;
  $("#cover").classList.remove("opening");
  $("#gift").disabled=false;
  document.body.dataset.world="gift";
  $("#gift").focus({preventScroll:true});
}
$("#gift").onclick=()=>{
  enableSound();
  $("#gift").disabled=true;
  $("#cover").classList.add("opening");
  burst(true);
  setTimeout(()=>turn(0),reduced.matches?0:settings.openingMs);
};
$("#back").onclick=()=>turn(page-1);
$("#next").onclick=()=>{
  if(busy)return;
  if(page===last)replay();
  else turn(page+1);
};
document.addEventListener("keydown",e=>{
  if(page<0||busy||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==="ArrowLeft")turn(page-1);
  if(e.key==="ArrowRight"&&page<last){
    if(typing)finishLine();
    else if(!$("#next").disabled)turn(page+1);
  }
});
stamps();

// A small coverage mask lets us measure erasure without reading the Retina canvas on every move.
const canvas=$("canvas"), foil=canvas.getContext("2d");
const mask=document.createElement("canvas");
mask.width=180;mask.height=72;
const surface=mask.getContext("2d",{willReadFrequently:true});
let strokes=[], pointer=null, checkFrame=0;
function coat(){
  if(canvas.hidden||!canvas.clientWidth)return;
  const w=canvas.clientWidth,h=canvas.clientHeight,ratio=devicePixelRatio||1;
  canvas.width=Math.round(w*ratio);
  canvas.height=Math.round(h*ratio);
  foil.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  const gradient=foil.createLinearGradient(0,0,w,h);
  ["#7db4e3","#dcf4ff","#91d1ed","#fff4cc","#7ab9e9"].forEach((color,i)=>gradient.addColorStop(i/4,color));
  foil.fillStyle=gradient;
  foil.fillRect(0,0,w,h);
  foil.fillStyle="#ffffffbd";
  for(let i=0;i<130;i++)foil.fillRect(Math.random()*w,Math.random()*h,2,2);
  foil.fillStyle="#203b62";
  foil.textAlign="center";
  foil.font="bold 19px Georgia";
  foil.fillText("✧  "+CONFIG.scratch+"  ✧",w/2,h/2+6,w-22);
  surface.setTransform(mask.width/w,0,0,mask.height/h,0,0);
  surface.globalCompositeOperation="source-over";
  surface.fillRect(0,0,w,h);
  for(const ctx of [foil,surface]){
    ctx.globalCompositeOperation="destination-out";
    ctx.lineCap="round";
    ctx.lineWidth=Math.min(50,h*.39);
  }
  strokes.forEach(draw);
}
function draw([x,y,start]){
  const px=x*canvas.clientWidth,py=y*canvas.clientHeight;
  for(const ctx of [foil,surface]){
    if(start){ctx.beginPath();ctx.moveTo(px,py)}
    ctx.lineTo(px+.01,py);
    ctx.stroke();
    ctx.beginPath();ctx.moveTo(px,py);
  }
}
function resetScratch(){
  strokes=[];pointer=null;
  cancelAnimationFrame(checkFrame);checkFrame=0;
  $("#scratch strong").setAttribute("aria-hidden","true");
  canvas.hidden=$("#reveal").hidden=false;
}
function reveal(){
  if(canvas.hidden)return;
  pointer=null;
  canvas.hidden=$("#reveal").hidden=true;
  $("#scratch strong").removeAttribute("aria-hidden");
  burst();
}
function measure(){
  checkFrame=0;
  const data=surface.getImageData(0,0,mask.width,mask.height).data;
  let erased=0;
  for(let i=3;i<data.length;i+=4)erased+=255-data[i];
  if(erased>settings.threshold*255*mask.width*mask.height)reveal();
}
function scratch(e){
  if(pointer!==e.pointerId)return;
  const r=canvas.getBoundingClientRect();
  const point=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,e.type==="pointerdown"];
  strokes.push(point);
  draw(point);
  if(!checkFrame)checkFrame=requestAnimationFrame(measure);
}
canvas.onpointerdown=e=>{
  if(pointer!==null)return;
  pointer=e.pointerId;
  canvas.setPointerCapture(pointer);
  scratch(e);
};
canvas.onpointermove=scratch;
canvas.onpointercancel=canvas.onpointerup=e=>{if(e.pointerId===pointer)pointer=null};
$("#reveal").onclick=reveal;
new ResizeObserver(coat).observe(canvas);


