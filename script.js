/* 
   NAVBAR SCROLL EFFECT
 */
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/*  MOBILE MENU */
function toggleMenu() {
  document.getElementById("nav").classList.toggle("show");
}

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
    document.getElementById("nav").classList.remove("show");
  });
});

/* VIDEO SOUND TOGGLE */
document.addEventListener("DOMContentLoaded", () => {
  const heroVideo = document.getElementById("heroVideo");
  const soundBtn = document.getElementById("soundToggle");

  console.log("video:", heroVideo);
  console.log("button:", soundBtn);

  if (!heroVideo || !soundBtn) return;

  soundBtn.addEventListener("click", () => {
    heroVideo.muted = !heroVideo.muted;

    if (!heroVideo.muted) {
      heroVideo.volume = 0.8;
      heroVideo.play();
      soundBtn.textContent = "🔊 Sound On";
    } else {
      soundBtn.textContent = "🔇 Sound Off";
    }
  });
});



