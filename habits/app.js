// DATA
let date = document.querySelector("#date");

let newDate = new Date();
let day = newDate.getDate();
let oy = newDate.getMonth() + 1;
let yil = newDate.getFullYear();

date.textContent = `${day} / ${oy} / ${yil}`;
date.classList.add("date-style");
