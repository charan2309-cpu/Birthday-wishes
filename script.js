
// =====================================
// AISHU BIRTHDAY WEBSITE - JAVASCRIPT
// =====================================

// Surprise elements
const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

// Lightbox elements
const photoImages = document.querySelectorAll(".memories img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

// =====================================
// 1. TWO-SECOND BIRTHDAY SOUND
// =====================================

function playBirthdaySound() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  const audioContext = new AudioContextClass();

  const notes = [523.25, 659.25, 783.99, 1046.50];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    const startTime = audioContext.currentTime + index * 0.4;

    gain.gain.setValueAtTime(0.25, startTime);
    gain.gain.exponentialRampToValueAtTime(
      0.01,
      startTime + 0.5
    );

    oscillator.start(startTime);
    oscillator.stop(startTime + 0.5);
  });

  setTimeout(() => audioContext.close(), 2200);
}

// =====================================
// 2. GOLDEN SPRINKLES
// =====================================

function createSprinkles() {
  const colors = [
    "#FFD700",
    "#FFC000",
    "#DAA520",
    "#F5C542",
    "#FFF2A6"
  ];

  for (let i = 0; i < 200; i++) {
    const sprinkle = document.createElement("div");

    sprinkle.className = "birthday-sprinkle";

    sprinkle.style.position = "fixed";
    sprinkle.style.left = Math.random() * 100 + "vw";
    sprinkle.style.top = "-20px";
    sprinkle.style.zIndex = "999999";
    sprinkle.style.pointerEvents = "none";

    sprinkle.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    sprinkle.style.width = (5 + Math.random() * 7) + "px";
    sprinkle.style.height = (8 + Math.random() * 10) + "px";

    sprinkle.style.borderRadius = "2px";
    sprinkle.style.boxShadow = "0 0 8px #FFD700";

    sprinkle.style.animation = 
      `goldenFall ${3 + Math.random() * 2}s linear forwards`;

    document.body.appendChild(sprinkle);

    setTimeout(() => {
      sprinkle.remove();
    }, 5500);
  }
}

// =====================================
// 3. SURPRISE BUTTON
// =====================================

if (surpriseBtn && surprise) {
  surpriseBtn.addEventListener("click", () => {

    surprise.classList.remove("hidden");

    createSprinkles();

    try {
      playBirthdaySound();
    } catch (error) {
      console.log("Sound could not play:", error);
    }

    surpriseBtn.textContent = "SURPRISE OPENED ♥";
    surpriseBtn.disabled = true;

    surprise.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
}

// =====================================
// 4. OPEN PHOTOS
// =====================================

photoImages.forEach((photo) => {
  photo.style.cursor = "pointer";

  photo.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = photo.src;
    lightbox.classList.remove("hidden");
  });
});

// =====================================
// 5. CLOSE PHOTO LIGHTBOX
// =====================================

function closePhoto() {
  if (lightbox) {
    lightbox.classList.add("hidden");
  }
}

if (closeLightbox) {
  closeLightbox.addEventListener("click", closePhoto);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closePhoto();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePhoto();
  }
});
