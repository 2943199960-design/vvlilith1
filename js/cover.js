const cycle = [
  { html: '<span class="letter-spacing">陈婉雯</span>具备扎实的交互与视觉设计基础，', hint: "我的简历", group: "bio" },
  { html: "注重版式、字体与界面细节，兼顾美观与易用性。", hint: "我的简历", group: "bio" },
  { html: "动手能力强，善用 AIGC 辅助设计，", hint: "我的简历", group: "bio" },
  { html: "具备提效工作台搭建与部署实践，", hint: "我的简历", group: "bio" },
  { html: "重视沟通反馈与交付质量。", hint: "我的简历", group: "bio" },
  { html: "" },
  { html: "†" },
  { html: "" },
  {
    html: "广州美术学院（本科）/ 交互设计",
    hint: "交互设计、UI设计、产品设计",
    href: "bachelor.html",
    sync: "bachelor",
  },
  { html: "2021年9月 – 2025年6月", phone: "2021.09 – 2025.06", italic: true, hint: "交互设计、UI设计、产品设计", href: "bachelor.html", sync: "bachelor" },
  { html: "" },
  {
    html: "vivo 线上业务平台中心 / 视觉设计",
    hint: "UX/UI、视觉设计、AI工作台设计",
    href: "vivo.html",
    sync: "vivo",
  },
  { html: "2026年7月 – 2026年12月", phone: "2026.07 – 2026.12", italic: true, hint: "UX/UI、视觉设计、AI工作台设计", href: "vivo.html", sync: "vivo" },
  { html: "" },
  {
    html: "广州美术学院（硕士）/ 产品设计",
    hint: "用户体验设计、交互设计、用户测试",
    href: "graduate.html",
    sync: "master",
  },
  { html: "2025年9月 – 2028年6月", phone: "2025.09 – 2028.06", italic: true, hint: "用户体验设计、交互设计、用户测试", href: "graduate.html", sync: "master" },
  { html: "" },
  { html: "@" },
  { html: "" },
  { html: "vvlilith1@foxmail.com", href: "mailto:vvlilith1@foxmail.com", mail: true },
  { html: "" },
  { html: "¶" },
  { html: "" },
  { html: '<span class="letter-spacing">Chen Wanwen</span> has a solid foundation in interaction and visual design,', hint: "我的简历", group: "bio" },
  { html: "attentive to layout, typography and interface detail,", hint: "我的简历", group: "bio" },
  { html: "balancing beauty and usability.", hint: "我的简历", group: "bio" },
  { html: "Strong in making, and adept at using AIGC to assist design,", hint: "我的简历", group: "bio" },
  { html: "with practice in building and deploying workflows that improve efficiency,", hint: "我的简历", group: "bio" },
  { html: "and values communication, feedback, and delivery quality.", hint: "我的简历", group: "bio" },
  { html: "" },
  { html: "†" },
  { html: "" },
  {
    html: "GAFA, Bachelor / Interaction Design",
    hint: "交互设计、UI设计、产品设计",
    href: "bachelor.html",
    sync: "bachelor",
  },
  { html: "September 2021 – June 2025", italic: true, hint: "交互设计、UI设计、产品设计", href: "bachelor.html", sync: "bachelor" },
  { html: "" },
  {
    html: "vivo Online Business Platform / Visual Design",
    hint: "UX/UI、视觉设计、AI工作台设计",
    href: "vivo.html",
    sync: "vivo",
  },
  { html: "July 2026 – December 2026", italic: true, hint: "UX/UI、视觉设计、AI工作台设计", href: "vivo.html", sync: "vivo" },
  { html: "" },
  {
    html: "GAFA, Master / Product Design",
    hint: "用户体验设计、交互设计、用户测试",
    href: "graduate.html",
    sync: "master",
  },
  { html: "September 2025 – June 2028", italic: true, hint: "用户体验设计、交互设计、用户测试", href: "graduate.html", sync: "master" },
  { html: "" },
  { html: "@" },
  { html: "" },
  { html: "vvlilith1@foxmail.com", href: "mailto:vvlilith1@foxmail.com", mail: true },
  { html: "" },
  { html: "¶" },
  { html: "" },
];

const ring = document.querySelector(".ring");
const hint = document.querySelector(".hint");
const stagger = 0.5;
const duration = cycle.length * stagger * 3;
const phone = window.matchMedia("(max-width: 430px)").matches;
const phoneMotion = phone || window.matchMedia(
  "(pointer: coarse) and (max-width: 480px), (pointer: coarse) and (max-height: 480px)"
).matches;
const phase = phone ? 0.3 : 0.28;
const anchor = phone ? cycle.length + 43 : 0;

for (let copy = 0; copy < 3; copy += 1) {
  cycle.forEach((item, index) => {
    const li = document.createElement("li");
    li.style.animationDuration = `${duration}s`;
    const slot = copy * cycle.length + index - anchor;
    const delay = -duration * phase + slot * stagger;
    // Starting in a preceding cycle makes reverse drags seamless at time zero.
    li.style.animationDelay = `${phoneMotion && delay > 0 ? delay - duration : delay}s`;

    if (!item.html) {
      li.style.animationName = "none";
      ring.appendChild(li);
      return;
    }

    const text = phone && item.phone ? item.phone : item.html;

    if (item.mail) {
      const a = document.createElement("a");
      a.className = "mail";
      a.href = item.href;
      a.innerHTML = `<span class="glyph">${text}</span>`;
      li.appendChild(a);
    } else if (item.hint) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = item.italic ? "hit italic" : "hit";
      button.dataset.hint = item.hint;
      if (item.group) button.dataset.group = item.group;
      if (item.sync) button.dataset.sync = item.sync;
      if (item.href) button.dataset.href = item.href;
      button.innerHTML = `<span class="glyph">${text}</span>`;
      li.appendChild(button);
    } else {
      li.className = "symbol";
      li.textContent = text;
    }

    ring.appendChild(li);
  });
}

let suppressClick = false;

function enablePhoneScroll() {
  // The native CSS animation owns idle playback. Only seek it while interacting.
  const loop = duration * 1000;
  const wrap = (time) => ((time % loop) + loop) % loop;
  const rows = [...ring.querySelectorAll("li:not(:empty)")];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const decay = 86; // ms
  const coastTime = 460;
  const tail = Math.exp(-coastTime / decay);
  let tracks, msPerPixel;
  let pointer = null, coast = null, frame = 0, clock = 0;
  let frozen = false;
  let pressed = [];

  function clearPress() {
    for (const node of pressed) node.classList.remove("is-pressed");
    pressed = [];
  }

  function clearSelection() {
    clearPress();
    ring.querySelectorAll(".focused").forEach((node) => node.classList.remove("focused"));
  }

  function measure() {
    // The vertical spans in cover.css are in vh. Perspective is 50vh.
    const height = 2 * parseFloat(getComputedStyle(ring).perspective) || window.innerHeight;
    const spans = { "corkscrew-a": 3.254, "corkscrew-b": 3.977, "corkscrew-c": 5.604,
      "corkscrew-d": 6.508, "corkscrew-e": 7.412 };
    tracks = rows.map((row) => row.getAnimations()[0]).filter(Boolean);
    const name = tracks[0]?.animationName;
    msPerPixel = loop / (height * (spans[name] || 3.254));
  }

  function freeze() {
    if (!frozen) {
      if (!tracks.length) measure();
      clock = wrap(tracks[0]?.currentTime || 0);
      document.documentElement.classList.add("dragging");
      frozen = true;
    }
    coast = null;
  }

  function resume() {
    document.documentElement.classList.remove("dragging");
    frozen = false;
    coast = null;
  }

  function render(now) {
    frame = 0;
    if (!frozen) return;
    if (coast) {
      // Integral of an exponential velocity curve ending at exactly 1x.
      const dt = Math.max(0, now - coast.start);
      const t = Math.min(dt, coastTime);
      const mix = (decay * (1 - Math.exp(-t / decay)) - tail * t) / (1 - tail);
      clock = wrap(coast.origin + dt + (coast.speed - 1) * mix);
      if (dt >= coastTime) coast = null;
    }
    // One shared time. The original per-row CSS delays keep the spiral intact.
    for (const track of tracks) track.currentTime = clock;
    if (coast) schedule();
    else if (!pointer) resume();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function down(event) {
    if (pointer || event.button !== 0 || !event.isPrimary) return;
    suppressClick = false;
    // A tap used to stop a fast fling must not open the page underneath.
    const remaining = coast && (Math.exp(-Math.max(0, performance.now() - coast.start) / decay) - tail) / (1 - tail);
    const braking = !!coast && Math.abs(coast.speed - 1) * Math.max(0, remaining) > .12 * msPerPixel;
    freeze();
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, braking,
      origin: clock, axis: null, offset: 0, stamp: event.timeStamp, speed: 0 };
    if (!braking) {
      const hit = event.target.closest(".hit") || event.target.closest(".mail");
      if (hit) {
        clearSelection();
        pressed = paired(hit);
        for (const node of pressed) node.classList.add("is-pressed");
      }
    }
  }

  function move(event) {
    const p = pointer;
    if (!p || event.pointerId !== p.id) return;
    const dx = event.clientX - p.x, dy = event.clientY - p.y;
    if (!p.axis) {
      if (Math.hypot(dx, dy) < 6) return;
      clearPress();
      p.axis = Math.abs(dx) > Math.abs(dy) * 1.4 ? "x" : "y";
      // Discard the first few pixels of tap slop only once, not on reversals.
      p.slop = 4 * Math.sign(p.axis === "y" ? dy : dx);
    }
    // Absolute displacement keeps every input sample, even on a busy frame.
    const offset = (p.axis === "y" ? dy : dx) - p.slop;
    if (offset === p.offset) return;
    const dt = Math.max(1, event.timeStamp - p.stamp);
    const speed = (offset - p.offset) / dt;
    p.speed += (speed - p.speed) * (1 - Math.exp(-dt / 36));
    p.offset = offset;
    p.stamp = event.timeStamp;
    clock = wrap(p.origin - offset * msPerPixel);
    schedule();
  }

  function up(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    const cancelled = event.type === "pointercancel";
    if (!cancelled) move(event);
    const p = pointer;
    pointer = null;
    clearPress();
    suppressClick = cancelled || !!p.axis || p.braking;
    // A stationary tap needs no per-row seek. CSS can resume from its paused time.
    if (!p.axis && !frame) {
      resume();
      return;
    }
    if (!cancelled && p.axis && !reduced.matches) {
      const idle = Math.max(0, event.timeStamp - p.stamp);
      const speed = idle > 90 ? 0 : p.speed * Math.exp(-idle / 42);
      coast = { start: performance.now(), origin: clock,
        speed: -Math.max(-2.2, Math.min(2.2, speed)) * msPerPixel };
    }
    schedule();
  }

  function interrupt() {
    clearPress();
    if (!frozen) return;
    if (pointer) suppressClick = true;
    pointer = null;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    coast = null;
    render(performance.now());
  }

  ring.classList.add("phone-taps");
  // Load the small embedded face before the first tap, without delaying navigation.
  if (document.fonts) document.fonts.load('400 16px "MiSans Tap"').catch(() => {});
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) clearSelection();
  });
  ring.style.touchAction = "none";
  measure();
  document.addEventListener("pointerdown", down);
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerup", up);
  document.addEventListener("pointercancel", up);
  window.addEventListener("wheel", (event) => {
    if (event.ctrlKey || pointer) return;
    event.preventDefault();
    freeze();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    clock = wrap(clock - event.deltaY * unit * msPerPixel);
    schedule();
  }, { passive: false });
  window.addEventListener("resize", () => {
    interrupt();
    measure();
  });
  window.addEventListener("blur", interrupt);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) interrupt();
  });
}

if (phoneMotion) {
  enablePhoneScroll();
} else {
  // CSS delays encode the spacing. Only the shared playback clock changes.
  const loop = duration * 1000;
  const rows = [...ring.querySelectorAll("li:not(:empty)")];
  let tracks = null, frame = 0, shift = 0;
  window.addEventListener("resize", () => { tracks = null; });

  function applyScrub() {
    frame = 0;
    if (!tracks?.length) {
      tracks = rows.map((row) => row.getAnimations()[0]).filter(Boolean);
    }
    const t = (tracks[0]?.currentTime || 0) + shift;
    shift = 0;
    const time = ((t % loop) + loop) % loop;
    for (const track of tracks) track.currentTime = time;
  }

  function scrub(delta) {
    shift += delta * 8;
    if (!frame) frame = requestAnimationFrame(applyScrub);
  }

  let pointer = null;

  document.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    pointer = { x: event.clientX, y: event.clientY, moved: false };
  });

  document.addEventListener("pointermove", (event) => {
    if (!pointer) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!pointer.moved) {
      if (Math.hypot(dx, dy) < 8) return;
      pointer.moved = true;
      document.documentElement.classList.add("dragging");
    }
    scrub((phone ? -dy : dy) - dx);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });

  function releasePointer() {
    suppressClick = Boolean(pointer && pointer.moved);
    pointer = null;
    document.documentElement.classList.remove("dragging");
  }

  document.addEventListener("pointerup", releasePointer);
  document.addEventListener("pointercancel", releasePointer);

  window.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      scrub(phone ? -event.deltaY : event.deltaY);
    },
    { passive: false }
  );
}

function paired(hit) {
  if (hit.dataset.sync) return [...ring.querySelectorAll(`[data-sync="${hit.dataset.sync}"]`)];
  if (hit.dataset.group) return [...ring.querySelectorAll(`[data-group="${hit.dataset.group}"]`)];
  return [hit];
}

const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

ring.addEventListener("pointerover", (event) => {
  const hit = event.target.closest("[data-hint]");
  if (!hit || !canHover.matches) return;
  hint.textContent = hit.dataset.hint;
  hint.classList.add("show");
  paired(hit).forEach((node) => node.classList.add("hovered"));
});

ring.addEventListener("pointerout", (event) => {
  const hit = event.target.closest("[data-hint]");
  if (!hit || hit.contains(event.relatedTarget)) return;
  hint.classList.remove("show");
  paired(hit).forEach((node) => node.classList.remove("hovered"));
});

function focusGroup(hit) {
  ring.querySelectorAll(".focused").forEach((node) => node.classList.remove("focused"));
  if (phoneMotion) {
    paired(hit).forEach((node) => node.classList.add("focused"));
    return;
  }
  if (hit.dataset.group) {
    ring.querySelectorAll(`[data-group="${hit.dataset.group}"]`).forEach((node) => {
      node.classList.add("focused");
    });
    return;
  }
  hit.classList.add("focused");
}

document.addEventListener(
  "click",
  (event) => {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  },
  true
);

ring.addEventListener("click", (event) => {
  if (suppressClick) return;
  const hit = event.target.closest(".hit");
  if (hit) {
    event.preventDefault();
    focusGroup(hit);
    const href = hit.dataset.href;
    if (!href) return;
    window.setTimeout(() => {
      window.location.href = href;
    }, 110);
    return;
  }
  if (phone && !event.target.closest("a")) {
    window.location.href = "vivo.html";
  }
});
