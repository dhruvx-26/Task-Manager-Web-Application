window.onload = loadTasks;


document.getElementById("addBtn").onclick = addTask;

document.getElementById("taskInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") addTask();
});

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let text = taskInput.value.trim();
  if (text === "") return;

  let li = createTaskElement(text);
  document.getElementById("taskList").appendChild(li);

  saveTasks();
  taskInput.value = "";
}

function createTaskElement(text) {
  let li = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = text;

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function() {
    li.remove();
    saveTasks();
  };

  li.appendChild(span);
  li.appendChild(delBtn);
  return li;
}

function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList span").forEach(span => {
    tasks.push(span.textContent);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(text => {
    let li = createTaskElement(text);
    document.getElementById("taskList").appendChild(li);
  });
}