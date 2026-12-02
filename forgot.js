document.getElementById("forgot-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const identifier = document.getElementById("identifier").value.trim();
  const error = document.getElementById("error");
  const success = document.getElementById("success");

  if (!identifier) {
    error.textContent = "Please enter your username or email.";
    error.hidden = false;
    return;
  }
  error.hidden = true;

  Auth.requestPasswordReset(identifier);

  // Same message whether or not the account exists, to avoid revealing which accounts are registered.
  success.textContent = "If an account matches, a password reset link has been sent.";
  success.hidden = false;
  form.hidden = true;
});
