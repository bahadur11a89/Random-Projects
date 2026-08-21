// GSAP Chapter 4: FLIP Plugin Mastery

gsap.registerPlugin(Flip);

const container = document.getElementById("flip-container");
const toggleBtn = document.getElementById("btn-toggle-layout");
const shuffleBtn = document.getElementById("btn-shuffle");

// Toggle Layout between Grid and List
toggleBtn.addEventListener("click", () => {
  // 1. Capture current positions/sizes
  const state = Flip.getState(".flip-card");

  // 2. Change layout class
  container.classList.toggle("list-layout");
  container.classList.toggle("grid-layout");

  // 3. Animate smoothly with Flip
  Flip.from(state, {
    duration: 0.6,
    ease: "power2.inOut",
    stagger: 0.06,
    scale: true,
    absolute: true,
    onComplete: () => console.log("Layout Flip Complete!")
  });
});

// Shuffle Cards in DOM
shuffleBtn.addEventListener("click", () => {
  // 1. Capture current state
  const state = Flip.getState(".flip-card");

  // 2. Shuffle DOM elements randomly
  const cards = Array.from(container.children);
  cards.sort(() => Math.random() - 0.5);
  cards.forEach(card => container.appendChild(card));

  // 3. Animate smoothly to new positions
  Flip.from(state, {
    duration: 0.8,
    ease: "back.out(1.5)",
    stagger: 0.05
  });
});
