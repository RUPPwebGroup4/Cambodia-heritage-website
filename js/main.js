// Variables
//Variables of the lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// Functions

//lightbox functions
function openLightbox(img) {
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex");
  document.body.style.overflow = "hidden"; // stop page scrolling behind
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");
  document.body.style.overflow = "";
}

// Every image inside a card opens the lightbox
document.querySelectorAll("article img").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img));
});

// Close on backdrop click, X button, or Escape
lightbox.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
// Every image inside a gally(bayon) opens the lightbox
document.querySelectorAll("#galleries img").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img));
});
