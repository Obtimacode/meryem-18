const CONFIG = {
  recipientName: "Meryem",
  senderName: "Reda",
  age: 18,
  birthDate: "2008-12-25", // YYYY-MM-DD
  stickers: ["assets/cinnamoroll-sticker.png", "assets/hanako-sticker.png"],
  couple: "assets/couple-celebration.png",
  letterText: `Happy {age}th birthday, {name}. Watching you step into this new chapter is my favorite thing in the world.

You make ordinary days feel like blue skies, soft clouds, and quiet magic. Thank you for your laugh, your kindness, and for being mine.

No matter where {age} takes you, my hand is always right here waiting for yours.

Forever yours, {sender}.`,
  scratchRevealText: "Redeem anytime: one dreamy date night planned completely by {sender}, your favorite treats, and endless hugs.",
  polaroids: [
    {src:"assets/photo1.jpg", date:"April 2026", caption:"My favorite view is you smiling."},
    {src:"assets/photo2.jpg", date:"August 2026", caption:"A sunset I’d watch with you twice."},
    {src:"assets/photo3.jpg", date:"December 2026", caption:"Home is wherever I’m holding your hand."}
  ],
  units:["Years","Months","Days","Hours","Minutes","Seconds"],
  copy:{
    delivery:"A birthday love letter", intro:"For you,", tag:"For {name} • From {sender}",
    open:"Open Your Gift", back:"Previous page",
    greeting:"Happy {age}th Birthday, My Love {name}",
    coupleAlt:"Two little friends sharing a birthday cake",
    since:"You’ve been lighting up the world for", cake:"Time for cake →",
    candles:"Two candles, one wish", wishTitle:"Close your eyes, my love",
    first:"Blow out the first candle", second:"Blow out the second candle",
    wish:"Make a Wish & Blow Out the Candles",
    welcome:"Welcome to {age}, {name} — I’ll be right beside you for every wish. Love, {sender}.",
    album:"Open our album →", keepsakes:"You and me", memories:"Our memories",
    hint:"Swipe to browse · Tap to enlarge", prev:"Previous photo", next:"Next photo",
    details:"Photo details", close:"Close photo", read:"Read my letter →",
    dear:"My dearest {name},", skip:"Show Full Letter", surprise:"One last surprise",
    scratch:"Scratch to reveal", reveal:"Reveal without scratching", restart:"Start again ↻"
  }
};

const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const {recipientName,age,polaroids} = CONFIG;
const fill = s => s.replaceAll("{name}",recipientName).replaceAll("{age}",age);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pages = all("section");
let page = 0, typing;
const copy = key=>fill(CONFIG.copy[key]).replaceAll("{sender}",CONFIG.senderName);
all("[data-copy]").forEach(el=>el.textContent=copy(el.dataset.copy));
all("[data-aria]").forEach(el=>el.setAttribute("aria-label",copy(el.dataset.aria)));
document.title=copy("greeting");
$("#monogram").textContent=recipientName[0]+" ♡ "+CONFIG.senderName[0];
$("#name").textContent=recipientName;
$("#tag").textContent=copy("tag");
all("#friends img").forEach((img,i)=>img.src=CONFIG.stickers[i]);
$("#couple").src=CONFIG.couple;
$("#couple").alt=copy("coupleAlt");
pages.forEach(()=> $("nav").append(document.createElement("i")));
for(let j=0;j<69;j++){
  const star=document.createElement("i");
  star.textContent=j%3?"·":"✦";
  star.style.cssText="left:"+Math.random()*98+"%;top:"+Math.random()*85+"%;font-size:"+(9+Math.random()*16)+"px;animation-delay:-"+Math.random()*4+"s";
  $("#sky").append(star);
}
function celebrate(){
  if(reduced) return;
  for(let j=0;j<65;j++){
    const bit=document.createElement("i");
    bit.className="confetti";
    bit.style.left=Math.random()*100+"%";
    if(j%4===0){bit.textContent="♥";bit.style.color="#ffe4e2"}else bit.style.background=["#7ec8e3","#fff","#f5c96b"][j%3];
    document.body.append(bit);
    bit.animate([{transform:"none"},{transform:"translate("+(Math.random()*160-80)+"px,110vh) rotate(640deg)"}],
      {duration:1800+Math.random()*1500,delay:Math.random()*550}).onfinish=()=>bit.remove();
  }
}
function show(n){
  
  clearInterval(typing);
  page=n;
  pages.forEach((el,i)=>el.hidden=i!==n);
  all("nav i").forEach((el,i)=>el.classList.toggle("current",i===n));
  $("#back").hidden=!n;
  if(n===1) tick();
  if(n===3) photo(0);
  if(n===4) startLetter();
  window.scrollTo(0,0);
  const heading=pages[n].querySelector("h1,h2");
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
}
all("[data-next]").forEach(btn=>btn.onclick=()=>show(page+1));
$("#back").onclick=()=>page===1?location.reload():show(page-1);
$("#restart").onclick=()=>location.reload();

$("#open").onclick=$("#envelope").onclick=()=>{
  if($("#intro").classList.contains("opening"))return;
  $("#intro").classList.add("opening");
  
  celebrate();
  setTimeout(()=>show(1),reduced?0:1400);
};

// Count calendar months with end-of-month clamping, then local calendar days.
const [year,month,day]=CONFIG.birthDate.split("-").map(Number);
const labels=CONFIG.units;
$("#counter").innerHTML=labels.map(label=>"<div><b></b>"+label+"</div>").join("");
function tick(){
  const now=new Date();
  const anchor=m=>new Date(year,month-1+m,Math.min(day,new Date(year,month+m,0).getDate()));
  let m=(now.getFullYear()-year)*12+now.getMonth()-month+1;
  if(!Number.isFinite(anchor(m).getTime()))return; if(anchor(m)>now)m--;
  const start=anchor(m);
  let days=0;
  while(true){
    const next=new Date(start);
    next.setDate(next.getDate()+1);
    if(next>now)break;
    days++;
    start.setTime(next.getTime());
  }
  const seconds=Math.floor((now-start)/1000);
  const values=[Math.floor(m/12),m%12,days,Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60];
  all("#counter b").forEach((el,i)=>el.textContent=String(values[i]).padStart(2,"0"));
}
setInterval(()=>{if(page===1)tick()},1000);

const candles=all(".candle");
function blow(target){
  candles.forEach(c=>{if(!target||target===c)c.disabled=true});
  if(candles.every(c=>c.disabled)){
    $("#wish").hidden=true;
    $("#result").textContent=copy("welcome");
    $("#result").nextElementSibling.hidden=false;
    celebrate();
  }
}
candles.forEach((c,i)=>{
  c.textContent=String(age)[i] || "";
  c.onclick=()=>blow(c);
});
$("#wish").onclick=()=>blow();
function fallback(img,i){
  const colors=["#81b8ee","#8dd5d3","#ffb8ae","#9eabe0"];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="${colors[i%4]}"/>
  <circle cx="200" cy="180" r="99" fill="#fff1b4"/>
  <g fill="white"><path d="M0 260Q40 194 110 234Q166 178 226 262Q274 208 316 246Q370 200 400 244V400H0Z"/>
  <text x="50" y="100" font-size="42">✦</text><text x="300" y="155" font-size="58">✧</text></g>
  <path d="M158 167q10 18 20 0m44 0q10 18 20 0m-55 20q13 18 26 0" fill="none" stroke="#325576" stroke-width="5" stroke-linecap="round"/>
  <text x="200" y="330" text-anchor="middle" font-size="63" fill="${colors[i%4]}">${["♡","✿","☀","☾"][i%4]}</text></svg>`;
  img.onerror=null;
  img.src="data:image/svg+xml,"+encodeURIComponent(svg);
}
$("#couple").onerror=()=>fallback($("#couple"),0);
let index=0, startX, swiped=false;
const album=$("#album"), dialog=$("dialog");
function photo(change){
  index=(index+change+polaroids.length)%polaroids.length;
  const item=polaroids[index];
  const card=document.createElement("button"), img=new Image();
  img.alt=item.caption;
  img.onerror=()=>fallback(img,index);
  img.src=item.src;
  card.append(img,item.caption);
  card.onclick=e=>{
    if(swiped && e.detail)return;
    $("dialog img").onerror=()=>fallback($("dialog img"),index);
    $("dialog img").src=img.src;
    $("dialog img").alt=item.caption;
    $("dialog h3").textContent=item.caption;
    $("dialog p").textContent=item.date;
    dialog.showModal();
  };
  album.replaceChildren(card);
  $(".controls span").textContent=(index+1)+" / "+polaroids.length;
}
all(".controls button").forEach((btn,i)=>btn.onclick=()=>photo(i?1:-1));
album.onpointerdown=e=>{startX=e.clientX;swiped=false;album.firstChild.setPointerCapture(e.pointerId)};
album.onpointermove=e=>{
  if(startX==null)return;
  const dx=e.clientX-startX;
  album.firstChild.style.transform="translate3d("+Math.max(-60,Math.min(60,dx))+"px,0,0) rotate(-2deg)";
};
album.onpointercancel=()=>{startX=null;album.firstChild.style.transform=""};
album.onpointerup=e=>{
  const dx=e.clientX-startX;
  album.onpointercancel();
  if(Math.abs(dx)>42){swiped=true;photo(dx<0?1:-1)}
};
$("dialog button").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};

const letter=fill(CONFIG.letterText).replaceAll("{sender}",CONFIG.senderName), skip=$("#skip");
function finish(){
  clearInterval(typing);
  $("#letter span").textContent=letter;
  skip.hidden=true;
}
$("#letter").dataset.full=letter; skip.onclick=finish;
function startLetter(){
  if(reduced||skip.hidden)return finish();
  let i=0;
  $("#letter span").textContent="";
  typing=setInterval(()=>{
    $("#letter span").textContent=letter.slice(0,++i);
    if(i>=letter.length)finish();
  },24);
}
const canvas=$("canvas"), ctx=canvas.getContext("2d",{willReadFrequently:true});
$("#scratch strong").textContent=fill(CONFIG.scratchRevealText).replaceAll("{sender}",CONFIG.senderName);
$("#scratch strong").setAttribute("aria-hidden","true");
let width,height,active=false,points=[];
function coat(){
  if(canvas.hidden||!canvas.clientWidth)return;
  width=canvas.clientWidth;
  height=canvas.clientHeight;
  const ratio=window.devicePixelRatio||1;
  canvas.width=Math.round(width*ratio);
  canvas.height=Math.round(height*ratio);
  ctx.scale(ratio,ratio);
  const foil=ctx.createLinearGradient(0,0,width,height);
  ["#65acdf","#c7eeff","#82ceef","#e2f6ff","#69afe3"].forEach((c,i)=>foil.addColorStop(i/4,c));
  ctx.fillStyle=foil;
  ctx.fillRect(0,0,width,height);
  ctx.fillStyle="white";
  for(let i=0;i<110;i++)ctx.fillRect(Math.random()*width,Math.random()*height,2,2);
  ctx.textAlign="center";
  ctx.fillStyle="#1b345f";
  ctx.font="bold 19px Georgia";
  ctx.fillText("✧  "+copy("scratch")+"  ✧",width/2,height/2+6,width-20);
  ctx.globalCompositeOperation="destination-out";
  ctx.lineCap="round";
  ctx.lineWidth=46;
  points.forEach(draw);
}
function draw([x,y,start]){
  if(start){ctx.beginPath();ctx.moveTo(x*width,y*height)}
  ctx.lineTo(x*width+.01,y*height);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x*width,y*height);
}
new ResizeObserver(coat).observe(canvas);
function reveal(){
  canvas.hidden=$("#reveal").hidden=true;
  $("#scratch strong").removeAttribute("aria-hidden");
  celebrate();
}
$("#reveal").onclick=reveal;
function scratch(e){
  if(!active)return;
  const r=canvas.getBoundingClientRect();
  const point=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,e.type==="pointerdown"];
  points.push(point);
  draw(point);
}
canvas.onpointerdown=e=>{active=true;canvas.setPointerCapture(e.pointerId);scratch(e)};
canvas.onpointermove=scratch;
canvas.onpointercancel=()=>active=false;
canvas.onpointerup=()=>{
  active=false;
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let erased=0;
  for(let i=3;i<pixels.length;i+=68)if(!pixels[i])erased++;
  if(erased>pixels.length/68*.4)reveal();
};
show(0);
window.addEventListener("scroll",()=>document.body.classList.toggle("scrolled",scrollY>4),{passive:true});
