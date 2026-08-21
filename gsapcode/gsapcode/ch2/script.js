// GSAP Chapter 2: ScrollTrigger Mastery

gsap.registerPlugin(ScrollTrigger);

// 1. Top Scroll Progress Indicator Bar
gsap.to("#scroll-progress", {
  width: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: 0.3
  }
});

// 2. Demo 1: Trigger on Viewport Entry
gsap.fromTo("#box-trigger-1", 
  { x: 0, opacity: 0.4, scale: 0.8 },
  {
    x: 400,
    opacity: 1,
    scale: 1.1,
    duration: 1.5,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#box-trigger-1",
      start: "top 80%",
      end: "top 30%",
      toggleActions: "restart pause resume reverse"
    }
  }
);

// 3. Demo 2: Smooth Scrubbing Rotation & Travel
gsap.to("#box-scrub", {
  x: 450,
  rotation: 360,
  scale: 1.2,
  borderRadius: "50%",
  ease: "none",
  scrollTrigger: {
    trigger: "#box-scrub",
    start: "top 85%",
    end: "bottom 30%",
    scrub: 1.5 // Smooth 1.5s catch-up lag
  }
});

// 4. Demo 3: Container Pinning with Step Reveal
const pinTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: "#pinned-section",
    start: "center center",
    end: "+=600",
    pin: true,
    scrub: 1
  }
});

pinTimeline
  .from("#layer-1", { opacity: 0, y: 30, duration: 1 })
  .from("#layer-2", { opacity: 0, y: 30, duration: 1 })
  .from("#layer-3", { opacity: 0, y: 30, duration: 1 });

// 5. Demo 4: Stagger Cards on Scroll
gsap.from(".grid-card", {
  opacity: 0,
  y: 60,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".card-grid",
    start: "top 85%"
  }
});