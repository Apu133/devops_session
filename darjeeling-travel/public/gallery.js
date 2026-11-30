const photos = Array.from(document.querySelectorAll(".gallery img"));
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
const closeBtn = document.getElementById("lb-close");
const prevBtn = document.getElementById("lb-prev");
const nextBtn = document.getElementById("lb-next");

let current = 0;
let lastFocused = null;

function showPhoto(i) {
  current = (i + photos.length) % photos.length; // wrap around
  const photo = photos[current];
  lbImg.src = photo.dataset.full || photo.src;   // use a bigger file if data-full is set
  lbImg.alt = photo.alt;
  lbCap.textContent = photo.alt;
}

function openLightbox(i) {
  lastFocused = document.activeElement;
  showPhoto(i);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";       // stop page scrolling behind
  closeBtn.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lbImg.src = "";
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

photos.forEach((photo, i) => {
  photo.tabIndex = 0;                            // reachable with the keyboard
  photo.setAttribute("role", "button");
  photo.addEventListener("click", () => openLightbox(i));
  photo.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(i);
    }
  });
});

closeBtn.addEventListener("click", closeLightbox);
prevBtn.addEventListener("click", () => showPhoto(current - 1));
nextBtn.addEventListener("click", () => showPhoto(current + 1));

// Click on the dark backdrop closes it
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(current - 1);
  if (e.key === "ArrowRight") showPhoto(current + 1);
});