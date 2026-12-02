// Auth module (demo only). Real apps must validate credentials on a server.
const Auth = (() => {
  const VALID_USER = "admin";
  const VALID_PASS = "Admin@123";
  const KEY = "loggedIn";

  return {
    login(username, password) {
      const ok = username === VALID_USER && password === VALID_PASS;
      if (ok) sessionStorage.setItem(KEY, "true");
      return ok;
    },
    logout() {
      sessionStorage.removeItem(KEY);
    },
    isAuthenticated() {
      return sessionStorage.getItem(KEY) === "true";
    },
    // Redirect to login if not authenticated
    requireAuth(loginUrl = "index.html") {
      if (!this.isAuthenticated()) window.location.href = loginUrl;
    },
  };
})();
