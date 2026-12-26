const envelopeFloat = document.getElementById("envelopeFloat");
const envelopeContainer = document.getElementById("envelopeContainer");
const heartSealBtn = document.getElementById("heartSealBtn");
const letterPaper = document.getElementById("letterPaper");
const sceneTwoOverlay = document.getElementById("sceneTwoOverlay");
const replayBtn = document.getElementById("replayBtn");

let isOpening = false;

heartSealBtn.addEventListener("click", () => {
  if (isOpening) return;
  isOpening = true;

  // Hentikan animasi floating agar transisi 3D rapi
  envelopeFloat.classList.add("paused");
  document.body.classList.add("is-transitioning");

  // 1. Segel hati terbelah perlahan ke dua arah
  envelopeContainer.classList.add("seal-broken");

  // 2. Tutup segitiga (flap) terangkat dengan animasi 3D lembut
  setTimeout(() => {
    envelopeContainer.classList.add("flap-open");
  }, 850);

  // 3. Kertas surat Ivory Mist naik keluar dari amplop
  setTimeout(() => {
    envelopeContainer.classList.add("letter-out");
  }, 2250);

  // 4. Kertas zoom-in memenuhi layar sebagai transisi ke Scene 2
  setTimeout(() => {
    letterPaper.classList.add("zoom-fullscreen");
  }, 3750);

  // 5. Tampilkan Scene 2
  setTimeout(() => {
    sceneTwoOverlay.classList.add("active");
    sceneTwoOverlay.setAttribute("aria-hidden", "false");
  }, 5050);
});

// Tombol untuk mengulang animasi Scene 1
replayBtn.addEventListener("click", () => {
  sceneTwoOverlay.classList.remove("active");
  sceneTwoOverlay.setAttribute("aria-hidden", "true");

  letterPaper.classList.remove("zoom-fullscreen");
  envelopeContainer.classList.remove("letter-out", "flap-open", "seal-broken");
  document.body.classList.remove("is-transitioning");

  setTimeout(() => {
    envelopeFloat.classList.remove("paused");
    isOpening = false;
  }, 250);
});