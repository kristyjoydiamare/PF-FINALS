let tasks = [];

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(task);
  input.value = "";
  renderTasks();
});

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach(function(task) {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    li.addEventListener("click", function(e) {
      if (e.target.tagName === "BUTTON") return;

      task.completed = !task.completed;
      renderTasks();
    });

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.classList.add("delete-btn");

    btn.addEventListener("click", function(e) {
      tasks = tasks.filter(function(t) {
        return t.id !== task.id;
      });
      renderTasks();
    });

    li.appendChild(btn);
    list.appendChild(li);
  });
}