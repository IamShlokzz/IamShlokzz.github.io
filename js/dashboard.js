Auth.requireAuth();

document.getElementById("logout").addEventListener("click", () => {
  Auth.logout();
  window.location.href = "index.html";
});
