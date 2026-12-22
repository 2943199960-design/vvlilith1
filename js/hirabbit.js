(() => {
  const video = document.querySelector(".hirabbit-roles-video");
  if (!video) return;

  const desktop = matchMedia("(min-width: 768px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const source = "assets/hirabbit/roles.mp4";

  const play = () => {
    if (!desktop.matches || reduced.matches) return;
    video.loop = true;
    video.play().catch(() => {});
  };

  const sync = () => {
    if (!desktop.matches) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      return;
    }
    if (video.getAttribute("src") !== source) {
      video.src = source;
    }
    if (reduced.matches) {
      const hold = () => {
        if (video.duration) video.currentTime = Math.max(0, video.duration - 0.05);
      };
      if (video.readyState >= 1) hold();
      else video.addEventListener("loadedmetadata", hold, { once: true });
      return;
    }
    play();
  };

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.15)) {
        sync();
      } else {
        video.pause();
      }
    }, { threshold: [0.15] }).observe(video);
  } else {
    sync();
  }

  desktop.addEventListener("change", sync);
  reduced.addEventListener("change", sync);
})();
