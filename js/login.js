document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (Auth.login(username, password)) {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").textContent = "Invalid username or password.";
  }
});
