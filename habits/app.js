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
  for (let i = 0; i < 30; i++) {
    let day = document.createElement("div");
    day.classList.add("day-box");

    indicator.append(day);

    day.addEventListener("click", function () {
      day.classList.toggle("active");

      let count = indicator.querySelectorAll(".day-box.active").length;
      let activeDays = indicator.parentElement;
      let dayNumber = activeDays.querySelector(".day-num");
      dayNumber.textContent = `${count}/30`;

      let percent = Math.round((count / 30) * 100);

      let progressPercent = activeDays.querySelector(".progress-percent");
      progressPercent.textContent = `${percent}%`;
      let color;

      let progressCircle = activeDays.querySelector(".progress-circle");

      let card = indicator.closest(".habit-card");

      if (card.classList.contains("coding-card")) {
        color = "#7952D6";
      } else if (card.classList.contains("reading-card")) {
        color = "#249B58";
      } else if (card.classList.contains("exericse-card")) {
        color = "#e77b32";
      }

      progressCircle.style.background = `conic-gradient(${color} 0% ${percent}%, #e5e7eb ${percent}% 100%)`;
    });
  }
});
