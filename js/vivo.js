(() => {
  const desktop = matchMedia("(min-width: 768px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".vivo-head");
  const index = header.querySelector(".vivo-index");
  const reel = index.querySelector(".vivo-reel");
  const menu = index.querySelector("nav");
  const chapters = [...document.querySelectorAll(".vivo-story [data-index][id]")];
  if (!chapters.length) return;

  const links = chapters.map((section) => {
    const link = document.createElement("a");
    link.href = "#" + section.id;
    link.textContent = section.dataset.index;
    menu.append(link);
    return link;
  });

  let current = -1, frame = 0, boundaries = [], marker = 0, lastScroll = 0;
  function select(next) {
    if (next === current) return;
    const prev = current;
    current = next;
    const title = chapters[next].dataset.index;
    if (prev >= 0) links[prev].removeAttribute("aria-current");
    links[next].setAttribute("aria-current", "location");
    index.querySelector("summary").setAttribute("aria-label", "作品目录，当前 " + title);
    const old = reel.lastElementChild;
    const label = document.createElement("span");
    label.textContent = title;
    reel.replaceChildren(label);
    if (prev < 0 || reduced.matches || !label.animate) return;
    const step = next > prev ? 1 : -1;
    const timing = { duration: 220, easing: "cubic-bezier(.22,.68,.25,1)" };
    const center = { transform: "translateY(0)", opacity: 1 };
    const shifted = (dir) => ({ transform: 'translateY(' + (dir * 115) + '%)', opacity: 0 });
    old.setAttribute("aria-hidden", "true");
    reel.prepend(old);
    old.getAnimations().forEach((animation) => animation.cancel());
    const exit = old.animate([center, shifted(-step)], { ...timing, fill: "forwards" });
    exit.onfinish = () => old.remove();
    label.animate([shifted(step), center], timing);
  }

  function update() {
    frame = 0;
    if (!desktop.matches) return;
    const y = window.scrollY;
    let next = 0;
    // Prefer the chapter entering the upper third. Include short final chapters.
    while (next + 1 < boundaries.length && y + marker >= boundaries[next + 1]) next++;
    if (lastScroll > 0 && y >= lastScroll - 1) next = chapters.length - 1;
    select(next);
  }

  function measure() {
    if (!desktop.matches) {
      index.open = false;
      current = -1;
      links.forEach((link) => link.removeAttribute("aria-current"));
      return;
    }
    const y = window.scrollY;
    boundaries = chapters.map((section) => section.getBoundingClientRect().top + y);
    marker = Math.max(header.offsetHeight + 1, Math.min(innerHeight * 0.33, 400));
    lastScroll = document.documentElement.scrollHeight - innerHeight;
    update();
  }

  function onScroll() {
    if (desktop.matches && !frame) frame = requestAnimationFrame(update);
  }
  menu.addEventListener("click", () => { index.open = false; });
  document.addEventListener("click", (event) => {
    if (index.open && !index.contains(event.target)) index.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && index.open) {
      index.open = false;
      index.querySelector("summary").focus({ preventScroll: true });
    }
  });
  document.addEventListener("focusin", (event) => {
    if (!index.contains(event.target)) index.open = false;
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", measure);
  window.addEventListener("pageshow", measure);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(measure);
    chapters.forEach((section) => observer.observe(section));
  }
  if (document.fonts) document.fonts.ready.then(measure);
  measure();

  const survey = document.querySelector(".vivo-survey-video");
  if (survey) {
    const playSurvey = () => {
      if (!desktop.matches || reduced.matches) return;
      survey.loop = true;
      survey.play().catch(() => {});
    };
    survey.addEventListener("click", () => {
      if (!desktop.matches) return;
      survey.currentTime = 0;
      playSurvey();
    });
    if (reduced.matches) {
      survey.addEventListener("loadedmetadata", () => {
        if (survey.duration) survey.currentTime = Math.max(0, survey.duration - 0.05);
      }, { once: true });
    } else if ("IntersectionObserver" in window) {
      const surveyObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.15)) {
          playSurvey();
        }
      }, { threshold: [0.15] });
      surveyObserver.observe(survey);
    } else {
      playSurvey();
    }
  }
})();
