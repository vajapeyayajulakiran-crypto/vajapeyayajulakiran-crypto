// hr.js - Scripts for Employee HR module

// Placeholder for HR module functionalities
// You can expand this file for real interactivity later

document.addEventListener('DOMContentLoaded', () => {
  console.log("Employee HR module loaded");

  // Example: Add event listeners for approve/reject buttons
  const approveButtons = document.querySelectorAll('.approve-btn');
  const rejectButtons = document.querySelectorAll('.reject-btn');

  approveButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Leave Approved!');
      // You can add logic to update status in future
    });
  });

  rejectButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Leave Rejected!');
      // You can add logic to update status in future
    });
  });
});
