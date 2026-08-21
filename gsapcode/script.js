// ============================================================
// GSAP MASTER STUDIO - INTERACTIVE ENGINE & TIMELINES
// ============================================================

gsap.registerPlugin(ScrollTrigger, Flip, TextPlugin);

// ------------------------------------------------------------
// 1. CUSTOM MAGNETIC CURSOR ENGINE
// ------------------------------------------------------------
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");

// High performance coordinate setters via quickTo
const setDotX = gsap.quickTo(cursorDot, "x", { duration: 0.1, ease: "power3" });
const setDotY = gsap.quickTo(cursorDot, "y", { duration: 0.1, ease: "power3" });
const setRingX = gsap.quickTo(cursorRing, "x", { duration: 0.25, ease: "power2.out" });
const setRingY = gsap.quickTo(cursorRing, "y", { duration: 0.25, ease: "power2.out" });

window.addEventListener("mousemove", (e) => {
  setDotX(e.clientX);
  setDotY(e.clientY);
  setRingX(e.clientX);
  setRingY(e.clientY);
});

// Magnetic pull & hover expansion on interactive elements
const magneticTargets = document.querySelectorAll(".magnetic-target");

magneticTargets.forEach((target) => {
  target.addEventListener("mouseenter", () => {
    cursorRing.classList.add("cursor-hover");
  });

  target.addEventListener("mousemove", (e) => {
    const rect = target.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    // Magnetic translation on target element
    gsap.to(target, {
      x: x * 0.25,
      y: y * 0.25,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  target.addEventListener("mouseleave", () => {
    cursorRing.classList.remove("cursor-hover");
    gsap.to(target, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1.2, 0.4)"
    });
  });
});

// ------------------------------------------------------------
// 2. AMBIENT GLOWING ORBS FLOAT
// ------------------------------------------------------------
function floatOrb(selector, xDelta, yDelta, duration) {
  gsap.to(selector, {
    x: xDelta,
    y: yDelta,
    duration: duration,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

floatOrb("#orb-1", 60, 40, 7);
floatOrb("#orb-2", -50, 70, 9);
floatOrb("#orb-3", 80, -50, 8);

// ------------------------------------------------------------
// 3. CINEMATIC HERO REVEAL SEQUENCE
// ------------------------------------------------------------
const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

heroTl
  .from("#navbar", {
    y: -50,
    opacity: 0,
    duration: 1
  })
  .from("#hero-badge", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8
  }, "-=0.6")
  .from(".title-line", {
    y: 60,
    opacity: 0,
    stagger: 0.15,
    duration: 1
  }, "-=0.5")
  .from("#hero-subtitle", {
    y: 30,
    opacity: 0,
    duration: 0.8
  }, "-=0.6")
  .from("#hero-cta .btn", {
    y: 20,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8
  }, "-=0.5")
  .from("#hero-scroll-prompt", {
    opacity: 0,
    duration: 1
  }, "-=0.3");

// ------------------------------------------------------------
// 4. MASTER LIVE GSAP STUDIO & PRESET ENGINE
// ------------------------------------------------------------
const studioTimeDisplay = document.getElementById("studio-time");
const studioDurDisplay = document.getElementById("studio-duration");
const studioSlider = document.getElementById("studio-slider");
const studioPercent = document.getElementById("studio-percent");

let studioTimeline = null;
let currentPreset = "wave";

// Studio Animation Presets
function buildStudioTimeline(preset = "wave") {
  if (studioTimeline) {
    studioTimeline.kill();
  }

  studioTimeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 0.4,
    paused: false,
    onUpdate: updateStudioUI
  });

  const actors = ["#actor-1", "#actor-2", "#actor-3"];

  // Reset actors initial transform
  gsap.set(actors, { clearProps: "all" });

  if (preset === "wave") {
    // Kinetic Wave Preset
    studioTimeline
      .fromTo(actors, 
        { y: 40, scale: 0.85, opacity: 0.4 },
        { 
          y: -40, 
          scale: 1.1, 
          opacity: 1, 
          stagger: { each: 0.2, yoyo: true, repeat: 1 }, 
          duration: 1.2, 
          ease: "power2.inOut" 
        }
      )
      .to(".particle", {
        scale: 1.8,
        opacity: 1,
        stagger: 0.15,
        duration: 0.6,
        yoyo: true,
        repeat: 1
      }, "-=1.2");

  } else if (preset === "quantum") {
    // 3D Quantum Perspective Preset
    studioTimeline
      .to("#actor-1", { rotationY: 180, z: 80, duration: 1.2, ease: "back.out(1.7)" })
      .to("#actor-2", { rotationX: 180, z: 120, duration: 1.2, ease: "back.out(1.7)" }, "-=0.8")
      .to("#actor-3", { rotationY: -180, z: 80, duration: 1.2, ease: "back.out(1.7)" }, "-=0.8")
      .to(actors, { rotationX: 0, rotationY: 0, z: 0, duration: 1, ease: "power2.inOut" });

  } else if (preset === "neon") {
    // Neon Vortex Preset
    studioTimeline
      .to("#actor-1", { x: -60, rotation: 360, scale: 1.2, duration: 1.4, ease: "elastic.out(1, 0.5)" })
      .to("#actor-2", { scale: 1.3, rotation: -360, duration: 1.4, ease: "elastic.out(1, 0.5)" }, "-=1.1")
      .to("#actor-3", { x: 60, rotation: 360, scale: 1.2, duration: 1.4, ease: "elastic.out(1, 0.5)" }, "-=1.1")
      .to(actors, { x: 0, rotation: 0, scale: 1, duration: 1, ease: "power3.inOut" });
  }

  // Update duration display
  const total = studioTimeline.totalDuration();
  studioDurDisplay.textContent = `${total.toFixed(2)}s`;
}

function updateStudioUI() {
  if (!studioTimeline) return;
  const time = studioTimeline.time();
  const prog = studioTimeline.progress();

  studioTimeDisplay.textContent = `${time.toFixed(2)}s`;
  studioSlider.value = prog;
  studioPercent.textContent = `${Math.round(prog * 100)}%`;
}

// Initialize default preset
buildStudioTimeline("wave");

// Preset Buttons Switcher
const presetButtons = document.querySelectorAll(".preset-btn");
presetButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    presetButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentPreset = btn.dataset.preset;
    buildStudioTimeline(currentPreset);
  });
});

// Slider scrubbing
studioSlider.addEventListener("input", (e) => {
  if (studioTimeline) {
    studioTimeline.progress(parseFloat(e.target.value));
    studioTimeline.pause();
  }
});

// Playback Dock Controls
document.getElementById("dock-play").addEventListener("click", () => studioTimeline && studioTimeline.play());
document.getElementById("dock-pause").addEventListener("click", () => studioTimeline && studioTimeline.pause());
document.getElementById("dock-reverse").addEventListener("click", () => studioTimeline && studioTimeline.reverse());
document.getElementById("dock-restart").addEventListener("click", () => studioTimeline && studioTimeline.restart());

// Time Scale Speed Controls
const speedBtns = document.querySelectorAll(".speed-btn");
speedBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    speedBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const speed = parseFloat(btn.dataset.speed);
    if (studioTimeline) studioTimeline.timeScale(speed);
  });
});

// ------------------------------------------------------------
// 5. PINNED HORIZONTAL SCROLL SHOWCASE (SCROLLTRIGGER)
// ------------------------------------------------------------
const hPanels = gsap.utils.toArray(".h-panel");
const hTrack = document.getElementById("horizontal-track");

const hScrollTween = gsap.to(hPanels, {
  xPercent: -100 * (hPanels.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: "#horizontal-showcase",
    pin: true,
    scrub: 1.2,
    snap: 1 / (hPanels.length - 1),
    end: () => "+=" + hTrack.offsetWidth
  }
});

// Parallax inner card reveal on horizontal scroll
hPanels.forEach(panel => {
  const inner = panel.querySelector(".h-panel-inner");
  gsap.from(inner, {
    scale: 0.88,
    opacity: 0.5,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: panel,
      containerAnimation: hScrollTween,
      start: "left center",
      toggleActions: "play reverse play reverse"
    }
  });
});

// ------------------------------------------------------------
// 6. 7 CHAPTERS GRID STAGGER REVEAL
// ------------------------------------------------------------
gsap.from(".chapter-card", {
  y: 60,
  opacity: 0,
  stagger: 0.1,
  duration: 0.9,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".chapters-grid",
    start: "top 80%"
  }
});

// ------------------------------------------------------------
// 7. NUMERICAL METRICS COUNTER ANIMATION
// ------------------------------------------------------------
const metricValues = document.querySelectorAll(".metric-value");

metricValues.forEach(el => {
  const target = parseFloat(el.dataset.target);
  
  gsap.fromTo(el, 
    { innerText: 0 },
    {
      innerText: target,
      duration: 2.2,
      ease: "power2.out",
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    }
  );
});

// ------------------------------------------------------------
// 8. CHEATSHEET DRAWER & TAB CONTROLLER
// ------------------------------------------------------------
const cheatsheetOverlay = document.getElementById("cheatsheet-overlay");
const btnOpenCheatsheet = document.getElementById("btn-open-cheatsheet");
const btnCloseCheatsheet = document.getElementById("btn-close-cheatsheet");

btnOpenCheatsheet.addEventListener("click", () => {
  cheatsheetOverlay.classList.add("active");
});

btnCloseCheatsheet.addEventListener("click", () => {
  cheatsheetOverlay.classList.remove("active");
});

cheatsheetOverlay.addEventListener("click", (e) => {
  if (e.target === cheatsheetOverlay) {
    cheatsheetOverlay.classList.remove("active");
  }
});

// Drawer Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    tabPanes.forEach(p => p.classList.remove("active"));

    btn.classList.add("active");
    const targetTab = document.getElementById(btn.dataset.tab);
    if (targetTab) targetTab.classList.add("active");
  });
});
