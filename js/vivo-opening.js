// vivo opening · 6 s loop · scoped to the overview cover only.
(() => {
  "use strict";
  const wordmark = [
    "M2 11.38 H5.55 C6.90 11.38 7.46 11.78 8.10 12.76 L19.10 29.33 Q20 30.68 20.90 29.33 L31.90 12.76 C32.55 11.78 33.10 11.38 34.45 11.38 H38 C39.1 11.38 39.43 12.04 38.78 13.02 L26.01 32.25 C24.43 34.62 22.72 35.59 20 35.59 C17.28 35.59 15.57 34.62 13.99 32.25 L1.22 13.02 C0.57 12.04 0.9 11.38 2 11.38Z",
    "M46.15 1.90 Q47.07 .97 48.00 1.90 L50.54 4.44 Q51.31 5.21 50.54 5.98 L48.00 8.54 Q47.07 9.46 46.15 8.54 L43.59 5.98 Q42.82 5.21 43.59 4.44Z M45.46 11.38H48.68 Q50.01 11.38 50.01 12.73 V34.23 Q50.01 35.59 48.68 35.59 H45.46 Q44.14 35.59 44.14 34.23 V12.73 Q44.14 11.38 45.46 11.38Z",
    "M2 11.38 H5.55 C6.90 11.38 7.46 11.78 8.10 12.76 L19.10 29.33 Q20 30.68 20.90 29.33 L31.90 12.76 C32.55 11.78 33.10 11.38 34.45 11.38 H38 C39.1 11.38 39.43 12.04 38.78 13.02 L26.01 32.25 C24.43 34.62 22.72 35.59 20 35.59 C17.28 35.59 15.57 34.62 13.99 32.25 L1.22 13.02 C0.57 12.04 0.9 11.38 2 11.38Z",
    "M107.42 10.76H118.36 C126.86 10.76 131.10 15.14 131.10 23.18 C131.10 31.20 126.86 35.59 118.36 35.59 H107.42 C98.92 35.59 94.67 31.20 94.67 23.18 C94.67 15.14 98.92 10.76 107.42 10.76 Z M107.42 16.49 C102.75 16.49 100.49 18.69 100.49 23.18 C100.49 27.67 102.75 29.86 107.42 29.86 H118.36 C123.03 29.86 125.28 27.67 125.28 23.18 C125.28 18.69 123.03 16.49 118.36 16.49 Z"
  ];
  // The five surfaces share a camera. Their centre positions, content and masks
  // stay independent so depth, travel and order are identical in the web and film versions.
  const PERIOD=6.0;
  const clamp=x=>Math.min(1,Math.max(0,x)), mix=(a,b,t)=>a+(b-a)*t;
  function bezier(x1,y1,x2,y2){
   const calc=(s,a,b)=>s*(s*(s*(1+3*a-3*b)+3*(b-2*a))+3*a);
   return x=>{
    if(x<=0||x>=1)return clamp(x);
    let lo=0,hi=1;
    for(let i=0;i<19;i++){const u=(lo+hi)/2;if(calc(u,x1,x2)<x)lo=u;else hi=u}
    return calc((lo+hi)/2,y1,y2);
   };
  }
  const expose=bezier(.20,.03,.12,1),pull=bezier(.27,0,.16,1),settle=bezier(.22,1,.36,1),
   squeeze=bezier(.68,.005,.23,1),sweep=bezier(.77,0,.19,1),focus=bezier(.32,.01,.12,1),
   coast=bezier(.42,0,.58,1);
  function step(t,a,b,fn=coast){return fn(clamp((t-a)/(b-a)))}
  const tiles=[
   ['top',0,-1,.03,.02],
   ['bottom',0,1,.11,.065],
   ['right',1,0,.075,.12],
   ['left',-1,0,0,.15]
  ];
  function makeStage(ctx,images,paths){
   const logo=paths.map(d=>new Path2D(d));
   function round(w,h,r){
    const x=-w*.5,y=-h*.5;
    ctx.beginPath();
    if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);
    else{
     ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
     ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);
    }
    ctx.closePath();
   }
   function surface(key,x,y,w,h,inner=1,windowH=h,offset=0){
    if(windowH<.05||w<.1)return;
    ctx.save();ctx.translate(x,y);
    const r=Math.min(w*(32/839),windowH/2);
    round(w,windowH,r);ctx.clip();
    const iw=w*inner,ih=h*inner;
    ctx.drawImage(images[key],-.5*iw,-.5*ih+offset,iw,ih);
    ctx.restore();
   }
   function stamp(t,stageWidth){
    const out=step(t,4.8,5.30,sweep);
    if(t<3.18||out>=1)return;
    const s=stageWidth*(.14335/133);
    ctx.save();ctx.scale(s,s);ctx.translate(-66.05,-18.5);
    ctx.fillStyle='#455ffe';
    // A restrained baseline reveal, with the second v following the first.
    for(let i=0;i<4;i++){
     const u=step(t,3.185+i*.042,3.855+i*.042,settle);
     if(!u)continue;
     ctx.save();ctx.beginPath();ctx.rect(-3,0,142,37.3);ctx.clip();
     ctx.translate(i===2?54.12:0,(1-u)*39-40*out);
     ctx.fill(logo[i],i===3?'evenodd':'nonzero');ctx.restore();
    }
    ctx.restore();
   }
   return function draw(t,W,H){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle='white';ctx.fillRect(0,0,W,H);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    const portrait=W/H<1.03;
    const fit=portrait?Math.min(W/1060,H/1430):Math.min(W/1512,H/848);
    const s=Math.max(fit,0.0001);
    ctx.translate(W*.5,H*.5);ctx.scale(s,s);
    const viewW=W/s,viewH=H/s;
    const bgw=839,bgh=471,space=24;
    const starting=portrait?1.097:1.46;
    const hold=step(t,1.26,1.96),back=step(t,1.91,2.86,squeeze);
    const release=step(t,0,1.24,pull);
    const open=1/(mix(1/starting,1,release));
    const scale=open*(1-.012*hold)*(1-.363*back);
    const zoom=1+.011*(1-step(t,0,1.30,focus));
    const cw=bgw*scale,ch=bgh*scale;
    if(t<3.40) {
     for(const [key,dx,dy,delay,lag] of tiles){
      const fly=step(t,delay,.99+delay,expose),leave=step(t,2.16+lag,2.884+lag,sweep);
      if(leave>=.962)continue;
      const z=scale*(1-.098*(1-fly)-.175*leave);
      const rW=bgw*z,rH=bgh*z;
      const diss=step(t,1.93+lag*.5,2.55+lag*.2,squeeze);
      const gx=space+(1-fly)*Math.max(284,viewW*.5-bgw*starting*.5+24)+134*diss;
      const gy=space+(1-fly)*Math.max(180,viewH*.5-bgh*starting*.5+24)+75*diss;
      const X=dx*((cw+rW)*.5+gx)*(1-leave), Y=dy*((ch+rH)*.5+gy)*(1-leave);
      if(Math.abs(X)-rW/2>viewW/2||Math.abs(Y)-rH/2>viewH/2)continue;
      surface(key,X,Y,rW,rH,1+(1-fly)*.05);
     }
     const fold=step(t,2.86,3.40,sweep);
     const windowH=ch*(1-fold);
     const boost=1-.225*fold;
     const edge=step(t,2.38,2.57)* (1-step(t,2.73,2.94));
     if(edge>0){
      ctx.save();round(cw+edge*12,ch+edge*12,Math.min(32,cw*32/839)+edge*6);
      ctx.fillStyle='#fff';ctx.fill();ctx.restore();
     }
     surface('main',0,-(ch-windowH)*.09,cw*boost,ch*boost,zoom,windowH,-fold*ch*.20);
    }
    stamp(t,portrait?viewW*1.65:Math.min(viewW,1512));
    if(t>4.89){
     const u=step(t,4.89,PERIOD,squeeze);
     const w=bgw*starting,h=bgh*starting;
     const width=w*mix(.40,1,u),height=h*u;
     surface('main',0,(1-u)*h*.075,width,width*bgh/bgw,1.011,height,(1-u)*h*.17);
    }
   }
  }

  const host = document.querySelector("#overview > .vivo-opening");
  if (!host || typeof Path2D !== "function") return;

  const desktop = matchMedia("(min-width: 768px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;

  const artwork = {};
  let loading = false;
  let draw = null;
  let visible = !("IntersectionObserver" in window);
  let frame = 0;
  let last = null;
  let paused = reduced.matches;
  let time = paused ? 1.32 : 0; // Static five-panel layout for reduced motion.

  function paint() {
    if (draw && desktop.matches) draw(time, canvas.width, canvas.height);
  }

  function resize() {
    if (!draw || !desktop.matches) return;
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 3840 / width);
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (w === canvas.width && h === canvas.height) return;
    canvas.width = w;
    canvas.height = h;
    paint();
  }

  function active() {
    return visible && desktop.matches && !document.hidden;
  }

  function tick(now) {
    frame = 0;
    if (!active() || paused) return;
    const oldTime = time;
    if (last !== null) time = (time + Math.min(now - last, 100) / 1000) % PERIOD;
    last = now;
    // Leave the settled wordmark untouched during its hold.
    if (!(oldTime >= 4.02 && time <= 4.8 && time >= oldTime)) paint();
    frame = requestAnimationFrame(tick);
  }

  function loadArt(name) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { artwork[name] = img; resolve(); };
      img.onerror = reject;
      img.src = "assets/vivo/opening/" + name + ".webp";
    });
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = null;
    if (!active()) return;
    if (!draw) {
      if (loading) return;
      loading = true;
      Promise.all(["main", "left", "right", "top", "bottom"].map(loadArt))
        .then(() => {
          draw = makeStage(context, artwork, wordmark);
          resize();
          host.append(canvas);
          host.removeAttribute("role");
          host.removeAttribute("aria-label");
          sync();
        })
        .catch(() => { loading = false; }); // Keep the static CSS cover available.
      return;
    }
    resize();
    if (!paused) frame = requestAnimationFrame(tick);
  }

  function replay() {
    paused = false;
    time = 0;
    paint();
    sync();
  }

  canvas.tabIndex = 0;
  canvas.setAttribute("role", "button");
  canvas.setAttribute("aria-label", "vivo 实习作品集。点击或按回车重播，空格暂停或继续。");
  canvas.setAttribute("aria-keyshortcuts", "Space Enter");
  canvas.addEventListener("click", replay);
  canvas.addEventListener("keydown", (event) => {
    if (event.metaKey || event.altKey || event.ctrlKey) return;
    if (event.code !== "Space" && event.code !== "Enter") return;
    event.preventDefault();
    if (event.repeat) return;
    if (event.code === "Enter") replay();
    else { paused = !paused; sync(); }
  });

  desktop.addEventListener("change", sync);
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    time = paused ? 1.32 : 0;
    paint();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  window.addEventListener("resize", resize, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(host);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    }, { threshold: [0, 0.01] }).observe(host);
  }
  sync();
})();
