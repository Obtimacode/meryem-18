const CONFIG = {
  "dedication": "A birthday gift from Reda",
  "seal": "For Meryem • 18",
  "open": "Tap to Open Your Gift",
  "back": "Back",
  "next": "Next Page",
  "skip": "Show Full Letter",
  "again": "Replay From the Gift Box",
  "letter": "Happy 18th birthday, my love Meryem. Everyone you love came by to celebrate you, and I saved the last page just for us. Watching you turn 18 and grow into the wonderful person you are makes me happier than words can ever hold. You turn my ordinary days into blue skies, soft clouds, and quiet magic. Thank you for your laugh, your sweetness, and for being mine. Wherever 18 takes you, my hand is right here waiting for yours. Forever yours, Reda.",
  "pages": [
    {
      "title": "Happy 18th, Meryem!",
      "subtitle": "A birthday story from Reda",
      "speakers": [
        {
          "name": "Hanako-kun",
          "image": "assets/p1-hanako.webp",
          "line": "Eighteen already, Meryem?! Look at you all grown up—even the Seven Mysteries are cheering for you today!"
        },
        {
          "name": "Nene Yashiro",
          "image": "assets/p1-nene.webp",
          "line": "Happy 18th birthday, Meryem! I’m so happy for you—you’re stepping into such a bright, grown-up chapter!"
        }
      ]
    },
    {
      "title": "The Literature Club",
      "subtitle": "Four sweet wishes",
      "speakers": [
        {
          "name": "Sayori",
          "image": "assets/p2-sayori.webp",
          "line": "Yay, happy 18th Meryem! I brought the biggest gift box because you’re officially all grown up now!"
        },
        {
          "name": "Natsuki",
          "image": "assets/p2-natsuki.webp",
          "line": "I baked these cupcakes just for your 18th birthday! Don’t get used to it—I’m just really happy for you!"
        },
        {
          "name": "Yuri",
          "image": "assets/p2-yuri.webp",
          "line": "Happy 18th, Meryem. Turning eighteen is such a graceful milestone, and I brought this cake to celebrate you."
        },
        {
          "name": "Monika",
          "image": "assets/p2-monika.webp",
          "line": "Happy 18th birthday, Meryem! Everyone in the club is smiling for you—enjoy every second of being 18!"
        }
      ]
    },
    {
      "title": "With Love from Paris",
      "subtitle": "A little miracle",
      "speakers": [
        {
          "name": "Marinette",
          "image": "assets/p3-marinette.webp",
          "line": "Happy 18th birthday, Meryem! Seeing you grow into eighteen feels like watching something truly miraculous!"
        },
        {
          "name": "Cat Noir",
          "image": "assets/p3-catnoir.webp",
          "line": "Purr-fect milestone, Meryem! Eighteen looks amazing on you—we’re both so proud and happy for you!"
        }
      ]
    },
    {
      "title": "Five Wishes for You",
      "subtitle": "Friends from Headspace",
      "speakers": [
        {
          "name": "Omori",
          "image": "assets/p4-omori.webp",
          "line": "...Happy 18th, Meryem. You grew up really well. I’m glad today is bright for you."
        },
        {
          "name": "Kel",
          "image": "assets/p4-kel.webp",
          "line": "Woohoo, 18!! Happy birthday, Meryem! You’re officially a grown-up now—let’s celebrate huge!"
        },
        {
          "name": "Hero",
          "image": "assets/p4-hero.webp",
          "line": "Happy 18th birthday, Meryem! I baked a fresh cake for you—I’m genuinely so happy to see you turn 18!"
        },
        {
          "name": "Basil",
          "image": "assets/p4-basil.webp",
          "line": "Happy 18th, Meryem! I picked blue flowers to match your day—watching you bloom into 18 makes me so happy!"
        },
        {
          "name": "Mari",
          "image": "assets/p4-mari.webp",
          "line": "Happy 18th birthday, Meryem. Be proud of how far you’ve grown—we’re all smiling and cheering for you."
        }
      ]
    },
    {
      "title": "A Cloud Full of Love",
      "subtitle": "One last birthday wish",
      "speakers": [
        {
          "name": "Cinnamoroll",
          "image": "assets/p5-cinnamoroll.webp",
          "line": "Happy 18th birthday, Meryem! You’re all grown up now, and my fluffy heart is so, so happy for you!"
        }
      ]
    },
    {
      "title": "And Finally, From Your Love, Reda",
      "subtitle": "Just the two of us",
      "speakers": []
    }
  ]
};

const $ = selector => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const cache = new Map();
const idle = window.requestIdleCallback
  ? task => window.requestIdleCallback(task, {timeout: 1200})
  : task => setTimeout(task, 65);

function make(tag, cls, value) {
  const node = document.createElement(tag);
  node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
}

function prepare(speaker, priority = "low") {
  if (cache.has(speaker.image)) return cache.get(speaker.image);
  const img = new Image();
  img.decoding = "async";
  img.fetchPriority = priority;
  img.className = "portrait";
  img.draggable = false;
  img.alt = speaker.name;
  img.src = speaker.image;
  const ready = img.decode().catch(() => {
    if (!img.complete) return new Promise(resolve => {
      img.onload = img.onerror = resolve;
    });
  });
  const record = {img, ready};
  cache.set(speaker.image, record);
  return record;
}

const pages = CONFIG.pages;
const priorityImages = pages.slice(0, 2).flatMap(page => page.speakers);
for (const speaker of priorityImages) {
  const preload = document.createElement("link");
  preload.rel = "preload";
  preload.as = "image";
  preload.href = speaker.image;
  preload.fetchPriority = pages[0].speakers.includes(speaker) ? "high" : "auto";
  document.head.append(preload);
}
const remaining = pages.slice(2).flatMap(page => page.speakers);
function warm() {
  const item = remaining.shift();
  if (item) prepare(item).ready.then(() => idle(warm));
}
Promise.all(priorityImages.map((item,i) => prepare(item, i<2?"high":"auto").ready)).then(() => idle(warm));

$("#dedication").textContent = CONFIG.dedication;
$("#seal").textContent = CONFIG.seal;
$("#open").textContent = CONFIG.open;
$("#back").textContent = CONFIG.back;
pages.forEach(() => $("#track").append(make("i","")));
for (let i=0;i<54;i++) {
  const star = make("i","spark", i%3 ? "·" : "✦");
  star.style.cssText = "left:"+((i*37+3)%98)+"%;top:"+((i*53+9)%87)+"%;animation-delay:-"+(i%8)+"s";
  $("#sky").append(star);
}
let page = -1, writing, finished = false, busy = false;

function letter() {
  const card = make("div","letter");
  const skip = make("button","skip",CONFIG.skip);
  const message = make("p","message");
  const ink = make("span","ink");
  const text = CONFIG.letter.replace(" Watching","\n\nWatching")
    .replace(" You turn","\n\nYou turn").replace(" Forever","\n\nForever");
  message.dataset.full = text;
  message.append(ink);
  card.append(skip,message);
  function complete() {
    clearInterval(writing);
    finished = true;
    ink.textContent = text;
    skip.hidden = true;
  }
  skip.onclick = complete;
  if (reduced.matches || finished) complete();
  else {
    let count = 0;
    writing = setInterval(() => {
      ink.textContent = text.slice(0,++count);
      if (count>=text.length) complete();
    },25);
  }
  return card;
}

function cast(speakers) {
  const grid = make("div","cast n"+speakers.length);
  speakers.forEach((s,i)=>{
    const speaker = make("div","speaker");
    const bubble = make("div","bubble");
    bubble.style.setProperty("--delay", (0.12 + i*0.32)+"s");
    bubble.append(make("h2","who",s.name),make("p","dialogue",s.line));
    speaker.append(prepare(s).img,bubble);
    grid.append(speaker);
  });
  return grid;
}

async function turn(index) {
  if (busy || index<0 || index>=pages.length) return;
  busy = true;
  const data = pages[index];
  const last = index===pages.length-1;
  const records = data.speakers.map(s=>prepare(s,"high"));
  records.forEach(r=>r.img.fetchPriority="high");
  await Promise.race([Promise.all(records.map(r=>r.ready)),new Promise(done=>setTimeout(done,1600))]);
  clearInterval(writing);
  page = index;
  const spread = make("article","spread");
  const heading = make("h1","title",data.title);
  heading.tabIndex=-1;
  spread.append(make("div","eyebrow",data.subtitle),heading,last?letter():cast(data.speakers));
  $("main").replaceChildren(spread);
  $("#number").textContent=(index+1)+" / "+pages.length;
  Array.from($("#track").children).forEach((bar,i)=>bar.className=i===index?"active":i<index?"past":"");
  $("#back").disabled=index===0;
  $("#next").textContent=last?CONFIG.again:CONFIG.next;
  $("#reader").dataset.page=index+1;
  $("#cover").hidden=true;
  $("#reader").hidden=false;
  $("main").scrollTop=0;
  heading.focus({preventScroll:true});
  busy=false;
}

function party() {
  for(let i=0;i<54;i++){
    const piece=make("i","confetti");
    piece.style.background=["#7EC8E3","#fff","#F5C96B"][i%3];
    document.body.append(piece);
    const dx=Math.random()*100-50;
    piece.animate([
      {transform:"translate3d(0,0,0)"},
      {transform:"translate3d("+dx*.75+"vw,"+(-20-Math.random()*34)+"vh,0) rotate(290deg)",offset:.38},
      {transform:"translate3d("+dx+"vw,52vh,0) rotate(720deg)",opacity:0}
    ],{duration:1350+Math.random()*800,easing:"ease-out"}).onfinish=()=>piece.remove();
  }
}
$("#gift").onclick=()=>{
  if ($("#gift").disabled) return;
  $("#gift").disabled=true;
  $("#cover").classList.add("opening");
  if(!reduced.matches)party();
  setTimeout(()=>turn(0),reduced.matches?0:1120);
};
$("#back").onclick=()=>turn(page-1);
$("#next").onclick=()=>{
  if (page<pages.length-1) return turn(page+1);
  clearInterval(writing);
  page=-1;
  finished=false;
  $("#reader").hidden=true;
  $("main").replaceChildren();
  $("#cover").classList.remove("opening");
  $("#cover").hidden=false;
  $("#gift").disabled=false;
  $("#gift").focus({preventScroll:true});
};
document.addEventListener("keydown",e=>{
  if(page<0||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==="ArrowLeft")turn(page-1);
  if(e.key==="ArrowRight")turn(page+1);
});
