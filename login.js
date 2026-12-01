if (Auth.currentUser()) window.location.replace("dashboard.html");

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (!username || !password) {
    error.textContent = "Please enter username and password.";
    error.hidden = false;
    return;
  }

  if (Auth.login(username, password)) {
    window.location.href = "dashboard.html";
  } else {
    error.textContent = "Invalid username or password.";
    error.hidden = false;
  }
});
