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
  stages:["Gift","Birthday","Wish","Letter"],
  loveReasons:[
    "Your laugh makes me forget what I was worried about.",
    "You notice the little things that matter to me.",
    "Even doing nothing feels special when I’m with you."
  ],
  units:["Years","Months","Days","Hours","Minutes","Seconds"],
  copy:{
    delivery:"A birthday love letter", intro:"For you,", tag:"For {name} • From {sender}",
    open:"Open Your Gift", progress:"Birthday steps",
    greeting:"Happy {age}th Birthday, My Love {name}",
    coupleAlt:"Two little friends sharing a birthday cake",
    since:"You’ve been lighting up the world for", cake:"Time for cake →",
    candles:"Two candles, one wish", wishTitle:"Close your eyes, my love",
    first:"Blow out the first candle", second:"Blow out the second candle",
    wish:"Make a Wish & Blow Out the Candles",
    welcome:"Welcome to {age}, {name} — I’ll be right beside you for every wish. Love, {sender}.",
    reasons:"Three reasons I love you", tap:"Tap to turn this card over",
    send:"Send Your Wish to the Sky", read:"Read my letter →",
    dear:"My dearest {name},", skip:"Show Full Letter", surprise:"One last surprise",
    scratch:"Scratch to reveal", reveal:"Reveal without scratching", restart:"Replay Surprise"
  }
};

const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const {recipientName,age} = CONFIG;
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
let furthest=0,openTimer;
CONFIG.stages.forEach((title,i)=>{
  const step=document.createElement("button");
  step.setAttribute("aria-label",(i+1)+" · "+title);
  step.textContent=i+1;
  step.onclick=()=>show(i);
  $("nav").append(step);
});
const flip=$("#flip");
CONFIG.loveReasons.forEach(reason=>{
  const line=document.createElement("span");
  line.textContent=reason;
  $(".reverse").append(line);
});
flip.onclick=()=>{
  const turned=flip.getAttribute("aria-pressed")!=="true";
  flip.setAttribute("aria-pressed",turned);
  $(".front").setAttribute("aria-hidden",turned);
  $(".reverse").setAttribute("aria-hidden",!turned);
};
document.addEventListener("pointerdown",event=>{
  if(reduced||event.target.tagName==="CANVAS")return;
  for(let i=0;i<4;i++){
    const spark=document.createElement("span");
    spark.className="spark";
    spark.setAttribute("aria-hidden","true");
    spark.textContent=i%2?"♥":"✦";
    spark.style.left=event.clientX+"px";
    spark.style.top=event.clientY+"px";
    document.body.append(spark);
    spark.animate([{transform:"scale(.4)",opacity:0},{opacity:1,offset:.25},
      {transform:"translate3d("+(i*24-38)+"px,"+(-38-Math.random()*44)+"px,0) scale(1.2)",opacity:0}],
      {duration:720,easing:"ease-out"}).onfinish=()=>spark.remove();
  }
},{passive:true});

for(let j=0;j<40;j++){
  const star=document.createElement("i");
  star.textContent=j%3?"·":"✦";
  star.style.cssText="left:"+Math.random()*98+"%;top:"+Math.random()*85+"%;font-size:"+(9+Math.random()*16)+"px;animation-delay:-"+Math.random()*4+"s";
  $("#sky").append(star);
}
function celebrate(){
  if(reduced) return;
  for(let j=0;j<42;j++){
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
  clearTimeout(openTimer);
  $("#intro").classList.remove("opening");
  furthest=Math.max(furthest,n);
  all("nav button").forEach((step,i)=>{
    step.disabled=i>furthest;
    step.setAttribute("aria-current",i===n?"step":"false");
  });
  if(n===1)tick();
  if(n===3){startLetter();coat()}
  if(n!==2)$("#flight").setAttribute("hidden","");
  window.scrollTo(0,0);
  const heading=pages[n].querySelector("h1,h2");
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
}
all("[data-next]").forEach(btn=>btn.onclick=()=>show(page+1));

$("#restart").onclick=()=>location.reload();

$("#open").onclick=$("#envelope").onclick=()=>{
  if($("#intro").classList.contains("opening"))return;
  $("#intro").classList.add("opening");
  
  celebrate();
  openTimer=setTimeout(()=>show(1),reduced?0:1400);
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
    $("#send").hidden=false;
  }
}
candles.forEach((c,i)=>{
  c.textContent=String(age)[i] || "";
  c.onclick=()=>blow(c);
});
$("#wish").onclick=()=>blow();
$("#send").onclick=()=>{
  $("#send").hidden=true;
  $("#result").textContent=copy("welcome");
  $("#result").nextElementSibling.hidden=false;
  if(reduced)return;
  const lantern=$("#flight");

  lantern.removeAttribute("hidden");
  const flight=lantern.animate([
    {transform:"translate3d(0,0,0) scale(.65)",opacity:0},
    {transform:"translate3d(-18px,-12vh,0) rotate(-6deg)",opacity:1,offset:.22},
    {transform:"translate3d(30px,-35vh,0) rotate(5deg) scale(.84)",opacity:1,offset:.66},
    {transform:"translate3d(-12px,-69vh,0) scale(.32)",opacity:0}
  ],{duration:3400,easing:"ease-in-out"});
  flight.onfinish=()=>lantern.setAttribute("hidden","");
};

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
  if(canvas.hidden)return;
  $("#percent").textContent="100%";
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
  if(!pending)pending=setTimeout(measure,80);
}
canvas.onpointerdown=e=>{active=true;canvas.setPointerCapture(e.pointerId);scratch(e)};
canvas.onpointermove=scratch;
canvas.onpointercancel=()=>active=false;
let pending;
function measure(){
  clearTimeout(pending);
  pending=null;
  if(canvas.hidden||!canvas.width)return;
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let erased=0;
  for(let i=3;i<pixels.length;i+=68)erased+=255-pixels[i];
  const percentage=100*erased/(255*Math.ceil(pixels.length/68));
  $("#percent").textContent=Math.floor(percentage)+"%";
  if(percentage>55)reveal();
}
canvas.onpointerup=()=>{active=false;measure()};
show(0);
window.addEventListener("scroll",()=>document.body.classList.toggle("scrolled",scrollY>4),{passive:true});

