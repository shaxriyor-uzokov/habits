let vazifalarBox = document.querySelector("#vazifalar");
let newTask = document.querySelector("#add-new-task");
let addButton = document.querySelector("#add-task-button");

let tasks = JSON.parse(localStorage.getItem("dailyTasks")) || [];

addButton.addEventListener("click", function () {
  let taskText = newTask.value.trim();

  if (taskText === "") return;

  let task = {
    id: Date.now(),
    title: taskText,
    completed: false,
  };

  tasks.push(task);

  localStorage.setItem("dailyTasks", JSON.stringify(tasks));

  newTask.value = "";

  console.log(tasks);
  render();
});

function render() {
  vazifalarBox.innerHTML = "";

  let total = tasks.length;

  let completed = tasks.filter(function (task) {
    return task.completed;
  }).length;

  let percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  taskNumbers.textContent = `${completed}/${total}`;
  percentageFigure.textContent = `${percentage}%`;
  progressCircle.style.setProperty("--progress", `${percentage}%`);

  let filteredTasks = tasks.filter(function (task) {
    if (currentFilter === "all") return true;
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "unfulfilled") return !task.completed;
  });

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
    taskButtons.append(completedBtn);
    taskButtons.append(editBtn);
    taskButtons.append(deleteBtn);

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

render();
