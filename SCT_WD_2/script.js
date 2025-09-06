let startTime, updatedTime, difference = 0, tInterval;
let running = false;
let lapCounter = 1;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function startTimer() {
  if (!running) {
    startTime = new Date().getTime() - difference;
    tInterval = setInterval(updateTime, 10); // update every 10ms (fast)
    running = true;
  }
}

function pauseTimer() {
  if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
  }
}

function resetTimer() {
  clearInterval(tInterval);
  display.innerHTML = "00:00:00.000";
  difference = 0;
  running = false;
  laps.innerHTML = "";
  lapCounter = 1;
}

function updateTime() {
  updatedTime = new Date().getTime() - startTime;
  
  let hours = Math.floor((updatedTime / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((updatedTime / (1000 * 60)) % 60);
  let seconds = Math.floor((updatedTime / 1000) % 60);
  let milliseconds = Math.floor((updatedTime % 1000));

  display.innerHTML =
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + "." +
    (milliseconds < 100 ? (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) : milliseconds);
}

function recordLap() {
  if (running) {
    let lapTime = display.innerHTML;
    let li = document.createElement("li");
    li.innerText = `Lap ${lapCounter++}: ${lapTime}`;
    laps.appendChild(li);
  }
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);
