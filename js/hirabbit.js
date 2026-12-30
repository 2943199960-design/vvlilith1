// Use the same inline, silent loop for both case-study films.
(() => {
  const desktop = matchMedia("(min-width: 768px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const films = document.querySelectorAll(".research video[data-src]");

  films.forEach((video) => {
    const { src, uhd, poster, still } = video.dataset;
    let visible = !("IntersectionObserver" in window);
    let fallback = false;

    function sync() {
      if (!desktop.matches || reduced.matches) {
        video.pause();
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        if (desktop.matches) video.poster = still;
        else video.removeAttribute("poster");
        return;
      }
      if (video.getAttribute("poster") !== poster) video.poster = poster;
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) {
        const wide = video.clientWidth * window.devicePixelRatio > 2016;
        video.src = uhd && wide && !fallback ? uhd : src;
      }
      if (video.paused) video.play().catch(() => {
        // Keep an informative still if autoplay is unavailable.
        if (video.paused && !video.currentTime && visible && desktop.matches) video.poster = still;
      });
    }

    video.addEventListener("error", () => {
      if (uhd && video.getAttribute("src") === uhd) {
        fallback = true;
        video.removeAttribute("src");
        sync();
      } else if (desktop.matches) {
        video.poster = still;
      }
    });
    if (!visible) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        sync();
      }, { threshold: 0.15 }).observe(video);
    }
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
  });
})();
