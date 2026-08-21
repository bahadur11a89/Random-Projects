// GSAP Chapter 5: Advanced Staggers & SVG Animations

const gridContainer = document.getElementById("matrix-grid");
const totalDots = 30; // 5 rows x 6 cols

// 1. Populate Grid Dots
for (let i = 1; i <= totalDots; i++) {
  const dot = document.createElement("div");
  dot.classList.add("grid-dot");
  dot.textContent = i;
  gridContainer.appendChild(dot);
}

// 2. Animate Stagger Grid
function runStagger(fromPosition = "center") {
  gsap.fromTo(".grid-dot", 
    { scale: 1, rotation: 0, opacity: 1, backgroundColor: "#38bdf8" },
    {
      scale: 0.2,
      rotation: 180,
      opacity: 0.5,
      yoyo: true,
      repeat: 1,
      duration: 0.7,
      ease: "power2.inOut",
      stagger: {
        grid: [5, 6],
        from: fromPosition,
        amount: 1
      }
    }
  );
}

// Stagger buttons listener
document.querySelectorAll(".button-row .btn-sm").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".button-row .btn-sm").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    runStagger(btn.dataset.from);
  });
});

// Run initial stagger
setTimeout(() => runStagger("center"), 400);

// 3. SVG Path Drawing Animation
const path = document.getElementById("svg-wave");
const poly = document.getElementById("svg-poly");
const circle = document.getElementById("svg-circle");

function drawSvg() {
  const pathLength = path.getTotalLength();
  
  // Prepare path strokeDash
  gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
  gsap.set(poly, { strokeDasharray: 400, strokeDashoffset: 400 });
  gsap.set(circle, { scale: 0, transformOrigin: "center" });

  const svgTl = gsap.timeline();

  svgTl
    .to(path, {
      strokeDashoffset: 0,
      duration: 1.8,
      ease: "power2.inOut"
    })
    .to(poly, {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: "power1.inOut"
    }, "-=0.8")
    .to(circle, {
      scale: 1,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)"
    }, "-=0.4");
}

document.getElementById("btn-draw-svg").addEventListener("click", drawSvg);
// Run initial SVG draw
setTimeout(drawSvg, 600);
