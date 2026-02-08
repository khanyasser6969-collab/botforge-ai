/* ===============================
   NAVBAR SCROLL EFFECT
================================ */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ===============================
   MOBILE MENU
================================ */
function toggleMenu() {
  document.getElementById("nav").classList.toggle("show");
}

/* ===============================
   SMOOTH SCROLL
================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
    document.getElementById("nav").classList.remove("show");
  });
});

/* ===============================
   SCROLL REVEAL
================================ */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight * 0.85;

    if (elementTop < triggerPoint) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("load", revealOnScroll);
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("resize", revealOnScroll);

/* ===============================
   HERO VIDEO FADE-IN (FIXED)
================================ */
const heroVideo = document.querySelector(".hero-media video");

if (heroVideo) {
  heroVideo.addEventListener("loadeddata", () => {
    heroVideo.classList.add("loaded"); // triggers CSS fade
  });
}

/* ===============================
   VIDEO SOUND TOGGLE (IMPORTANT)
================================ */
const soundBtn = document.getElementById("soundToggle");

if (heroVideo && soundBtn) {
  soundBtn.addEventListener("click", () => {
    if (heroVideo.muted) {
      heroVideo.muted = false;
      heroVideo.volume = 0.8;
      soundBtn.textContent = "🔊 Sound On";
    } else {
      heroVideo.muted = true;
      soundBtn.textContent = "🔇 Sound Off";
    }
  });
}

/* ===============================
   DEMO BOT CHAT
================================ */
const botInput = document.getElementById("botInput");
const botMessages = document.getElementById("botMessages");

if (botInput && botMessages) {
  botInput.addEventListener("keypress", e => {
    if (e.key === "Enter" && botInput.value.trim()) {
      const msg = botInput.value;
      botMessages.innerHTML += `<div class="bot-msg"><b>You:</b> ${msg}</div>`;

      let reply = "BOTFORGE.AI builds enterprise automation and support bots.";
      const lower = msg.toLowerCase();
      if (lower.includes("price")) reply = "Pricing is customized for enterprise needs.";
      if (lower.includes("demo")) reply = "Click 'Request Demo' above to get started.";
      if (lower.includes("hi")) reply = "Hello 👋 How can I help you today?";

      setTimeout(() => {
        botMessages.innerHTML += `<div class="bot-msg"><b>Bot:</b> ${reply}</div>`;
        botMessages.scrollTop = botMessages.scrollHeight;
      }, 500);

      botInput.value = "";
    }
  });
}

/* ===============================
   DEMO BOT OPEN / CLOSE
================================ */
const demoBot = document.getElementById("demoBot");
const chatOpenBtn = document.getElementById("chatOpenBtn");

function closeBot() {
  demoBot.classList.add("hidden");
  chatOpenBtn.classList.add("show");
}

function openBot() {
  demoBot.classList.remove("hidden");
  chatOpenBtn.classList.remove("show");
}
