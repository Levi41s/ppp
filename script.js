const page = document.getElementById("page");
const introScreen = document.getElementById("introScreen");
const revealScreen = document.getElementById("revealScreen");
const replayButton = document.getElementById("replayButton");
const flashLayer = document.getElementById("flashLayer");
const crackCanvas = document.getElementById("crackCanvas");

let animationStarted = false;
let revealTimer = null;
let crackTimer = null;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  crackCanvas.width = window.innerWidth * ratio;
  crackCanvas.height = window.innerHeight * ratio;
  crackCanvas.style.width = `${window.innerWidth}px`;
  crackCanvas.style.height = `${window.innerHeight}px`;
  const ctx = crackCanvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function clearCracks() {
  const ctx = crackCanvas.getContext("2d");
  ctx.clearRect(0, 0, crackCanvas.width, crackCanvas.height);
}

function drawCrackLine(ctx, startX, startY, angle, length, depth) {
  if (depth <= 0 || length < 18) return;

  let x = startX;
  let y = startY;
  const segments = 5 + Math.floor(Math.random() * 4);

  ctx.beginPath();
  ctx.moveTo(x, y);

  for (let i = 0; i < segments; i += 1) {
    const step = length / segments;
    const localAngle = angle + (Math.random() - 0.5) * 0.36;
    x += Math.cos(localAngle) * step;
    y += Math.sin(localAngle) * step;
    ctx.lineTo(x, y);

    if (Math.random() > 0.62) {
      drawCrackLine(
        ctx,
        x,
        y,
        localAngle + (Math.random() > 0.5 ? 0.9 : -0.9),
        length * (0.28 + Math.random() * 0.16),
        depth - 1
      );
    }
  }

  ctx.stroke();
}

function drawCracks() {
  clearCracks();

  const ctx = crackCanvas.getContext("2d");
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  ctx.lineCap = "round";
  ctx.shadowBlur = 10;
  ctx.shadowColor = "rgba(255,255,255,0.3)";

  for (let layer = 0; layer < 2; layer += 1) {
    ctx.strokeStyle = layer === 0
      ? "rgba(255,255,255,0.92)"
      : "rgba(135, 190, 255, 0.34)";
    ctx.lineWidth = layer === 0 ? 1.4 : 3.2;

    for (let i = 0; i < 9; i += 1) {
      const angle = (Math.PI * 2 * i) / 9 + (Math.random() - 0.5) * 0.22;
      const length = Math.min(window.innerWidth, window.innerHeight) * (0.26 + Math.random() * 0.26);
      drawCrackLine(ctx, centerX, centerY, angle, length, 3);
    }
  }

  ctx.beginPath();
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
  ctx.fill();
}

function flashScreen() {
  flashLayer.classList.remove("flash");
  void flashLayer.offsetWidth;
  flashLayer.classList.add("flash");
}

function resetStage() {
  animationStarted = false;
  window.clearTimeout(revealTimer);
  window.clearTimeout(crackTimer);
  page.classList.remove("is-started", "is-photo-visible", "is-cracked");
  revealScreen.setAttribute("aria-hidden", "true");
  introScreen.setAttribute("aria-hidden", "false");
  flashLayer.classList.remove("flash");
  clearCracks();
}

function playSequence() {
  if (animationStarted) return;
  animationStarted = true;

  page.classList.add("is-started");
  introScreen.setAttribute("aria-hidden", "true");
  revealScreen.setAttribute("aria-hidden", "false");

  revealTimer = window.setTimeout(() => {
    page.classList.add("is-photo-visible");
  }, 550);

  crackTimer = window.setTimeout(() => {
    flashScreen();
    drawCracks();
    page.classList.add("is-cracked");
  }, 2450);
}

document.addEventListener("click", (event) => {
  if (event.target === replayButton) return;
  playSequence();
});

replayButton.addEventListener("click", () => {
  resetStage();
  window.setTimeout(() => {
    playSequence();
  }, 120);
});

window.addEventListener("resize", () => {
  resizeCanvas();
  if (page.classList.contains("is-cracked")) {
    drawCracks();
  }
});

resizeCanvas();
resetStage();
