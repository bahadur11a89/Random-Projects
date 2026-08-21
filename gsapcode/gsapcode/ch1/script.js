// GSAP Chapter 1: Core Basics & Master Timeline Playground

const timeDisplay = document.getElementById("time-display");
const totalTimeDisplay = document.getElementById("total-time-display");
const progressSlider = document.getElementById("progress-slider");
const progressPercent = document.getElementById("progress-percent");

// Build Master Timeline
const masterTimeline = gsap.timeline({
  paused: false,
  onUpdate: updateUI,
  onComplete: () => console.log("Master Timeline Completed!"),
  onReverseComplete: () => console.log("Master Timeline Reversed to Start!")
});

// Build Tweens into Timeline
masterTimeline
  // Box 1: Move & Rotate with smooth easing
  .to("#box1", {
    x: 320,
    rotation: 360,
    duration: 1.2,
    ease: "power2.out"
  })
  // Box 2: Overlap by 0.4s (-=0.4) and bounce scale
  .to("#box2", {
    x: 320,
    scale: 1.15,
    duration: 1.1,
    ease: "back.out(1.7)"
  }, "-=0.4")
  // Box 3: Overlap and elastic spin
  .to("#box3", {
    x: 320,
    rotation: -360,
    duration: 1.3,
    ease: "elastic.out(1, 0.5)"
  }, "-=0.3")
  // Stagger Items: Animate sequentially with stagger
  .from(".stagger-item", {
    y: 35,
    opacity: 0,
    scale: 0.5,
    stagger: 0.1,
    duration: 0.6,
    ease: "back.out(2)"
  }, "-=0.4");

// Update UI Indicators on each frame
function updateUI() {
  const time = masterTimeline.time();
  const total = masterTimeline.totalDuration();
  const prog = masterTimeline.progress();

  timeDisplay.textContent = `${time.toFixed(2)}s`;
  totalTimeDisplay.textContent = `${total.toFixed(2)}s`;
  progressSlider.value = prog;
  progressPercent.textContent = `${Math.round(prog * 100)}%`;
}

// Scrubber Interaction
progressSlider.addEventListener("input", (e) => {
  masterTimeline.progress(parseFloat(e.target.value));
  masterTimeline.pause();
});

// Playback Control Buttons
document.getElementById("btn-play").addEventListener("click", () => {
  masterTimeline.play();
});

document.getElementById("btn-pause").addEventListener("click", () => {
  masterTimeline.pause();
});

document.getElementById("btn-reverse").addEventListener("click", () => {
  masterTimeline.reverse();
});

document.getElementById("btn-restart").addEventListener("click", () => {
  masterTimeline.restart();
});

// Speed Controls
const speedButtons = document.querySelectorAll(".btn-speed");
speedButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    speedButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const speed = parseFloat(btn.dataset.speed);
    masterTimeline.timeScale(speed);
  });
});