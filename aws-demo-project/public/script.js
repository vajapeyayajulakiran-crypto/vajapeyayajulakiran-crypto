// script.js

// Registration form
document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.querySelector('input[name="username"]').value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:4000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    alert(data.message);
    if (res.ok) window.location.href = "login.html";
  } catch (err) {
    alert("Error: " + err.message);
  }
});

// Login form
document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:4000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (res.ok) {
      sessionStorage.setItem("token", data.token); // Save token
      alert("✅ Login successful");
      window.location.href = "dashboard.html";
    } else {
      alert("❌ " + data.message);
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
});

// Logout button
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  sessionStorage.removeItem("token");
  window.location.href = "login.html";
});
