// === Настройки ===
const emotions = [
  "idle", "walk1", "walk2", "happy", "lover", "angry",
  "greetings1", "greetings2", "sad1", "sad2", "serious",
  "sleepy", "speaks"
];

// === Панель внизу ===
const PANEL_HEIGHT = 10;
const panel = document.createElement("div");
panel.style.position = "fixed";
panel.style.bottom = "0";
panel.style.left = "0";
panel.style.width = "100%";
panel.style.height = PANEL_HEIGHT + "px";
panel.style.background = "#ccc"; // можно изменить цвет
panel.style.zIndex = "1";
document.body.appendChild(panel);

const talkPhrases = [
  "Сегодня хороший день!",
  "Я немного устала...",
  "Ты скучал по мне?",
  "Надеюсь, всё в порядке!",
  "Хочешь поговорить?"
];

const evia = document.createElement("img");
evia.id = "evia";
document.body.appendChild(evia);

let posX = 100;
let direction = 1;
let emotion = "idle";
let frame = 0;
let walking = true;

// === Стили прямо из JS ===
evia.style.position = "absolute";
evia.style.top = "0px"; // временно, потом пересчитаем
evia.style.zIndex = "2"; // чтобы была поверх панели
evia.style.left = posX + "px";
evia.style.width = "200px";
evia.style.userSelect = "none";
evia.style.pointerEvents = "auto";
evia.style.transition = "transform 0.2s";
evia.style.cursor = "pointer";
evia.src = `images/${emotion}.png`;
function placeOnFloor() {
  const eviaHeight = evia.height;
  evia.style.top = (window.innerHeight - PANEL_HEIGHT - eviaHeight) + "px";
}

// Когда картинка загружается — ставим на пол
evia.onload = placeOnFloor;

// Когда меняется размер окна — тоже ставим на пол
window.addEventListener("resize", placeOnFloor);


// === Движение и эмоции ===
function updateEvia() {
  frame++;

  // Если Эвия "ходит"
  if (walking) {
    if (frame % 30 === 0) {
      emotion = emotion === "walk1" ? "walk2" : "walk1";
      evia.src = `images/${emotion}.png`;
    }

    posX += direction * 1.2;

    // === Проверка границ экрана (чтобы не выходила) ===
    const maxX = window.innerWidth - evia.width - 10;
    const minX = 10;

    if (posX >= maxX) {
      posX = maxX;
      direction = -1;
      evia.style.transform = "scaleX(-1)";
    } else if (posX <= minX) {
      posX = minX;
      direction = 1;
      evia.style.transform = "scaleX(1)";
    }

    evia.style.left = posX + "px";
  }

  requestAnimationFrame(updateEvia);
}

// === Случайные эмоции каждые 10–15 минут ===
setInterval(() => {
  if (!walking) return;
  walking = false;
  const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
  evia.src = `images/${randomEmotion}.png`;

  // Иногда она говорит фразу
  if (Math.random() < 0.5) {
    const phrase = talkPhrases[Math.floor(Math.random() * talkPhrases.length)];
    const bubble = document.createElement("div");
    bubble.innerText = phrase;
    bubble.style.position = "absolute";
    bubble.style.bottom = "230px";
    bubble.style.left = posX + "px";
    bubble.style.background = "rgba(255,255,255,0.8)";
    bubble.style.padding = "6px 10px";
    bubble.style.borderRadius = "10px";
    bubble.style.fontFamily = "sans-serif";
    bubble.style.fontSize = "14px";
    bubble.style.transition = "opacity 1s";
    document.body.appendChild(bubble);

    setTimeout(() => (bubble.style.opacity = "0"), 4000);
    setTimeout(() => bubble.remove(), 5000);
  }

  setTimeout(() => {
    walking = true;
  }, 4000);
}, (Math.random() * 5 + 10) * 60 * 1000); // 10–15 минут

// === Клик по Эвии вызывает эмоцию ===
evia.addEventListener("click", () => {
  walking = false;
  const clickEmotions = ["happy", "lover", "greetings1", "greetings2"];
  const randomEmotion = clickEmotions[Math.floor(Math.random() * clickEmotions.length)];
  evia.src = `images/${randomEmotion}.png`;

  setTimeout(() => {
    walking = true;
  }, 4000);
});
let deferredPrompt;
const installButton = document.getElementById("installButton");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installButton.style.display = "block";
});

installButton.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === "accepted") {
    console.log("Пользователь установил приложение!");
  } else {
    console.log("Пользователь отказался от установки.");
  }
  deferredPrompt = null;
  installButton.style.display = "none";
});

// Если уже установлено, скрываем кнопку
window.addEventListener("appinstalled", () => {
  installButton.style.display = "none";
});
const chibi = document.getElementById('chibi');
const bubble = document.getElementById('speech-bubble');

const phrases = [
  "Привет! 💕",
  "Как твое настроение?",
  "Я скучала по тебе 💖",
  "Сегодня отличный день!",
  "Кликаешь по мне? Хи-хи~"
];

function showPhrase() {
  const text = phrases[Math.floor(Math.random() * phrases.length)];
  bubble.textContent = text;
  bubble.style.opacity = 1;

  setTimeout(() => {
    bubble.style.opacity = 0;
  }, 3000);
}

chibi.addEventListener('click', showPhrase);


// === Запуск ===
updateEvia();
