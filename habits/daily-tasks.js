let vazifalarBox = document.querySelector("#vazifalar");
let newTask = document.querySelector("#add-new-task");
let addButton = document.querySelector("#add-task-button");

let tasks = JSON.parse(localStorage.getItem("dailyTasks")) || [];

let sevenDaysAgo = new Date();
sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

let limitDate = `${sevenDaysAgo.getFullYear()}-${String(
  sevenDaysAgo.getMonth() + 1,
).padStart(2, "0")}-${String(sevenDaysAgo.getDate()).padStart(2, "0")}`;

tasks = tasks.filter(function (task) {
  return task.date >= limitDate;
});

localStorage.setItem("dailyTasks", JSON.stringify(tasks));

let newDayDate = new Date();
let dayDate = newDayDate.getDate();
let month = newDayDate.getMonth() + 1;
let year = newDayDate.getFullYear();

let today = `${year}-${String(month).padStart(2, "0")}-${String(dayDate).padStart(2, "0")}`;

let selectedDate = today;

addButton.addEventListener("click", function () {
  let taskText = newTask.value.trim();

  if (taskText === "") return;

  let task = {
    id: Date.now(),
    title: taskText,
    completed: false,
    date: today,
  };

  tasks.push(task);

  localStorage.setItem("dailyTasks", JSON.stringify(tasks));

  newTask.value = "";

  console.log(tasks);
  render();
});

function render() {
  vazifalarBox.innerHTML = "";

  let dayTasks = tasks.filter(function (task) {
    return task.date === selectedDate;
  });

  let total = dayTasks.length;

  let completed = dayTasks.filter(function (task) {
    return task.completed;
  }).length;

  let percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  taskNumbers.textContent = `${completed}/${total}`;
  percentageFigure.textContent = `${percentage}%`;
  progressCircle.style.setProperty("--progress", `${percentage}%`);

  let filteredTasks = tasks.filter(function (task) {
    if (task.date !== selectedDate) return false;

    if (currentFilter === "all") return true;
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "unfulfilled") return !task.completed;
  });

  let isPastDay = selectedDate !== today;

  filteredTasks.forEach(function (task, index) {
    let taskBox = document.createElement("div");

    let nameBox = document.createElement("div");
    let point = document.createElement("div");
    let taskName = document.createElement("p");

    let taskButtons = document.createElement("div");

    let completedBtn = document.createElement("button");
    let editBtn = document.createElement("button");
    let deleteBtn = document.createElement("button");

    taskName.textContent = task.title;

    taskBox.classList.add("task-box");
    nameBox.classList.add("name-box");
    taskButtons.classList.add("task-btn-box");
    taskName.classList.add("task-name");

    completedBtn.classList.add("completed-btn");
    editBtn.classList.add("edit-btn");
    deleteBtn.classList.add("delete-btn");

    point.classList.add("point");
    completedBtn.innerHTML = '<i class="ri-check-line"></i>';
    editBtn.innerHTML = '<i class="ri-edit-line"></i>';
    deleteBtn.innerHTML = '<i class="ri-delete-bin-6-line"></i>';

    vazifalarBox.append(taskBox);
    taskBox.append(nameBox);
    nameBox.append(point);
    nameBox.append(taskName);

    taskBox.append(taskButtons);

    if (isPastDay) {
      let taskStatus = document.createElement("span");

      taskStatus.classList.add("task-status");

      if (task.completed) {
        taskStatus.textContent = "Done";
        taskStatus.classList.add("status-completed");
      } else {
        taskStatus.textContent = "Not Completed";
        taskStatus.classList.add("status-unfulfilled");
      }

      taskButtons.append(taskStatus);
    } else {
      taskButtons.append(completedBtn);
      taskButtons.append(editBtn);
      taskButtons.append(deleteBtn);
    }

    if (task.completed) {
      point.classList.toggle("point-green");
    } else {
      point.classList.toggle("point-yellow");
    }

    completedBtn.addEventListener("click", function () {
      task.completed = !task.completed;

      localStorage.setItem("dailyTasks", JSON.stringify(tasks));
      render();
      console.log(tasks);
    });

    editBtn.addEventListener("click", function () {
      let editBox = document.createElement("div");
      let newTaskText = document.createElement("input");
      let ready = document.createElement("button");

      editBox.classList.add("edit-box");
      newTaskText.classList.add("new-task-text");
      ready.classList.add("ready-btn");

      ready.innerHTML = '<i class="ri-check-line"></i>';

      newTaskText.value = task.title;
      taskName.remove();

      nameBox.append(editBox);
      editBox.append(newTaskText);
      editBox.append(ready);

      ready.addEventListener("click", function () {
        task.title = newTaskText.value;
        taskName.textContent = task.title;

        nameBox.append(taskName);

        newTaskText.remove();
        ready.remove();

        console.log(tasks);
      });
    });

    deleteBtn.addEventListener("click", function () {
      tasks = tasks.filter(function (item) {
        return item.id !== task.id;
      });

      render();
      console.log(tasks);
    });
  });
}

// TASKS FILTER

let filterButtons = document.querySelectorAll(".task-box-button");

let currentFilter = "all";

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.textContent.toLowerCase();

    filterButtons.forEach(function (btn) {
      btn.classList.remove("task-box-active");
    });

    button.classList.add("task-box-active");

    render();
  });
});

// FIGURE

let taskNumbers = document.querySelector(".task-numbers");
let percentageFigure = document.querySelector(".percentage-figure");
let progressCircle = document.querySelector(".tasks-progress-circle");

let dayButton = document.querySelector(".day-tasks-button");
let dateDropdown = document.querySelector(".date-dropdown");
let selectedDateText = document.querySelector(".selected-date-text");

dayButton.addEventListener("click", function () {
  dateDropdown.classList.toggle("show");
  dateDropdown.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    let date = new Date();

    date.setDate(date.getDate() - i);

    let dateButton = document.createElement("button");

    dateButton.textContent = date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });

    dateDropdown.append(dateButton);

    dateButton.addEventListener("click", function () {
      selectedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

      selectedDateText.textContent =
        selectedDate === today
          ? "Today"
          : date.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
            });
      render();

      dateDropdown.classList.remove("show");
    });

    updateWeeklyChart();
  }
});

render();

// LINE CHART
function getWeeklyData() {
  let weeklyData = [];

  for (let i = 6; i >= 0; i--) {
    let date = new Date();
    date.setDate(date.getDate() - i);

    let dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0",
    )}-${String(date.getDate()).padStart(2, "0")}`;

    let dayTasks = tasks.filter(function (task) {
      return task.date === dateKey;
    });

    let completed = dayTasks.filter(function (task) {
      return task.completed;
    }).length;

    let percentage =
      dayTasks.length === 0
        ? null
        : Math.round((completed / dayTasks.length) * 100);

    weeklyData.push(percentage);
  }

  return weeklyData;
}

function updateWeeklyChart() {
  let weeklyData = getWeeklyData();

  let points = weeklyData.map(function (percentage, index) {
    let x = 5 + index * 20;
    let y = 58 - (percentage / 100) * 50;

    return `${x},${y}`;
  });

  let chartLine = document.querySelector(".chart-line");

  chartLine.setAttribute("points", points.join(" "));
}
