// tasks.js - Task Management module scripts
document.addEventListener('DOMContentLoaded', () => {
  console.log("Task Management module loaded");

  // Example: Handle create task form submission
  const form = document.getElementById('createTaskForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert(`Task "${document.getElementById('title').value}" created!`);
      form.reset();
    });
  }
});
