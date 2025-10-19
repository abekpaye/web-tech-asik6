const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const desc = document.getElementById("description").value;

  if (title === "" || desc === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <div class="task"">
      <div class="task-content">
        <strong>${title}</strong>
        <p>${desc}</p>
      </div>
      <div class="task-buttons">
        <button class="complete-btn">✔</button>
        <button class="delete-btn">✘</button>
      </div>
    </div>
  `;

  const completeBtn = li.querySelector(".complete-btn");
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
    completeBtn.textContent = li.classList.contains("completed") ? "Undo" : "✔";
  });

  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  taskList.appendChild(li);
  form.reset();
});