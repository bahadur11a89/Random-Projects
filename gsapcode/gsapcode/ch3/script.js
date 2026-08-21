// GSAP Chapter 3: TextPlugin Mastery

gsap.registerPlugin(TextPlugin);

// 1. Cursor Blinking Animation
gsap.to("#blinking-cursor", {
  opacity: 0,
  ease: "power2.inOut",
  repeat: -1,
  yoyo: true,
  duration: 0.6
});

// 2. Typewriter Loop Sequence
const phrases = [
  "Smooth GSAP Timelines.",
  "ScrollTrigger Parallax.",
  "FLIP Layout Magic.",
  "Award-Winning Web Experiences."
];

let typeTimeline = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

phrases.forEach((phrase) => {
  typeTimeline
    // Type phrase
    .to("#type-target", {
      duration: 1.8,
      text: phrase,
      ease: "none"
    })
    // Pause on phrase
    .to({}, { duration: 1.5 })
    // Erase or morph into empty before next
    .to("#type-target", {
      duration: 0.8,
      text: "",
      ease: "none"
    });
});

// Replay button
document.getElementById("btn-replay").addEventListener("click", () => {
  typeTimeline.restart();
});

// 3. Custom Text Animator Live
const customInput = document.getElementById("custom-input");
const customTarget = document.getElementById("custom-target");
const animateBtn = document.getElementById("btn-animate-custom");

function animateCustomText() {
  const textValue = customInput.value.trim() || "Antigravity + GSAP = Magic ✨";
  gsap.to(customTarget, {
    duration: 1.5,
    text: textValue,
    ease: "none"
  });
}

animateBtn.addEventListener("click", animateCustomText);
// Trigger once on load
setTimeout(animateCustomText, 500);