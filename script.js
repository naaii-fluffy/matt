const envelopeSection = document.getElementById("envelopeSection");
const questionSection = document.getElementById("questionSection");
const noSection = document.getElementById("noSection");
const successSection = document.getElementById("successSection");

const envelopeWrapper = document.getElementById("envelopeWrapper");
const openEnvelope = document.getElementById("openEnvelope");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const retryButton = document.getElementById("retryButton");
const backToEnvelope = document.getElementById("backToEnvelope");
const fireworks = document.getElementById("fireworks");

let isOpening = false;

function showScreen(screenToShow) {
  [envelopeSection, questionSection, noSection, successSection].forEach(section => {
    section.classList.add("d-none");
  });
  screenToShow.classList.remove("d-none");
}

function returnToEnvelope() {
  isOpening = false;
  envelopeWrapper.classList.remove("open");
  noButton.classList.remove("explode");
  noButton.disabled = false;
  showScreen(envelopeSection);
}

function openTheLetter() {
  if (isOpening) return;
  isOpening = true;
  envelopeWrapper.classList.add("open");
  openEnvelope.disabled = true;

  window.setTimeout(() => {
    showScreen(questionSection);
    openEnvelope.disabled = false;
    isOpening = false;
  }, 850);
}

envelopeWrapper.addEventListener("click", openTheLetter);
openEnvelope.addEventListener("click", openTheLetter);
backToEnvelope.addEventListener("click", returnToEnvelope);

noButton.addEventListener("click", () => {
  if (noButton.disabled) return;
  noButton.disabled = true;
  noButton.classList.add("explode");

  window.setTimeout(() => {
    showScreen(noSection);
  }, 520);
});

retryButton.addEventListener("click", () => {
  noButton.classList.remove("explode");
  noButton.disabled = false;
  showScreen(questionSection);
});

document.querySelectorAll(".return-button").forEach(button => {
  button.addEventListener("click", returnToEnvelope);
});

yesButton.addEventListener("click", () => {
  showScreen(successSection);
  launchFireworks();
});

function launchFireworks() {
  fireworks.innerHTML = "";
  const colors = ["#e58da7", "#b96b85", "#f1c2a0", "#d7a6c0", "#f5d9df"];

  for (let burst = 0; burst < 5; burst++) {
    window.setTimeout(() => {
      for (let i = 0; i < 17; i++) {
        const spark = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 17;
        const distance = 45 + Math.random() * 85;
        spark.className = "spark";
        spark.style.left = `${15 + Math.random() * 70}%`;
        spark.style.top = `${12 + Math.random() * 70}%`;
        spark.style.background = colors[Math.floor(Math.random() * colors.length)];
        spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        spark.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
        fireworks.appendChild(spark);
        window.setTimeout(() => spark.remove(), 1600);
      }
    }, burst * 280);
  }
}
