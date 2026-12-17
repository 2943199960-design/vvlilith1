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
const phase = phone ? 0.3 : 0.28;
const anchor = phone ? cycle.length + 43 : 0;

for (let copy = 0; copy < 3; copy += 1) {
  cycle.forEach((item, index) => {
    const li = document.createElement("li");
    li.style.animationDuration = `${duration}s`;
    const slot = copy * cycle.length + index - anchor;
    li.style.animationDelay = `${-duration * phase + slot * stagger}s`;

    if (!item.html) {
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

function animations() {
  return [...ring.querySelectorAll("li")]
    .map((li) => li.getAnimations()[0])
    .filter(Boolean);
}

function scrub(delta) {
  const shift = delta * 8;
  animations().forEach((animation) => {
    const timing = animation.effect.getTiming().duration;
    let time = (animation.currentTime || 0) + shift;
    time = ((time % timing) + timing) % timing;
    animation.currentTime = time;
  });
}

let pointer = null;
let suppressClick = false;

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
    }, 220);
    return;
  }
  if (phone && !event.target.closest("a")) {
    window.location.href = "vivo.html";
  }
});
