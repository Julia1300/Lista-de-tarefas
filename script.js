// Elementos da lista
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskText = document.getElementById("taskText");
const taskTime = document.getElementById("taskTime");

// Pomodoro
const timerDisplay = document.getElementById("timerDisplay");
const startPomodoro = document.getElementById("startPomodoro");
const resetPomodoro = document.getElementById("resetPomodoro");
const finishSound = document.getElementById("finishSound");

let timer;
let minutes = 25;
let seconds = 0;
let isRunning = false;

// Função: Atualiza display
function updateDisplay() {
  timerDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Função: Adiciona tarefa
addTaskBtn.addEventListener("click", () => {
  const text = taskText.value.trim();
  const time = taskTime.value;

  if (text === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text} ${time ? `⏰ ${time}` : ""}</span>
    <button class="delete-btn">✖</button>
  `;
  taskList.appendChild(li);

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.classList.add("fadeOut");
    setTimeout(() => li.remove(), 300);
  });

  taskText.value = "";
  taskTime.value = "";
});

// Timer Pomodoro
startPomodoro.addEventListener("click", () => {
  if (isRunning) return;
  isRunning = true;
  timer = setInterval(() => {
    if (seconds === 0) {
      if (minutes === 0) {
        clearInterval(timer);
        isRunning = false;
        finishSound.play();
        alert("Tempo esgotado! Vá beber água e fingir que está tudo sob controle.");
        minutes = 25;
        seconds = 0;
        updateDisplay();
        return;
      }
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }
    updateDisplay();
  }, 1000);
});

resetPomodoro.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  minutes = 25;
  seconds = 0;
  updateDisplay();
});

updateDisplay();
