// GSAP Chapter 6: Pure ScrollTrigger Horizontal Scrolling Showcase

gsap.registerPlugin(ScrollTrigger);

const slider = document.getElementById("horizontal-slider");
const panels = gsap.utils.toArray(".panel");

// 1. Top Tracker
gsap.to("#scroll-tracker", {
  width: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: 0.3
  }
});

// 2. Horizontal Scroll Tween
const horizontalTween = gsap.to(panels, {
  xPercent: -100 * (panels.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: "#horizontal-wrapper",
    pin: true,
    scrub: 1.2,
    snap: 1 / (panels.length - 1), // Optional snapping to panel
    end: () => "+=" + slider.offsetWidth
  }
});

// 3. Parallax effect for cards inside panels
panels.forEach((panel) => {
  const content = panel.querySelector(".panel-content");
  gsap.from(content, {
    scale: 0.85,
    opacity: 0.5,
    ease: "power1.out",
    scrollTrigger: {
      trigger: panel,
      containerAnimation: horizontalTween,
      start: "left center",
      toggleActions: "play reverse play reverse"
    }
  });
});
