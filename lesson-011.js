(() => {
  const $ = id => document.getElementById(id);

  // Hospital task manager: in-memory demo data only.
  const tasks = [];
  let nextId = 1;
  const taskForm = $("taskForm");
  const taskInput = $("taskInput");
  const searchInput = $("searchInput");
  const taskList = $("taskList");
  const taskMessage = $("taskMessage");

  function updateStatistics() {
    const completed = tasks.filter(task => task.completed).length;
    $("totalCount").textContent = tasks.length;
    $("pendingCount").textContent = tasks.length - completed;
    $("completedCount").textContent = completed;
  }

  function renderTasks() {
    const term = searchInput.value.trim().toLowerCase();
    const visible = tasks.filter(task => task.name.toLowerCase().includes(term));
    taskList.replaceChildren();

    if (!visible.length) {
      const empty = document.createElement("li");
      empty.className = "empty-state";
      empty.textContent = tasks.length ? "No tasks match your search." : "No tasks yet. Add one above!";
      taskList.appendChild(empty);
    }

    for (const task of visible) {
      const item = document.createElement("li");
      item.className = "task-row" + (task.completed ? " is-complete" : "");
      const name = document.createElement("span");
      name.className = "task-name";
      name.textContent = task.name;

      const actions = document.createElement("div");
      actions.className = "task-actions";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.dataset.action = "toggle";
      toggle.dataset.id = task.id;
      toggle.textContent = task.completed ? "Undo" : "Complete";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete";
      remove.dataset.action = "delete";
      remove.dataset.id = task.id;
      remove.textContent = "Delete";
      actions.append(toggle, remove);
      item.append(name, actions);
      taskList.appendChild(item);
    }
    updateStatistics();
  }

  taskForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = taskInput.value.trim();
    if (!name) {
      taskMessage.textContent = "Please enter a task.";
      return;
    }
    tasks.push({ id: nextId++, name, completed: false });
    taskInput.value = "";
    taskMessage.textContent = "Task added successfully!";
    renderTasks();
    taskInput.focus();
  });

  searchInput.addEventListener("input", renderTasks);

  // One delegated listener handles all task action buttons, including future ones.
  taskList.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button || !taskList.contains(button)) return;
    const id = Number(button.dataset.id);
    const task = tasks.find(item => item.id === id);
    if (!task) return;

    if (button.dataset.action === "toggle") task.completed = !task.completed;
    if (button.dataset.action === "delete") {
      const index = tasks.findIndex(item => item.id === id);
      if (index !== -1) tasks.splice(index, 1);
    }
    renderTasks();
  });

  // Input event laboratory.
  $("labText").addEventListener("input", event => {
    $("labTextOutput").textContent = event.currentTarget.value || "Nothing typed yet";
    $("labCharCount").textContent = event.currentTarget.value.length;
  });

  // Keyboard event laboratory.
  $("labKeyboard").addEventListener("keydown", event => {
    $("labKeyOutput").textContent = event.key === " " ? "Space" : event.key;
  });

  // Click event laboratory.
  let clicks = 0;
  $("labClick").addEventListener("click", () => {
    clicks += 1;
    $("labClickCount").textContent = clicks;
  });
  $("labClickReset").addEventListener("click", () => {
    clicks = 0;
    $("labClickCount").textContent = clicks;
  });

  // Mouse enter / leave laboratory.
  const mouseBox = $("labMouseBox");
  mouseBox.addEventListener("mouseenter", () => {
    mouseBox.style.backgroundColor = "#bbf7d0";
    mouseBox.style.color = "#14532d";
    $("labMouseStatus").textContent = "Pointer entered the box!";
  });
  mouseBox.addEventListener("mouseleave", () => {
    mouseBox.style.backgroundColor = "#dbeafe";
    mouseBox.style.color = "#17365d";
    $("labMouseStatus").textContent = "Pointer left the box.";
  });

  // Change event laboratory.
  $("labDepartment").addEventListener("change", event => {
    $("labDepartmentOutput").textContent = event.currentTarget.value;
  });

  // Bubbling demo: listeners on child and parent containers.
  $("bubbleOuter").addEventListener("click", event => {
    if (event.target.closest("#bubbleButton")) return;
    $("bubbleOutput").textContent = "Outer parent received a click.";
  });
  $("bubbleInner").addEventListener("click", event => {
    if (event.target.closest("#bubbleButton")) return;
    $("bubbleOutput").textContent = "Inner child received a click, then it bubbles to the outer parent.";
  });
  $("bubbleButton").addEventListener("click", () => {
    $("bubbleOutput").textContent = "Button listener → Inner child listener → Outer parent listener (bubbling).";
  });

  // Ten-question exam.
  const examForm = $("examForm");
  examForm.addEventListener("submit", event => {
    event.preventDefault();
    const questions = [...examForm.querySelectorAll(".question")];
    let score = 0;
    let answered = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      const correct = selected && selected.value === question.dataset.answer;
      if (selected) answered += 1;
      if (correct) score += 1;
      question.classList.toggle("correct", !!correct);
      question.classList.toggle("incorrect", !!selected && !correct);
    });
    const percent = Math.round(score / questions.length * 100);
    $("examResult").textContent = answered < questions.length
      ? "You answered " + answered + "/10. Score: " + score + "/10 (" + percent + "%). Complete every question, then submit again."
      : "Your score: " + score + "/10 (" + percent + "%). " + (score >= 7 ? "Excellent! Lesson passed." : "Keep practising and try again. You need 7/10 to pass.");
  });

  $("retryExam").addEventListener("click", () => {
    examForm.reset();
    examForm.querySelectorAll(".question").forEach(question => {
      question.classList.remove("correct", "incorrect");
    });
    $("examResult").textContent = "0/10 answered";
  });

  renderTasks();
})();