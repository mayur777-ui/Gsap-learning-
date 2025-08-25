const items = document.querySelectorAll(".carousel-item");
// const radius = 400; // distance from center
const rect  = document.querySelector('.crousal').getClientRects();
const total = items.length;

items.forEach((item, i) => {
  const angle = (i / total) * 360;
  gsap.set(item, {
    rotationY: angle,
    // transformOrigin: `50% 50% ${-radius}px`,
  });
});

// Rotate continuously
gsap.to(".carousel", {
  rotationY: "+=360",
  duration: 20,
  repeat: -1,
  ease: "linear"
});
