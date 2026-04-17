const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// hover effect
document.querySelectorAll("a, .card").forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "scale(2)";
    cursor.style.opacity = "0.7";
  });

  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "scale(1)";
    cursor.style.opacity = "1";
  });
});