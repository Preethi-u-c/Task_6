function login() {

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-message");

  const storedUsername = localStorage.getItem("username");
  const storedPassword = localStorage.getItem("password");

  errorMsg.textContent = "";

  // Check if user is registered
  if (!storedUsername || !storedPassword) {
    errorMsg.textContent = "No registered user found. Please register first.";
    return false;
  }

  // Validate credentials
  if (username === storedUsername && password === storedPassword) {

    // Set login session
    localStorage.setItem("isLoggedIn", "true");

    window.location.href = "home.html";
    return false;

  } else {
    errorMsg.textContent = "Incorrect username or password!";
    return false;
  }
}