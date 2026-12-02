// Demo-only auth. Credentials are hardcoded client-side — NOT secure; replace with a real backend.
const Auth = (() => {
  const VALID_USERS = {
    admin: "admin123",
    user: "password123",
  };
  const KEY = "loggedInUser";

  return {
    login(username, password) {
      if (VALID_USERS[username] === password) {
        sessionStorage.setItem(KEY, username);
        return true;
      }
      return false;
    },
    logout() {
      sessionStorage.removeItem(KEY);
    },
    // Demo stub: a real backend should generate a single-use, expiring token and email it.
    requestPasswordReset(identifier) {
      return Promise.resolve();
    },
    currentUser() {
      return sessionStorage.getItem(KEY);
    },
  };
})();
