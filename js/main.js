// Navbar active + smooth scroll
const links = document.querySelectorAll("nav a");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    document
      .querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// View Collection box
function goToCollection() {
  document
    .querySelector("#collection")
    .scrollIntoView({ behavior: "smooth" });
}

// Product click animation
document.querySelectorAll(".product").forEach(p => {
  p.addEventListener("click", () => {
    p.style.transform = "scale(0.95)";
    setTimeout(() => {
      p.style.transform = "scale(1)";
    }, 150);
  });
});