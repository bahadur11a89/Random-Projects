// GSAP Chapter 7: 3D Tilt Cards & Magnetic Physics

const tiltCard = document.getElementById("tilt-card");
const glare = document.getElementById("card-glare");
const rotXDisplay = document.getElementById("rot-x");
const rotYDisplay = document.getElementById("rot-y");

// 1. 3D Tilt Card on Mousemove
tiltCard.addEventListener("mousemove", (e) => {
  const rect = tiltCard.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  // Calculate rotation angles (-15deg to 15deg)
  const rotateX = ((y - centerY) / centerY) * -15;
  const rotateY = ((x - centerX) / centerX) * 15;

  gsap.to(tiltCard, {
    rotationX: rotateX,
    rotationY: rotateY,
    transformPerspective: 1000,
    duration: 0.3,
    ease: "power2.out"
  });

  // Glare position
  gsap.to(glare, {
    opacity: 1,
    background: `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.25), transparent 60%)`,
    duration: 0.2
  });

  rotXDisplay.textContent = `${rotateX.toFixed(1)}°`;
  rotYDisplay.textContent = `${rotateY.toFixed(1)}°`;
});

tiltCard.addEventListener("mouseleave", () => {
  gsap.to(tiltCard, {
    rotationX: 0,
    rotationY: 0,
    duration: 0.8,
    ease: "elastic.out(1, 0.4)"
  });

  gsap.to(glare, {
    opacity: 0,
    duration: 0.5
  });

  rotXDisplay.textContent = "0°";
  rotYDisplay.textContent = "0°";
});

// 2. Magnetic Attraction for Buttons
const magneticButtons = document.querySelectorAll(".magnetic-btn");

magneticButtons.forEach((btn) => {
  const strength = parseFloat(btn.dataset.strength) || 30;

  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    gsap.to(btn, {
      x: (x / rect.width) * strength,
      y: (y / rect.height) * strength,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1.2, 0.4)"
    });
  });
});
