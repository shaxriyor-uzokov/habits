// DATA
let date = document.querySelector("#date");

let newDate = new Date();
let day = newDate.getDate();
let oy = newDate.getMonth() + 1;
let yil = newDate.getFullYear();

date.textContent = `${day} / ${oy} / ${yil}`;
date.classList.add("date-style");

// DAY INDICATOR
let indicators = document.querySelectorAll(".day-indicator");

indicators.forEach((indicator) => {
  let card = indicator.closest(".habit-card");
  let cardName = card.classList[1];

  let savedDays = JSON.parse(localStorage.getItem(cardName)) || [];

  let activeDaysBox = indicator.parentElement;
  let dayNumber = activeDaysBox.querySelector(".day-num");
  let progressPercent = activeDaysBox.querySelector(".progress-percent");
  let progressCircle = activeDaysBox.querySelector(".progress-circle");

  let color;

  if (card.classList.contains("coding-card")) {
    color = "#7952D6";
  } else if (card.classList.contains("reading-card")) {
    color = "#249B58";
  } else if (card.classList.contains("exericse-card")) {
    color = "#e77b32";
  }

  // 30 DAYS
  for (let i = 0; i < 30; i++) {
    let day = document.createElement("div");
    day.classList.add("day-box");
    day.dataset.index = i;

    if (savedDays.includes(String(i))) {
      day.classList.add("active");
    }

    indicator.append(day);

    day.addEventListener("click", function () {
      day.classList.toggle("active");

      let dayIndex = day.dataset.index;

      if (day.classList.contains("active")) {
        savedDays.push(dayIndex);
      } else {
        savedDays = savedDays.filter((index) => index !== dayIndex);
      }

      localStorage.setItem(cardName, JSON.stringify(savedDays));

      updateProgress();
    });
  }

  // UPDATE PROGRESS
  function updateProgress() {
    let count = savedDays.length;
    dayNumber.textContent = `${count}/30`;

    let percent = Math.round((count / 30) * 100);
    progressPercent.textContent = `${percent}%`;

    progressCircle.style.setProperty("--progress-color", color);
    progressCircle.style.setProperty("--progress", `${percent}%`);
  }

  // INITIAL PROGRESS
  updateProgress();
});
