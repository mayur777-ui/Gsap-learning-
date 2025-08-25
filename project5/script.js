// Select elements
const underline = document.querySelector(".underline");
const navItems = document.querySelectorAll(".nav ul li");

navItems.forEach(item => {
  item.addEventListener("mouseenter", e => {
    const rect = e.target.getBoundingClientRect();
    const parentRect = e.target.parentNode.getBoundingClientRect();

    // Animate underline to hovered item
    gsap.to(underline, {
      x: rect.left - parentRect.left,
      width: rect.width,
      duration: 0.4,
      ease: "power3.out"
    });
  });
});

document.querySelector(".nav ul").addEventListener("mouseleave", () => {
  // Optionally shrink underline back on leave
  gsap.to(underline, {
    width: 0,
    duration: 0.3,
    ease: "power3.inOut"
  });
});
