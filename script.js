const CONFIG = {
  "next": "Next Page",
  "skip": "Show Full Letter",
  "again": "Read Again From Page 1",
  "letter": "Happy 18th birthday, my love Meryem. Everyone you love came by to celebrate you, and I saved the last page just for us. Watching you turn 18 and grow into the wonderful person you are makes me happier than words can ever hold. You turn my ordinary days into blue skies, soft clouds, and quiet magic. Thank you for your laugh, your sweetness, and for being mine. Wherever 18 takes you, my hand is right here waiting for yours. Forever yours, Reda.",
  "pages": [
    {
      "title": "Happy 18th, Meryem!",
      "subtitle": "A birthday story from Reda",
      "speakers": [
        {
          "name": "Hanako-kun",
          "image": "assets/p1-hanako.png",
          "line": "Eighteen already, Meryem?! Look at you all grown up—even the Seven Mysteries are cheering for you today!"
        },
        {
          "name": "Nene Yashiro",
          "image": "assets/p1-nene.png",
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
          "image": "assets/p2-sayori.png",
          "line": "Yay, happy 18th Meryem! I brought the biggest gift box because you’re officially all grown up now!"
        },
        {
          "name": "Natsuki",
          "image": "assets/p2-natsuki.png",
          "line": "I baked these cupcakes just for your 18th birthday! Don’t get used to it—I’m just really happy for you!"
        },
        {
          "name": "Yuri",
          "image": "assets/p2-yuri.png",
          "line": "Happy 18th, Meryem. Turning eighteen is such a graceful milestone, and I brought this cake to celebrate you."
        },
        {
          "name": "Monika",
          "image": "assets/p2-monika.png",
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
          "image": "assets/p3-marinette.png",
          "line": "Happy 18th birthday, Meryem! Seeing you grow into eighteen feels like watching something truly miraculous!"
        },
        {
          "name": "Cat Noir",
          "image": "assets/p3-catnoir.png",
          "line": "Purr-fect milestone, Meryem! Eighteen looks amazing on you—we’re both so proud and happy for you!"
        }
      ]
    },
    {
      "title": "A Homemade Birthday",
      "subtitle": "A slice of happiness",
      "speakers": [
        {
          "name": "Omori",
          "image": "assets/p4-omori.png",
          "line": "...Happy 18th, Meryem. You grew up really well. I’m glad today is bright for you."
        },
        {
          "name": "Hero",
          "image": "assets/p4-hero.png",
          "line": "Happy 18th birthday, Meryem! I made a fresh cake to celebrate—I’m genuinely so happy to see you reach 18!"
        }
      ]
    },
    {
      "title": "A Cloud Full of Love",
      "subtitle": "One last birthday wish",
      "speakers": [
        {
          "name": "Cinnamoroll",
          "image": "assets/p5-cinnamoroll.png",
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
const scene = $("#scene");
const pages = CONFIG.pages;
let current = 0;
let timer;
let fullLetter = false;

function element(tag, className, content) {
  const node = document.createElement(tag);
  node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

for (let i = 0; i < 55; i++) {
  const star = element("i", i % 7 ? "star" : "star heart", i % 7 ? (i % 3 ? "·" : "✦") : "♥");
  star.style.left = (i * 37 % 98) + "%";
  star.style.top = (i * 53 % 89) + "%";
  star.style.animationDelay = -(i % 9) + "s";
  $("#sky").append(star);
}
pages.forEach(() => $("#marks").append(element("i", "")));

function conversation(speakers) {
  const group = element("div", "cast count-" + speakers.length);
  speakers.forEach(({ name, image, line }, index) => {
    const speaker = element("div", "speaker");
    const portrait = element("img", "portrait");
    portrait.alt = name;
    portrait.src = image;
    portrait.draggable = false;
    const bubble = element("div", "bubble");
    bubble.style.setProperty("--delay", (0.18 + 0.38 * index) + "s");
    bubble.append(element("h2", "speaker-name", name), element("p", "line", line));
    speaker.append(portrait, bubble);
    group.append(speaker);
  });
  return group;
}

function writeLetter() {
  const card = element("div", "letter");
  const text = element("p", "message");
  const skip = element("button", "skip", CONFIG.skip);
  const letter = CONFIG.letter.replace(" Watching", "\n\nWatching")
    .replace(" You turn", "\n\nYou turn").replace(" Forever", "\n\nForever");
  const ink = element("span", "ink"); text.dataset.letter = letter; text.append(ink);
  const finish = () => {
    clearInterval(timer);
    fullLetter = true;
    ink.textContent = letter;
    skip.hidden = true;
  };
  skip.onclick = finish;
  card.append(skip, text);
  if (fullLetter || reduced.matches) finish();
  else {
    let end = 0;
    timer = setInterval(() => {
      ink.textContent = letter.slice(0, ++end);
      if (end >= letter.length) finish();
    }, 25);
  }
  return card;
}

function render(index) {
  if (index < 0 || index >= pages.length) return;
  clearInterval(timer);
  current = index;
  const page = pages[index];
  const last = index === pages.length - 1;
  document.body.dataset.page = index + 1;
  $("#page").textContent = (index + 1) + " / " + pages.length;
  Array.from($("#marks").children).forEach((mark, i) => {
    mark.className = i === index ? "active" : i < index ? "read" : "";
  });
  const heading = element("h1", "title", page.title);
  heading.tabIndex = -1;
  const content = element("div", "spread");
  content.append(element("div", "kicker", page.subtitle), heading,
    last ? writeLetter() : conversation(page.speakers));
  scene.replaceChildren(content);
  $("#back").disabled = index === 0;
  $("#next").textContent = last ? CONFIG.again : CONFIG.next;
  $("#viewport").scrollTop = 0;
  heading.focus({preventScroll:true});
  // Warm the next spread without delaying the current one.
  for (const speaker of pages[index + 1]?.speakers || []) {
    const preload = new Image();
    preload.fetchPriority = "low";
    preload.src = speaker.image;
  }
}

$("#back").onclick = () => render(current - 1);
$("#next").onclick = () => {
  if (current === pages.length - 1) fullLetter = false;
  render((current + 1) % pages.length);
};
document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key === "ArrowLeft") render(current - 1);
  if (event.key === "ArrowRight") render(current + 1);
});
render(0);

