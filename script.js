/* =========================================================
   ✏️  EDIT THIS PART — everything personal lives here
   ========================================================= */
const CONFIG = {
  herName: "Princey", // her name / nickname
  fromName: "Srishti", // your name, shown at the end of the letter

  // Optional: your own song. Put an mp3 in this folder and write its name here,
  // for example "music.mp3". Leave it empty to use the built-in soft music-box tune.
  musicFile: "",

  // Gift 1: put her photos in the "images" folder and list them here
  photos: [
    {
      src: "images/image1.jpeg",
      caption: "Princey the Taj Conqueror 🐧",
    },
    { src: "images/image2.jpeg", caption: "Dadi has an eye on you dude 😂" },
    { src: "images/image3.jpeg", caption: "Really lacking the pictures with you..had to use this one!" },
    { src: "images/image4.jpeg", caption: "The cutiepie 😘" },
    {
      src: "images/image5.jpeg",
      caption: "The cake paglu😜",
    },
    { src: "images/image6.jpeg", caption: "The perfect family !" },
  ],

  // Gift 2: your birthday message (each string is one paragraph)
  message: [
    "Happiest Birthday Darling! 🎂",
    "Wishing you a day filled with love, laughter, and all the things that make you happiest (It does not mean to irritate your brother though!😁). You deserve nothing but the best on your special day and always.",
    "I hope this year brings you everything you wish for. Stay as sweet and fun as a penguin sliding on the ice! 🐧",
  ],

  // Gift 3: your heart notes for her. Write as many as you like (2 or 3 works great).
  // Use \n for a new line inside a note.
  heartNotes: [
    {
      title: "You are a sweetheart dear!",
      text: "Honestly telling you , if you would have asked me a few years back, I would have chosen you as a very rude person. But with time now, as I have interacted with you guys I can say that you are one of the sweetest persons I know. You are a sweetheart and I love you for that.",
    },
    {
      title: "What I wish for you",
      text: "I wish you all the very best for all your future endeavours that includes cracking your CSE exam too.The intellience , hardwork and potential you possess is enough to make you reach the heights of success.I wish you all the happiness and love in the world. May you always be surrounded by people who love and care for you.",
    },
    {
      title: "Why did I make this?",
      text: "So , basically one day while scrolling through youtube shorts I came across a video where a girl made a birthday surprise for her bestie and I thought of making one too..and the nearest birthday was of yours. So here it is, a small surprise for you on your birthday. Hope you like it.",
    },
  ],
};
/* ========================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Show exactly one screen. The old one slides away, the new one slides, zooms or fades in,
// and the page theme (morning / night / cozy room / night finale) changes with it.
let screenToken = 0;
const ENTER = {
  welcome: "fade",
  gifts: "zoom",
  cake: "right",
  wish: "right",
  finale: "zoom",
};
function showScreen(id, opts = {}) {
  const next = document.getElementById(id);
  const cur = $(".screen.active");
  const token = ++screenToken;
  const cl = document.body.classList;
  cl.toggle("night", id === "welcome");
  cl.toggle("room", id === "cake" || id === "wish");
  cl.toggle("finale", id === "finale");
  cl.toggle("calm", id === "cake" || id === "wish");
  if (id === "welcome") fxStart();
  if (id === "finale") fwStart();
  const swap = () => {
    if (token !== screenToken) return;
    $$(".screen").forEach((s) => {
      s.classList.remove("leaving", "in-zoom", "in-right", "in-fade");
      s.classList.toggle("active", s === next);
    });
    next.classList.add("in-" + (ENTER[id] || "fade"));
  };
  if (cur && cur !== next && !opts.instant && !reduceMotion) {
    cur.classList.add("leaving");
    setTimeout(swap, 260);
  } else {
    swap();
  }
}

/* ---------- Title ---------- */
// The title appears letter by letter (the CSS handles the timing)
function renderTitle() {
  const title = $("#title");
  const text = `Hi ${CONFIG.herName}! 🐧`;
  title.setAttribute("aria-label", text);
  title.textContent = "";
  let i = 0;
  text.split(" ").forEach((word, wi, words) => {
    const w = document.createElement("span");
    w.className = "w";
    w.setAttribute("aria-hidden", "true");
    for (const chr of Array.from(word)) {
      const c = document.createElement("span");
      c.className = "ch";
      c.style.setProperty("--i", i++);
      c.textContent = chr;
      w.appendChild(c);
    }
    title.appendChild(w);
    if (wi < words.length - 1) title.appendChild(document.createTextNode(" "));
  });
}
renderTitle();
document.title = `Happy Birthday ${CONFIG.herName}! 🐧`;

/* ---------- Falling snow / penguin background ---------- */
(function floaties() {
  const box = $("#floaties");
  const icons = ["🐧", "❄️", "🐟", "❄️", "🧊"];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.textContent = icons[i % icons.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 18 + Math.random() * 20 + "px";
    s.style.animationDuration = 10 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 15 + "s";
    box.appendChild(s);
  }
})();

/* ---------- Bunting across the top ---------- */
function drawBunting() {
  const W = window.innerWidth;
  const sag = 34;
  const H = sag / 2 + 52;
  const colors = ["#ff8fa3", "#ffd166", "#4aa3df", "#8ecae6", "#c8a2e8"];
  const n = Math.max(6, Math.floor(W / 46));
  let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <path d="M0 0 Q${W / 2} ${sag} ${W} 0" fill="none" stroke="#222" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = t * W;
    const y = 2 * (1 - t) * t * sag;
    svg += `<polygon class="flag" points="${x - 15},${y} ${x + 15},${y} ${x},${y + 32}"
      fill="${colors[i % colors.length]}" stroke="#222" stroke-width="1.5" stroke-linejoin="round"
      style="animation-delay:${(i % 5) * 0.3}s"/>`;
  }
  svg += "</svg>";
  $("#bunting").innerHTML = svg;
}
drawBunting();
window.addEventListener("resize", drawBunting);

/* ---------- Confetti ---------- */
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let running = false;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function burst(
  count = 150,
  x = window.innerWidth / 2,
  y = window.innerHeight / 3,
) {
  const colors = ["#4aa3df", "#ffb6c1", "#ffd166", "#222", "#8ecae6", "#fff"];
  for (let i = 0; i < count; i++) {
    pieces.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 2,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.3,
    });
  }
  if (!running) {
    running = true;
    requestAnimationFrame(tick);
  }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of pieces) {
    p.vy += 0.25;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }
  pieces = pieces.filter((p) => p.y < window.innerHeight + 20);
  if (pieces.length) requestAnimationFrame(tick);
  else {
    running = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/* ---------- Balloons you can pop ---------- */
const balloonBox = $("#balloons");
const balloonColors = [
  "#ff8fa3",
  "#ffd166",
  "#8ecae6",
  "#b8e0a0",
  "#c8a2e8",
  "#ffb6c1",
];
let balloonCount = 0;

function spawnBalloon() {
  if (balloonCount >= 7) return;
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.setProperty(
    "--c",
    balloonColors[Math.floor(Math.random() * balloonColors.length)],
  );
  b.style.left = 4 + Math.random() * 88 + "%";
  b.style.animationDuration = 9 + Math.random() * 7 + "s";
  balloonCount++;

  const remove = () => {
    if (b.isConnected) {
      b.remove();
      balloonCount--;
    }
  };
  b.addEventListener("animationend", remove);
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const r = b.getBoundingClientRect();
    burst(28, r.left + r.width / 2, r.top + r.height / 2);
    remove();
  });
  balloonBox.appendChild(b);
}
for (let i = 0; i < 4; i++) setTimeout(spawnBalloon, i * 700);
setInterval(spawnBalloon, 2200);

/* ---------- Welcome screen buttons ---------- */
const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");

yesBtn.addEventListener("click", () => {
  startMusic();
  if (yesBtn.disabled) return;
  yesBtn.disabled = true;
  const r = yesBtn.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const flash = $("#flash");
  flash.style.setProperty("--fx", cx + "px");
  flash.style.setProperty("--fy", cy + "px");
  flash.classList.remove("go");
  void flash.offsetWidth;
  flash.classList.add("go");
  magicBurst(cx, cy, 40, 220);
  // the bright flash covers the switch: night turns into morning
  setTimeout(
    () => {
      document.body.classList.remove("night");
      showScreen("gifts", { instant: true });
      burst(180);
      yesBtn.disabled = false;
    },
    reduceMotion ? 0 : 520,
  );
});

// The "Not yet" button playfully runs away
const noTexts = [
  "Not yet 🙈",
  "Are you sure? 🥺",
  "Pleaseee 🐧",
  "Just click Yes! 😄",
  "You can't escape! 😂",
];
let noCount = 0;
function dodge() {
  noCount++;
  noBtn.textContent = noTexts[Math.min(noCount, noTexts.length - 1)];
  const x = (Math.random() - 0.5) * 220;
  const y = (Math.random() - 0.5) * 120;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  holdMood("sad", 1700);
}
noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    dodge();
  },
  { passive: false },
);
noBtn.addEventListener("click", dodge);

/* ---------- Gift 1: Memory Lane slideshow ---------- */
function buildMemories() {
  const slides = CONFIG.photos
    .map(
      (p, n) => `
    <figure class="slide${n === 0 ? " active" : ""}">
      <img src="${p.src}" alt="${p.caption}" draggable="false">
      <figcaption>${p.caption}</figcaption>
    </figure>`,
    )
    .join("");
  const dots = CONFIG.photos
    .map(
      (_, n) =>
        `<button class="dot${n === 0 ? " active" : ""}" aria-label="Photo ${n + 1}"></button>`,
    )
    .join("");
  return `<h3>📸 Memory Lane</h3>
    <div class="slider">
      <div class="slides">${slides}</div>
      <button class="nav prev" aria-label="Previous">‹</button>
      <button class="nav next" aria-label="Next">›</button>
    </div>
    <div class="dots">${dots}</div>
    <p class="hint">Swipe or use the arrows 💙</p>`;
}

function initSlider(root) {
  // Missing photo? Show a friendly placeholder instead of a broken image
  $$("img", root).forEach((img) => {
    img.addEventListener("error", () => {
      const ph = document.createElement("div");
      ph.className = "placeholder";
      ph.innerHTML = `🐧<br>Add photo<small>${img.getAttribute("src")}</small>`;
      img.replaceWith(ph);
    });
  });

  const slides = $$(".slide", root);
  const dots = $$(".dot", root);
  const slider = $(".slider", root);
  if (slides.length < 2) {
    $$(".nav", root).forEach((n) => n.remove());
    $(".dots", root).remove();
    return null;
  }

  let i = 0;
  let timer = null;
  let startX = null;

  const go = (n) => {
    slides[i].classList.remove("active");
    dots[i].classList.remove("active");
    i = (n + slides.length) % slides.length;
    slides[i].classList.add("active");
    dots[i].classList.add("active");
  };
  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 4500);
  };
  const move = (d) => {
    go(i + d);
    restart();
  };

  $(".prev", root).addEventListener("click", () => move(-1));
  $(".next", root).addEventListener("click", () => move(1));
  dots.forEach((d, n) =>
    d.addEventListener("click", () => {
      go(n);
      restart();
    }),
  );

  // Swipe (works with touch and mouse drag)
  slider.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
  });
  slider.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
  });
  slider.addEventListener("pointercancel", () => {
    startX = null;
  });

  const onKey = (e) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };
  document.addEventListener("keydown", onKey);

  restart();
  return () => {
    clearInterval(timer);
    document.removeEventListener("keydown", onKey);
  };
}

/* ---------- Gift 2: typewriter message ---------- */
function buildMessage() {
  return `<h3>💌 A Special Message</h3>
    <div class="letter" id="letter"></div>
    <p class="hint">Tap the letter to skip the typing</p>`;
}

function typewriter(root, lines, speed = 28) {
  let stopped = false;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const makeP = (l) => {
    const p = document.createElement("p");
    if (l.cls) p.className = l.cls;
    p.textContent = l.text;
    return p;
  };
  const cursor = document.createElement("span");
  cursor.className = "cursor";

  (async () => {
    for (const l of lines) {
      const p = makeP({ cls: l.cls, text: "" });
      const tn = document.createTextNode("");
      p.append(tn, cursor);
      root.appendChild(p);
      for (const ch of Array.from(l.text)) {
        if (stopped) return;
        tn.data += ch;
        await sleep(ch === "." || ch === "!" ? speed * 6 : speed);
      }
      await sleep(350);
      if (stopped) return;
    }
    stopped = true;
    cursor.remove();
  })();

  return {
    skip() {
      if (stopped) return;
      stopped = true;
      root.innerHTML = "";
      lines.forEach((l) => root.appendChild(makeP(l)));
    },
    cancel() {
      stopped = true;
    },
  };
}

function initMessage(root) {
  const letter = $("#letter", root);
  const lines = [
    ...CONFIG.message.map((text) => ({ text, cls: "" })),
    { text: `With lots of love,\n${CONFIG.fromName} 🐧`, cls: "sign" },
  ];
  const tw = typewriter(letter, lines);
  letter.addEventListener("click", tw.skip);
  return tw.cancel;
}

/* ---------- Gift 3: notes from the heart ---------- */
const esc = (str) =>
  String(str).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

function buildSurprise() {
  const cards = CONFIG.heartNotes
    .map(
      (n) => `
    <div class="note-card">
      <button class="note-head" aria-expanded="false">
        <svg class="env-folds" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 L50 48 L100 100" fill="none" stroke="rgba(90,60,20,.28)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
        <svg class="env-flap" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 100,0 50,60" fill="#e6c488" stroke="#222" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
        <span class="env-seal">♥</span>
        <span class="note-title">${esc(n.title)}</span>
        <span class="note-tap">tap to open</span>
      </button>
      <div class="note-body"><div class="note-inner"><p>${esc(n.text)}</p></div></div>
    </div>`,
    )
    .join("");
  return `<h3>💖 Notes From My Heart</h3>
    <div class="note-list">${cards}</div>
    <p class="note-sign">With all my love,<br>${esc(CONFIG.fromName)} 🐧</p>
    <p class="hint">Tap each envelope to open it 💌</p>`;
}

function initSurprise(root) {
  $$(".note-card", root).forEach((card) => {
    const head = $(".note-head", card);
    head.addEventListener("click", () => {
      const open = card.classList.toggle("open");
      head.setAttribute("aria-expanded", String(open));
      $(".note-tap", card).textContent = open ? "tap to close" : "tap to open";
      if (open) {
        const r = head.getBoundingClientRect();
        burst(30, r.left + 40, r.top + r.height / 2);
      }
    });
  });
  return null;
}

/* ---------- Modal ---------- */
const modal = $("#modal");
const modalBody = $("#modalBody");
const builders = {
  memories: buildMemories,
  message: buildMessage,
  surprise: buildSurprise,
};
const setups = {
  memories: initSlider,
  message: initMessage,
  surprise: initSurprise,
};
let cleanup = null;
let finaleShown = false;

function openModal(key) {
  modalBody.innerHTML = builders[key]();
  modal.classList.remove("hidden");
  $(".modal-card", modal).scrollTop = 0;
  cleanup = setups[key](modalBody);
}

function closeModal() {
  if (modal.classList.contains("hidden")) return;
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
  modal.classList.add("hidden");
  modalBody.innerHTML = "";
  if (opened.size === 3 && !finaleShown) {
    finaleShown = true;
    burst(120);
    setTimeout(showCake, 1000);
  }
}
$("#closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    quitGame();
  }
});

/* ---------- Gifts: lid flies off, sparkles, then the popup ---------- */
const opened = new Set();

function sparkle(box) {
  const icons = ["✨", "⭐", "💖", "🎉", "🐧"];
  const n = 10;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.textContent = icons[i % icons.length];
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const r = 50 + Math.random() * 40;
    s.style.setProperty("--dx", Math.cos(a) * r + "px");
    s.style.setProperty("--dy", Math.sin(a) * r - 20 + "px");
    box.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

$$(".gift").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.gift;
    if (btn.classList.contains("opening")) return;

    // Already opened before? Just show it again
    if (btn.classList.contains("opened")) {
      openModal(key);
      return;
    }

    btn.classList.add("opening");
    sparkle($(".sparks", btn));
    const r = btn.getBoundingClientRect();
    burst(50, r.left + r.width / 2, r.top + r.height / 3);

    setTimeout(() => {
      btn.classList.remove("opening");
      btn.classList.add("opened");
      opened.add(key);
      updateProgress();
      openModal(key);
    }, 800);
  });
});

function updateProgress() {
  const el = $("#progress");
  if (opened.size === 3)
    el.textContent = `Happy Birthday ${CONFIG.herName}! 🎂🐧💙`;
  else el.textContent = `${opened.size} of 3 gifts opened`;
}

/* ---------- Finale: big penguin hug + Replay ---------- */
function showFinale() {
  renderFinaleTitle();
  showScreen("finale");
  burst(250);
}

// Tap the penguin for a squeeze + hearts
const hugWrap = $("#hugWrap");
hugWrap.addEventListener("click", () => {
  hugWrap.classList.remove("squeeze");
  void hugWrap.offsetWidth; // restart the animation
  hugWrap.classList.add("squeeze");
  const r = hugWrap.getBoundingClientRect();
  burst(40, r.left + r.width / 2, r.top + r.height / 2);
  showBubble(hugWrap, pick(["Hug! 🤗", "Squeeeeze! 🥰", "Love you! 💙"]));
  giggleSound();
});

$("#replayBtn").addEventListener("click", () => {
  opened.clear();
  finaleShown = false;
  $$(".gift").forEach((g) => g.classList.remove("opening", "opened"));
  $("#progress").textContent = "";
  noCount = 0;
  noBtn.textContent = noTexts[0];
  noBtn.style.transform = "";
  resetCake();
  resetWish();
  setMood("");
  showScreen("welcome");
});

/* =========================================================
   Penguin that follows her: eyes track the cursor / finger,
   and the penguin giggles when tapped
   ========================================================= */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const trackers = $$(".pet-track").map((svg) => ({
  svg,
  hx: Number(svg.dataset.hx),
  hy: Number(svg.dataset.hy),
  max: Number(svg.dataset.max),
  pupils: $$(".blink", svg).map((c) => ({
    c,
    x: Number(c.getAttribute("cx")),
    y: Number(c.getAttribute("cy")),
  })),
}));

function lookAt(px, py) {
  for (const t of trackers) {
    const r = t.svg.getBoundingClientRect();
    if (!r.width) continue; // screen not visible
    const vb = t.svg.viewBox.baseVal;
    const s = r.width / vb.width;
    const cx = r.left + (t.hx - vb.x) * s;
    const cy = r.top + (t.hy - vb.y) * s;
    const dx = px - cx;
    const dy = py - cy;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 120) * t.max;
    for (const p of t.pupils) {
      p.c.setAttribute("cx", p.x + (dx / d) * k);
      p.c.setAttribute("cy", p.y + (dy / d) * k);
    }
  }
}
function resetEyes() {
  for (const t of trackers) {
    for (const p of t.pupils) {
      p.c.setAttribute("cx", p.x);
      p.c.setAttribute("cy", p.y);
    }
  }
}
window.addEventListener("pointermove", (e) => lookAt(e.clientX, e.clientY));
window.addEventListener("pointerdown", (e) => lookAt(e.clientX, e.clientY));
document.documentElement.addEventListener("mouseleave", resetEyes);

// A tiny synthesized giggle (no sound files needed)
let audioCtx = null;
function giggleSound() {
  try {
    audioCtx =
      audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audioCtx.currentTime;
    for (let i = 0; i < 4; i++) {
      const t = t0 + i * 0.09;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      const f = 650 + Math.random() * 250 + (i % 2) * 120;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.35, t + 0.07);
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.exponentialRampToValueAtTime(0.09, t + 0.015);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      osc.connect(amp).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    }
  } catch (err) {
    /* sound is optional */
  }
}

function showBubble(el, text) {
  const r = el.getBoundingClientRect();
  const b = document.createElement("div");
  b.className = "bubble";
  b.textContent = text;
  b.style.left = r.left + r.width / 2 + "px";
  b.style.top = Math.max(70, r.top + r.height * 0.1) + "px";
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 1500);
}

const giggles = [
  "Hehe! 🤭",
  "Tee-hee! 😆",
  "Hiii! 👋",
  "Hehe, that tickles! 🐧",
  "You found me! 💙",
  "Happy Birthday! 🎉",
];
$$(".pet").forEach((pet) => {
  pet.addEventListener("click", () => {
    pet.classList.remove("giggle");
    void pet.offsetWidth; // restart the animation
    pet.classList.add("giggle");
    setTimeout(() => pet.classList.remove("giggle"), 900);
    showBubble(pet, pick(giggles));
    giggleSound();
  });
});

/* =========================================================
   Mini-game: Catch the Fish (20 seconds)
   ========================================================= */
const GAME_SECONDS = 20;
const PET_W = 110;
const gameEl = $("#game");
const gField = $("#gField");
const gPet = $("#gPet");
const gStart = $("#gStart");
const gEnd = $("#gEnd");
const gScoreEl = $("#gScore");
const gTimeEl = $("#gTime");
let gs = null; // game state while playing
let bestScore = 0;

const placePet = (x) => {
  gPet.style.transform = `translateX(${x - PET_W / 2}px)`;
};
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function resetGameView() {
  $$(".fish, .plus", gField).forEach((el) => el.remove());
  gScoreEl.textContent = "🐟 0";
  gTimeEl.textContent = `⏱ ${GAME_SECONDS}`;
}

function openGame() {
  gameEl.classList.remove("hidden");
  gStart.classList.remove("hidden");
  gEnd.classList.add("hidden");
  resetGameView();
  placePet(gField.clientWidth / 2);
}

function stopGame() {
  if (gs) {
    cancelAnimationFrame(gs.raf);
    gs = null;
  }
}

function quitGame() {
  if (gameEl.classList.contains("hidden")) return;
  stopGame();
  gameEl.classList.add("hidden");
}

function startGame() {
  stopGame();
  resetGameView();
  gStart.classList.add("hidden");
  gEnd.classList.add("hidden");
  const W = gField.clientWidth;
  const now = performance.now();
  gs = {
    score: 0,
    start: now,
    last: now,
    spawnIn: 300,
    fishes: [],
    x: W / 2,
    targetX: W / 2,
    keys: {},
    raf: 0,
  };
  gs.raf = requestAnimationFrame(gameLoop);
}

const FISH_W = 30;
const FISH_H = 44;
const fishSvg = (gold) => {
  const c = gold ? "#ffd166" : "#8ecae6";
  const d = gold ? "#e8a200" : "#4a9fd0";
  return `<svg viewBox="0 0 30 44" width="30" height="44"><polygon points="15,16 3,1 27,1" fill="${c}" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="15" cy="28" rx="10" ry="15" fill="${c}" stroke="#222" stroke-width="2.5"/><path d="M8 24 Q15 28 22 24" fill="none" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/><path d="M8 31 Q15 35 22 31" fill="none" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="37" r="2" fill="#222"/></svg>`;
};

function spawnFish(W, elapsed) {
  const gold = Math.random() < 0.15;
  const el = document.createElement("div");
  el.className = "fish" + (gold ? " gold" : "");
  el.innerHTML = fishSvg(gold);
  const x = 10 + Math.random() * Math.max(10, W - FISH_W - 20);
  const s = {
    el,
    x,
    y: -FISH_H - 6,
    vy: 170 + elapsed * 7 + Math.random() * 80,
    gold,
  };
  el.style.transform = `translate(${x}px, ${s.y}px)`;
  gField.appendChild(el);
  gs.fishes.push(s);
}

function gameLoop(now) {
  if (!gs) return;
  const dt = Math.min(0.05, (now - gs.last) / 1000);
  gs.last = now;
  const elapsed = (now - gs.start) / 1000;
  const left = Math.max(0, GAME_SECONDS - elapsed);
  const W = gField.clientWidth;
  const H = gField.clientHeight;

  // move the penguin (finger / mouse sets targetX, arrow keys nudge it)
  if (gs.keys.ArrowLeft) gs.targetX -= 650 * dt;
  if (gs.keys.ArrowRight) gs.targetX += 650 * dt;
  gs.targetX = clamp(gs.targetX, PET_W / 2, W - PET_W / 2);
  gs.x += (gs.targetX - gs.x) * Math.min(1, dt * 18);
  placePet(gs.x);

  // drop new fish (a little faster as time goes on)
  gs.spawnIn -= dt * 1000;
  if (left > 0 && gs.spawnIn <= 0) {
    spawnFish(W, elapsed);
    gs.spawnIn = Math.max(380, 800 - elapsed * 18) + Math.random() * 250;
  }

  // move fish, catch or miss
  const petTop = H - 24 - PET_W;
  gs.fishes = gs.fishes.filter((s) => {
    s.y += s.vy * dt;
    s.el.style.transform = `translate(${s.x}px, ${s.y}px)`;
    const cx = s.x + FISH_W / 2;
    const caught =
      s.y + FISH_H >= petTop + 22 &&
      s.y <= petTop + 80 &&
      Math.abs(cx - gs.x) < 40;
    if (caught) {
      gs.score += s.gold ? 3 : 1;
      gScoreEl.textContent = `🐟 ${gs.score}`;
      const plus = document.createElement("div");
      plus.className = "plus";
      plus.textContent = s.gold ? "+3 ✨" : "+1";
      plus.style.left = s.x + "px";
      plus.style.top = petTop - 10 + "px";
      plus.style.color = s.gold ? "#c98a00" : "#1f6a9a";
      gField.appendChild(plus);
      setTimeout(() => plus.remove(), 800);
      gPet.classList.remove("chomp");
      void gPet.offsetWidth;
      gPet.classList.add("chomp");
      s.el.remove();
      return false;
    }
    if (s.y > H) {
      s.el.remove();
      return false;
    }
    return true;
  });

  gTimeEl.textContent = `⏱ ${Math.ceil(left)}`;
  if (left <= 0) {
    endGame();
    return;
  }
  gs.raf = requestAnimationFrame(gameLoop);
}

function endGame() {
  const score = gs.score;
  stopGame();
  $$(".fish", gField).forEach((el) => el.remove());
  bestScore = Math.max(bestScore, score);
  $("#gResult").textContent =
    `You scored ${score}, best ${CONFIG.herName} ever! 🐧💙`;
  $("#gBest").textContent = `Best score: ${bestScore}`;
  gEnd.classList.remove("hidden");
  burst(120);
}

const moveTo = (e) => {
  if (!gs) return;
  const r = gField.getBoundingClientRect();
  gs.targetX = e.clientX - r.left;
};
gField.addEventListener("pointermove", moveTo);
gField.addEventListener("pointerdown", moveTo);
window.addEventListener("keydown", (e) => {
  if (gs && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    gs.keys[e.key] = true;
    e.preventDefault();
  }
});
window.addEventListener("keyup", (e) => {
  if (gs) gs.keys[e.key] = false;
});

$("#playBtn").addEventListener("click", openGame);
$("#gGo").addEventListener("click", startGame);
$("#gAgain").addEventListener("click", startGame);
$("#gBack").addEventListener("click", quitGame);
$("#gQuit").addEventListener("click", quitGame);

/* =========================================================
   Shared audio helpers
   ========================================================= */
function getAudio() {
  audioCtx =
    audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// soft "puff" when a candle goes out
function puffSound() {
  try {
    const ctx = getAudio();
    const len = Math.floor(ctx.sampleRate * 0.18);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++)
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    const amp = ctx.createGain();
    amp.gain.value = 0.25;
    src.connect(filter).connect(amp).connect(ctx.destination);
    src.start();
  } catch (err) {
    /* sound is optional */
  }
}

/* =========================================================
   Background music: a soft music-box loop with a mute button
   (or your own mp3 via CONFIG.musicFile)
   ========================================================= */
const music = {
  on: false,
  muted: false,
  ducked: false,
  gain: null,
  el: null,
  timer: null,
  nextTime: 0,
  step: 0,
};
const musicBtn = $("#musicBtn");
const BPM = 84;
const EIGHTH = 60 / BPM / 2;
// four gentle chords (MIDI note numbers): C, Am, F, G
const CHORDS = [
  [48, 55, 60, 64, 67, 72],
  [45, 52, 57, 60, 64, 69],
  [41, 48, 53, 57, 60, 65],
  [43, 50, 55, 59, 62, 67],
];
const ARP = [0, 2, 3, 4, 5, 4, 3, 2];

function applyMusicVolume() {
  const vol = music.muted || music.ducked ? 0 : 1;
  if (music.gain && audioCtx)
    music.gain.gain.setTargetAtTime(vol * 0.5, audioCtx.currentTime, 0.08);
  if (music.el) music.el.volume = vol * 0.45;
}
function duckMusic(on) {
  music.ducked = on;
  applyMusicVolume();
}

function musicTone(midi, t, dur, vol, bell) {
  const ctx = audioCtx;
  const f = 440 * Math.pow(2, (midi - 69) / 12);
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  amp.connect(music.gain);

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = f;
  osc.connect(amp);
  osc.start(t);
  osc.stop(t + dur + 0.05);

  if (bell) {
    // little shimmer one octave up, like a music box
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.value = f * 2;
    g2.gain.value = 0.25;
    osc2.connect(g2).connect(amp);
    osc2.start(t);
    osc2.stop(t + dur + 0.05);
  }
}

function scheduleMusic() {
  if (!audioCtx) return;
  while (music.nextTime < audioCtx.currentTime + 1.0) {
    const bar = Math.floor(music.step / 8) % CHORDS.length;
    const i = music.step % 8;
    const chord = CHORDS[bar];
    const t = music.nextTime;
    if (i === 0) musicTone(chord[0], t, 2.4, 0.09, false); // soft bass note
    musicTone(chord[ARP[i]], t, 1.4, 0.07, true); // arpeggio
    if ((i === 0 || i === 4) && Math.random() < 0.7) {
      // sparkly melody note
      musicTone(
        chord[3 + Math.floor(Math.random() * 3)] + 12,
        t,
        1.8,
        0.05,
        true,
      );
    }
    music.nextTime += EIGHTH;
    music.step++;
  }
}

function startSynth() {
  const ctx = getAudio();
  music.gain = ctx.createGain();
  music.gain.gain.value = 0.5;
  // gentle echo
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.3;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.32;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  music.gain.connect(ctx.destination);
  music.gain.connect(delay);
  delay.connect(feedback).connect(delay);
  delay.connect(wet).connect(ctx.destination);
  music.nextTime = ctx.currentTime + 0.1;
  music.step = 0;
  music.timer = setInterval(scheduleMusic, 250);
  scheduleMusic();
}

function startMusic() {
  if (music.on) return;
  music.on = true;
  try {
    if (CONFIG.musicFile) {
      music.el = new Audio(CONFIG.musicFile);
      music.el.loop = true;
      music.el.volume = 0.45;
      music.el.play().catch(() => {});
    } else {
      startSynth();
    }
    musicBtn.classList.remove("hidden");
  } catch (err) {
    music.on = false;
  }
}

musicBtn.addEventListener("click", () => {
  music.muted = !music.muted;
  musicBtn.textContent = music.muted ? "🔇" : "🔊";
  musicBtn.classList.toggle("muted", music.muted);
  applyMusicVolume();
});

// pause the music while the tab is in the background
document.addEventListener("visibilitychange", () => {
  if (!music.on) return;
  if (document.hidden) {
    if (audioCtx) audioCtx.suspend();
    if (music.el) music.el.pause();
  } else {
    if (audioCtx) audioCtx.resume();
    if (music.el && !music.muted) music.el.play().catch(() => {});
  }
});

/* =========================================================
   Birthday cake: blow out the candles (voice or tap)
   ========================================================= */
const cakeArt = $("#cakeArt");
const micBtn = $("#micBtn");
const toWishBtn = $("#toWishBtn");
let lit = 0;
let mic = null;

function buildCandles() {
  const xs = [100, 125, 150, 175, 200];
  const colors = ["#ff8fa3", "#ffd166", "#8ecae6", "#c8a2e8", "#b8e0a0"];
  $("#candles").innerHTML = xs
    .map(
      (x, i) => `
    <g class="candle" transform="translate(${x} 0)">
      <rect x="-14" y="34" width="28" height="70" fill="transparent"/>
      <rect x="-4" y="66" width="8" height="36" rx="2" fill="${colors[i]}" stroke="#222" stroke-width="2.5"/>
      <path d="M-4 76 L4 72 M-4 86 L4 82 M-4 96 L4 92" stroke="#fff" stroke-width="2" opacity="0.8"/>
      <line x1="0" y1="66" x2="0" y2="61" stroke="#222" stroke-width="2"/>
      <g class="flame">
        <path d="M0 36 C9 48 7 61 0 61 C-7 61 -9 48 0 36 Z" fill="#ffb703" stroke="#222" stroke-width="2"/>
        <path d="M0 47 C4 53 3 59 0 59 C-3 59 -4 53 0 47 Z" fill="#fff3b0"/>
      </g>
      <g class="smoke">
        <circle cx="0" cy="55" r="3"/>
        <circle cx="3" cy="50" r="2.5"/>
        <circle cx="-2" cy="46" r="2"/>
      </g>
    </g>`,
    )
    .join("");
  lit = xs.length;
}

function resetCake() {
  stopMic();
  buildCandles();
  $("#cakeTitle").textContent = "Time for the cake! 🎂";
  $("#cakeSub").textContent =
    "Blow out the candles with your voice, or just tap them 🕯️";
  $("#cakeMsg").classList.add("hidden");
  toWishBtn.classList.add("hidden");
  micBtn.classList.remove("hidden");
  $("#micNote").textContent = "";
}

function showCake() {
  resetCake();
  showScreen("cake");
}

function extinguish(candle) {
  if (!candle || candle.classList.contains("out")) return;
  candle.classList.add("out");
  puffSound();
  lit--;
  if (lit <= 0) cakeDone();
}

function cakeDone() {
  stopMic();
  $("#cakeTitle").textContent = "Make a wish! 🌠";
  $("#cakeSub").textContent = "";
  const msg = $("#cakeMsg");
  msg.textContent = "Close your eyes and wish for something wonderful 💙";
  msg.classList.remove("hidden");
  micBtn.classList.add("hidden");
  $("#micNote").textContent = "";
  toWishBtn.classList.remove("hidden");
  burst(160);
}

$("#candles").addEventListener("click", (e) =>
  extinguish(e.target.closest(".candle")),
);

// Listen to the microphone; sustained loud breath puts the candles out one by one.
// The sound is only measured live, never recorded or sent anywhere.
async function startMic() {
  if (mic) return;
  const note = $("#micNote");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    note.textContent = "No mic here, no problem: just tap the candles! 🕯️";
    return;
  }
  micBtn.disabled = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: false,
        autoGainControl: true,
      },
    });
    const ctx = getAudio();
    try { await ctx.resume(); } catch (e) { /* ignore */ }
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser();
    an.fftSize = 1024;
    src.connect(an);
    const now = performance.now();
    mic = {
      stream,
      src,
      an,
      buf: new Float32Array(an.fftSize),
      raf: 0,
      last: now,
      t0: now,
      baseSum: 0, baseN: 0, thr: 0.03, charge: 0, blowing: false };
    mic.hintTimer = setTimeout(() => {
      if (mic) $("#micNote").textContent = "Can't hear the wind? Blow closer to the mic, or just tap the candles 🕯️";
    }, 7000);
    duckMusic(true); // so the music doesn't count as "blowing"
    micBtn.classList.add("mic-live");
    micBtn.textContent = "🎤 Listening… blow now! 😮‍💨";
    note.textContent = "";
    mic.raf = requestAnimationFrame(micLoop);
  } catch (err) {
    micBtn.disabled = false;
    note.textContent =
      "Couldn't use the mic, no problem: just tap the candles! 🕯️";
  }
}

function micLoop(now) {
  if (!mic) return;
  const dt = Math.min(0.1, (now - mic.last) / 1000);
  mic.last = now;
  mic.an.getFloatTimeDomainData(mic.buf);
  let sum = 0;
  for (const v of mic.buf) sum += v * v;
  const rms = Math.sqrt(sum / mic.buf.length);

  if (now - mic.t0 < 600) {
    // first moments: learn how noisy the room is
    mic.baseSum += rms;
    mic.baseN++;
    mic.thr = Math.max(0.03, (mic.baseSum / mic.baseN) * 3.2);
  } else {
    const blowing = rms > mic.thr;
    if (blowing !== mic.blowing) {
      mic.blowing = blowing;
      cakeArt.classList.toggle("blowing", blowing);
    }
    if (blowing) {
      mic.charge += dt;
      if (mic.charge >= 0.12) {
        mic.charge = 0;
        const flames = $$(".candle:not(.out)", cakeArt);
        extinguish(pick(flames));
      }
    } else {
      mic.charge = Math.max(0, mic.charge - dt * 0.5);
    }
  }
  if (mic) mic.raf = requestAnimationFrame(micLoop);
}

function stopMic() {
  if (!mic) return;
  cancelAnimationFrame(mic.raf);
  clearTimeout(mic.hintTimer);
  try {
    mic.src.disconnect();
  } catch (err) {
    /* already disconnected */
  }
  mic.stream.getTracks().forEach((t) => t.stop());
  mic = null;
  cakeArt.classList.remove("blowing");
  micBtn.disabled = false;
  micBtn.classList.remove("mic-live");
  micBtn.textContent = "🎤 Blow with my voice";
  duckMusic(false);
}

micBtn.addEventListener("click", startMic);
toWishBtn.addEventListener("click", () => {
  resetWish();
  showScreen("wish");
});

/* =========================================================
   Wish jar: type a wish, a paper note floats into the jar.
   The wish is never saved or sent anywhere.
   ========================================================= */
const jarWrap = $("#jarWrap");
const jarNotes = $("#jarNotes");
const wishInput = $("#wishInput");
const wishForm = $("#wishForm");
const wishDone = $("#wishDone");
let jarNoteCount = 0;

function resetWish() {
  jarNotes.innerHTML = "";
  jarNoteCount = 0;
  jarWrap.classList.remove("glow");
  wishInput.value = "";
  wishInput.placeholder = "Type your wish here…";
  wishForm.classList.remove("invisible");
  wishDone.classList.add("invisible");
}

function flyNote(fromRect, toX, toY, done) {
  const note = document.createElement("div");
  note.className = "fly-note";
  const sx = fromRect.left + fromRect.width / 2;
  const sy = fromRect.top + fromRect.height / 2;
  note.style.left = sx - 23 + "px";
  note.style.top = sy - 16 + "px";
  document.body.appendChild(note);
  const dx = toX - sx;
  const dy = toY - sy;
  const anim = note.animate(
    [
      { transform: "translate(0, 0) scale(1.4) rotate(0deg)" },
      {
        transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 60}px) scale(1.1) rotate(-14deg)`,
        offset: 0.35,
      },
      {
        transform: `translate(${dx * 0.8}px, ${dy * 0.8 - 20}px) scale(0.8) rotate(10deg)`,
        offset: 0.75,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(0.55) rotate(0deg)` },
    ],
    { duration: 1400, easing: "ease-in-out", fill: "forwards" },
  );
  anim.onfinish = () => {
    note.remove();
    done();
  };
}

function addJarNote() {
  const w = jarNotes.clientWidth;
  const h = jarNotes.clientHeight;
  const n = document.createElement("div");
  n.className = "jar-note";
  const rot = (Math.random() - 0.5) * 50;
  n.style.left = Math.random() * Math.max(4, w - 36) + "px";
  n.style.bottom =
    Math.min(Math.max(4, h - 30), 4 + jarNoteCount * 8 + Math.random() * 6) +
    "px";
  n.style.transform = `rotate(${rot}deg)`;
  jarNotes.appendChild(n);
  n.animate(
    [
      {
        transform: `translateY(-${h + 40}px) rotate(${rot + 30}deg)`,
        opacity: 0,
      },
      { transform: `rotate(${rot}deg)`, opacity: 1 },
    ],
    { duration: 700, easing: "cubic-bezier(.3, 1.3, .5, 1)" },
  );
  jarNoteCount++;

  if (!$(".firefly", jarNotes)) {
    // glowing sparkles appear after the first wish
    for (let i = 0; i < 4; i++) {
      const f = document.createElement("span");
      f.className = "firefly";
      f.textContent = "✨";
      f.style.left = 10 + Math.random() * Math.max(10, w - 30) + "px";
      f.style.top = Math.random() * Math.max(10, h - 20) + "px";
      f.style.animationDelay = -Math.random() * 3 + "s";
      jarNotes.appendChild(f);
    }
  }
}

$("#wishBtn").addEventListener("click", () => {
  const text = wishInput.value.trim();
  if (!text) {
    wishInput.classList.remove("shake");
    void wishInput.offsetWidth;
    wishInput.classList.add("shake");
    wishInput.placeholder = "Write a wish first 🌠";
    wishInput.focus();
    return;
  }
  const from = wishInput.getBoundingClientRect();
  wishInput.value = ""; // the wish is not stored anywhere
  wishInput.blur();
  wishForm.classList.add("invisible");
  const jar = jarWrap.getBoundingClientRect();
  flyNote(from, jar.left + jar.width / 2, jar.top + jar.height * 0.2, () => {
    addJarNote();
    jarWrap.classList.add("glow");
    const j = jarWrap.getBoundingClientRect();
    burst(50, j.left + j.width / 2, j.top + j.height / 2);
    $("#wishMsg").textContent = pick([
      "Your wish is safe in the jar 🌠💙",
      "Shhh… it's our little secret 🤫✨",
      "The penguins will take good care of it 🐧🌟",
    ]);
    wishDone.classList.remove("invisible");
  });
});

$("#wishMore").addEventListener("click", () => {
  wishDone.classList.add("invisible");
  wishForm.classList.remove("invisible");
  wishInput.focus();
});
$("#toFinaleBtn").addEventListener("click", showFinale);

/* =========================================================
   Landing page magic: starry sky, sparkles, shooting stars
   ========================================================= */
const docEl = document.documentElement;
const reduceMotion = !!(
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
);
const isNight = () => document.body.classList.contains("night");
const welcomeActive = () => $("#welcome").classList.contains("active");

// stars
(function makeStars() {
  const box = $("#stars");
  const n = window.innerWidth < 600 ? 70 : 130;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i");
    const big = Math.random() < 0.12;
    const size = big ? 3 : 1 + Math.random() * 1.6;
    s.className = "star" + (big ? " big" : "");
    s.style.cssText =
      `left:${Math.random() * 100}%;top:${Math.random() * 72}%;width:${size}px;height:${size}px;` +
      `--t:${2 + Math.random() * 4}s;--d:${-Math.random() * 5}s`;
    box.appendChild(s);
  }
})();

// parallax: the sky layers drift with the mouse, or tilt with the phone
const fx = {
  w: 0,
  h: 0,
  parts: [],
  snow: [],
  snowA: 0,
  raf: 0,
  last: 0,
  running: false,
  acc: 0,
  lx: null,
  ly: null,
  px: 0,
};
function setParallax(px, py) {
  fx.px = px;
  docEl.style.setProperty("--px", px.toFixed(3));
  docEl.style.setProperty("--py", py.toFixed(3));
}
window.addEventListener("pointermove", (e) => {
  if (!isNight()) return;
  setParallax(
    (e.clientX / window.innerWidth - 0.5) * 2,
    (e.clientY / window.innerHeight - 0.5) * 2,
  );
});
window.addEventListener("deviceorientation", (e) => {
  if (!isNight() || e.gamma == null) return;
  const lim = (v) => Math.max(-1, Math.min(1, v));
  setParallax(lim(e.gamma / 30), lim(((e.beta || 0) - 45) / 30));
});

// sparkle + snow canvas
const fxc = $("#fx");
const fxx = fxc.getContext("2d");
const SPARK_COLORS = ["#ffffff", "#bfeaff", "#ffe9a8", "#ffc8ee", "#c9b8ff"];

function fxResize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  fx.w = window.innerWidth;
  fx.h = window.innerHeight;
  fxc.width = Math.round(fx.w * dpr);
  fxc.height = Math.round(fx.h * dpr);
  fxx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", fxResize);
fxResize();

fx.snow = Array.from({ length: window.innerWidth < 600 ? 45 : 80 }, () => ({
  x: Math.random() * fx.w,
  y: Math.random() * fx.h,
  r: 1 + Math.random() * 2.4,
  vy: 14 + Math.random() * 30,
  ph: Math.random() * 6.28,
  sw: 8 + Math.random() * 18,
  a: 0.45 + Math.random() * 0.5,
}));

function magicBurst(x, y, n = 1, spread = 40, up = false) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) {
    if (fx.parts.length > 260) fx.parts.shift();
    const a = Math.random() * Math.PI * 2;
    const sp = Math.random() * spread;
    fx.parts.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp + (up ? -10 : 18),
      life: 0,
      max: 0.8 + Math.random() * 0.7,
      r: 3 + Math.random() * 6,
      rot: Math.random() * 3,
      vr: (Math.random() - 0.5) * 4,
      c: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
    });
  }
  fxStart();
}

function starPath(x, y, r, rot) {
  fxx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = rot + (i * Math.PI) / 4;
    const rad = i % 2 ? r * 0.3 : r;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i) fxx.lineTo(px, py);
    else fxx.moveTo(px, py);
  }
  fxx.closePath();
}

function fxTick(now) {
  const dt = Math.min(0.05, (now - fx.last) / 1000);
  fx.last = now;
  fxx.clearRect(0, 0, fx.w, fx.h);

  // gentle snowfall at night (fades out when the day comes)
  fx.snowA += ((isNight() ? 1 : 0) - fx.snowA) * Math.min(1, dt * 3);
  if (fx.snowA > 0.02) {
    fxx.fillStyle = "#fff";
    for (const s of fx.snow) {
      s.y += s.vy * dt;
      s.ph += dt;
      s.x += Math.sin(s.ph) * s.sw * dt - fx.px * 6 * dt;
      if (s.y > fx.h + 5) {
        s.y = -5;
        s.x = Math.random() * fx.w;
      }
      if (s.x < -5) s.x = fx.w + 5;
      else if (s.x > fx.w + 5) s.x = -5;
      fxx.globalAlpha = s.a * fx.snowA;
      fxx.beginPath();
      fxx.arc(s.x, s.y, s.r, 0, 6.283);
      fxx.fill();
    }
  }

  // glittering star-shaped sparkles
  fxx.globalCompositeOperation = "lighter";
  fx.parts = fx.parts.filter((p) => (p.life += dt) < p.max);
  for (const p of fx.parts) {
    const k = 1 - p.life / p.max;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 40 * dt;
    p.vx *= 1 - dt * 0.8;
    p.rot += p.vr * dt;
    fxx.fillStyle = p.c;
    fxx.globalAlpha = Math.min(1, k * 1.4);
    starPath(p.x, p.y, p.r * (0.4 + k * 0.6), p.rot);
    fxx.fill();
    fxx.globalAlpha *= 0.25;
    fxx.beginPath();
    fxx.arc(p.x, p.y, p.r * 1.8 * k, 0, 6.283);
    fxx.fill();
  }
  fxx.globalCompositeOperation = "source-over";
  fxx.globalAlpha = 1;

  if (isNight() || fx.parts.length || fx.snowA > 0.02)
    fx.raf = requestAnimationFrame(fxTick);
  else {
    fx.running = false;
    fxx.clearRect(0, 0, fx.w, fx.h);
  }
}
function fxStart() {
  if (fx.running) return;
  fx.running = true;
  fx.last = performance.now();
  fx.raf = requestAnimationFrame(fxTick);
}
fxStart();

// a trail of sparkles follows her finger or cursor
window.addEventListener("pointermove", (e) => {
  if (!isNight() || !welcomeActive()) {
    fx.lx = null;
    return;
  }
  if (fx.lx !== null) {
    fx.acc += Math.hypot(e.clientX - fx.lx, e.clientY - fx.ly);
    if (fx.acc > 16) {
      fx.acc = 0;
      magicBurst(e.clientX, e.clientY, 1, 26);
    }
  }
  fx.lx = e.clientX;
  fx.ly = e.clientY;
});

// shooting stars
function shootingStar(fromTap) {
  if (reduceMotion || !isNight()) return;
  const s = document.createElement("div");
  s.className = "shoot";
  const W = window.innerWidth;
  const H = window.innerHeight;
  const len = Math.min(W, 520) * (0.7 + Math.random() * 0.3);
  s.style.left = W * (0.45 + Math.random() * 0.5) + "px";
  s.style.top = H * (0.03 + Math.random() * 0.25) + "px";
  document.body.appendChild(s);
  const a = s.animate(
    [
      { transform: "translate(0, 0) rotate(-32deg)", opacity: 0 },
      { opacity: 1, offset: 0.12 },
      {
        transform: `translate(${-len}px, ${len * 0.62}px) rotate(-32deg)`,
        opacity: 0,
      },
    ],
    { duration: fromTap ? 900 : 1300, easing: "ease-in" },
  );
  a.onfinish = () => s.remove();
}
(function scheduleShootingStar() {
  setTimeout(
    () => {
      if (isNight() && welcomeActive() && !document.hidden) shootingStar(false);
      scheduleShootingStar();
    },
    3500 + Math.random() * 3500,
  );
})();

// tap anywhere on the night sky for a burst of stars
document.addEventListener("pointerdown", (e) => {
  if (!isNight() || !welcomeActive() || e.target.closest("button")) return;
  magicBurst(e.clientX, e.clientY, 22, 140, true);
  if (Math.random() < 0.7) shootingStar(true);
});

/* =========================================================
   Polish pass: penguin moods, fairy lights, fireworks
   ========================================================= */

// --- landing penguin: excited near "Yes", sad near "Not yet" ---
const wPet = $("#welcome .pet");
let mood = "";
let moodHold = 0;
let lastMoodBubble = 0;
function setMood(m) {
  if (m === mood) return;
  mood = m;
  wPet.classList.remove("happy", "sad");
  if (m) wPet.classList.add(m);
  if (m && Date.now() - lastMoodBubble > 2600) {
    lastMoodBubble = Date.now();
    showBubble(
      wPet,
      m === "happy"
        ? pick(["Yay!! 🎉", "Click it! 🥳", "Yesss! 💙"])
        : pick(["Pleaseee? 🥺", "Don't go! 🥺", "Aww… 😢"]),
    );
  }
}
function holdMood(m, ms) {
  setMood(m);
  moodHold = Date.now() + ms;
  setTimeout(() => {
    if (Date.now() >= moodHold) setMood("");
  }, ms + 30);
}
function moodFromPointer(x, y) {
  if (!welcomeActive() || Date.now() < moodHold) return;
  const near = (el, pad) => {
    const r = el.getBoundingClientRect();
    return (
      x > r.left - pad &&
      x < r.right + pad &&
      y > r.top - pad &&
      y < r.bottom + pad
    );
  };
  setMood(near(yesBtn, 40) ? "happy" : near(noBtn, 40) ? "sad" : "");
}
window.addEventListener("pointermove", (e) =>
  moodFromPointer(e.clientX, e.clientY),
);
yesBtn.addEventListener("pointerdown", () => holdMood("happy", 2500));
document.documentElement.addEventListener("mouseleave", () => setMood(""));

// --- fairy lights for the cozy room ---
function buildLights() {
  const box = $("#lights");
  const W = window.innerWidth;
  const n = Math.max(3, Math.round(W / 150));
  const seg = W / n;
  const cols = ["#ffd36e", "#ff9fb8", "#9fe0ff", "#ffe9a8", "#c9b3ff"];
  let wire = "M0 6";
  let bulbs = "";
  let k = 0;
  for (let i = 0; i < n; i++) {
    const x0 = i * seg,
      x1 = x0 + seg,
      cx = (x0 + x1) / 2;
    wire += ` Q ${cx} 54 ${x1} 6`;
    for (const t of [0.2, 0.5, 0.8]) {
      const a = (1 - t) * (1 - t),
        b = 2 * (1 - t) * t,
        d = t * t;
      const bx = a * x0 + b * cx + d * x1;
      const by = a * 6 + b * 54 + d * 6;
      const col = cols[k % cols.length];
      bulbs +=
        `<line x1="${bx}" y1="${by}" x2="${bx}" y2="${by + 4}" stroke="#2a1a1a" stroke-width="2"/>` +
        `<circle class="bulb" cx="${bx}" cy="${by + 9}" r="5.5" fill="${col}" style="color:${col};--d:${-((k * 0.37) % 2.4).toFixed(2)}s"/>`;
      k++;
    }
  }
  box.innerHTML = `<svg width="${W}" height="70" viewBox="0 0 ${W} 70"><path d="${wire}" fill="none" stroke="#2a1a1a" stroke-width="2"/>${bulbs}</svg>`;
}
buildLights();
window.addEventListener("resize", buildLights);

// --- finale title: the name lights up letter by letter ---
function renderFinaleTitle() {
  const t = $("#finaleTitle");
  t.textContent = "";
  t.setAttribute("aria-label", `Happy Birthday ${CONFIG.herName}!`);
  const small = document.createElement("span");
  small.className = "fl-small";
  small.setAttribute("aria-hidden", "true");
  small.textContent = "Happy Birthday";
  const name = document.createElement("span");
  name.className = "fl-name";
  name.setAttribute("aria-hidden", "true");
  Array.from(`${CONFIG.herName}! 🎂`).forEach((chr, i) => {
    const s = document.createElement("span");
    s.className = "fl";
    s.style.setProperty("--i", i);
    s.textContent = chr === " " ? " " : chr;
    name.appendChild(s);
  });
  t.append(small, name);
}

// --- fireworks in the night sky behind the finale penguin ---
const fwc = $("#fw");
const fwx = fwc.getContext("2d");
const fw = {
  w: 0,
  h: 0,
  rockets: [],
  parts: [],
  raf: 0,
  running: false,
  last: 0,
  next: 0,
};
function fwResize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  fw.w = window.innerWidth;
  fw.h = window.innerHeight;
  fwc.width = Math.round(fw.w * dpr);
  fwc.height = Math.round(fw.h * dpr);
  fwx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", fwResize);
fwResize();

function fwExplode(x, y) {
  const hue = Math.random() * 360;
  const shape = Math.random();
  const n = shape < 0.22 ? 70 : 64;
  const mult = Math.random() < 0.3;
  const power = 110 + Math.random() * 70;
  for (let i = 0; i < n; i++) {
    let vx, vy;
    const t = (i / n) * Math.PI * 2;
    if (shape < 0.22) {
      // heart
      vx = 16 * Math.pow(Math.sin(t), 3) * (power / 17);
      vy =
        -(
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)
        ) *
        (power / 17);
    } else if (shape < 0.6) {
      // ring
      vx = Math.cos(t) * power;
      vy = Math.sin(t) * power;
    } else {
      // round burst
      const sp = power * (0.25 + Math.random() * 0.8);
      vx = Math.cos(t * 7.3) * sp;
      vy = Math.sin(t * 7.3) * sp;
    }
    fw.parts.push({
      x,
      y,
      vx,
      vy,
      life: 0,
      max: 1.3 + Math.random() * 0.9,
      c: `hsl(${(mult ? hue + Math.random() * 120 : hue + Math.random() * 20) % 360}, 100%, ${62 + Math.random() * 14}%)`,
      r: 1.6 + Math.random() * 1.4,
    });
  }
  if (fw.parts.length > 700) fw.parts.splice(0, fw.parts.length - 700);
}
function fwLaunch() {
  const x = fw.w * (0.1 + Math.random() * 0.8);
  fw.rockets.push({
    x,
    y: fw.h + 8,
    ty: fw.h * (0.1 + Math.random() * 0.34),
    vy: -(fw.h * 0.9 + Math.random() * 120),
    vx: (Math.random() - 0.5) * 30,
  });
}
function fwTick(now) {
  const dt = Math.min(0.05, (now - fw.last) / 1000);
  fw.last = now;
  const on = document.body.classList.contains("finale");
  if (on && now > fw.next) {
    fwLaunch();
    if (Math.random() < 0.35) fwLaunch();
    fw.next = now + 500 + Math.random() * 700;
  }
  // fade old frames to leave glowing trails
  fwx.globalCompositeOperation = "destination-out";
  fwx.fillStyle = "rgba(0,0,0,0.22)";
  fwx.fillRect(0, 0, fw.w, fw.h);
  fwx.globalCompositeOperation = "lighter";

  fw.rockets = fw.rockets.filter((r) => {
    r.x += r.vx * dt;
    r.y += r.vy * dt;
    fwx.fillStyle = "#ffe9b0";
    fwx.beginPath();
    fwx.arc(r.x, r.y, 2.2, 0, 6.283);
    fwx.fill();
    if (r.y <= r.ty) {
      fwExplode(r.x, r.y);
      return false;
    }
    return true;
  });
  fw.parts = fw.parts.filter((p) => (p.life += dt) < p.max);
  for (const p of fw.parts) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 70 * dt;
    p.vx *= 1 - dt * 1.1;
    p.vy *= 1 - dt * 0.5;
    const k = 1 - p.life / p.max;
    fwx.globalAlpha = Math.max(0, k);
    fwx.fillStyle = p.c;
    fwx.beginPath();
    fwx.arc(p.x, p.y, p.r * (0.5 + k * 0.7), 0, 6.283);
    fwx.fill();
  }
  fwx.globalAlpha = 1;
  fwx.globalCompositeOperation = "source-over";

  if (on || fw.parts.length || fw.rockets.length)
    fw.raf = requestAnimationFrame(fwTick);
  else {
    fw.running = false;
    fwx.clearRect(0, 0, fw.w, fw.h);
  }
}
function fwStart() {
  if (reduceMotion || fw.running) return;
  fw.running = true;
  fw.last = performance.now();
  fw.next = fw.last + 700;
  fw.raf = requestAnimationFrame(fwTick);
}

// Start the music on her very first tap, click or key press anywhere on the page
// (browsers block sound until the visitor interacts once)
function firstTouchMusic() {
  startMusic();
  ["pointerup", "click", "keydown"].forEach(ev => window.removeEventListener(ev, firstTouchMusic));
}
["pointerup", "click", "keydown"].forEach(ev => window.addEventListener(ev, firstTouchMusic));
