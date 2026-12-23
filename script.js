const clock = document.getElementById("clock");
const date = document.getElementById("date");

function updateTime() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("en-GB", { hour12: false });
  date.textContent = now.toISOString().slice(0, 10).replaceAll("-", ".");
}
updateTime();
setInterval(updateTime, 1000);

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("open");
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const topbar = document.querySelector(".topbar");
const sections = [...document.querySelectorAll("main section[id], main[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];

window.addEventListener("scroll", () => {
  topbar.classList.toggle("scrolled", window.scrollY > 20);

  let current = "main";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

const canvas = document.getElementById("particle-canvas");
const context = canvas.getContext("2d");
let width = 0;
let height = 0;
let particles = [];

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = width < 700 ? 28 : 70;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12
  }));
}

function drawParticles() {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#b8ff65";
  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;
    context.globalAlpha = 0.45;
    context.fillRect(particle.x, particle.y, 1, 1);

    for (let other = index + 1; other < particles.length; other++) {
      const target = particles[other];
      const distance = Math.hypot(particle.x - target.x, particle.y - target.y);
      if (distance < 90) {
        context.globalAlpha = (1 - distance / 90) * 0.16;
        context.strokeStyle = "#b8ff65";
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(target.x, target.y);
        context.stroke();
      }
    }
  });
  context.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}

resize();
drawParticles();
window.addEventListener("resize", resize);
