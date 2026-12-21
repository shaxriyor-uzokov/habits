let vazifalarBox = document.querySelector("#vazifalar");
let newTask = document.querySelector("#add-new-task");
let addButton = document.querySelector("#add-task-button");

let tasks = [];

addButton.addEventListener("click", function () {
  let taskText = newTask.value.trim();

  if (taskText === "") return;

  let task = {
    id: Date.now(),
    title: taskText,
    completed: false,
  };

  tasks.push(task);

  newTask.value = "";

  console.log(tasks);
  render();
});

function render() {
  vazifalarBox.innerHTML = "";

  tasks.forEach(function (task, index) {
    let taskBox = document.createElement("div");

    let nameBox = document.createElement("div");
    let point = document.createElement("div");
    let taskName = document.createElement("p");

    let taskButtons = document.createElement("div");

    let completedBtn = document.createElement("button");
    let editBtn = document.createElement("button");
    let deleteBtn = document.createElement("button");

    taskName.textContent = task.title;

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
      point.classList.add("point-green");
    } else {
      point.classList.add("point-yellow");
    }

    completedBtn.addEventListener("click", function () {
      task.completed = true;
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
