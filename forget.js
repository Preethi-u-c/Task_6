function resetPassword() {

  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  const storedUsername = localStorage.getItem("username");

  errorMsg.style.display = "block";
  errorMsg.style.color = "red";

  // Check if user exists
  if (!storedUsername) {
    errorMsg.innerText = "No registered user found!";
    return false;
  }

  // Empty check
  if (password === "" || confirmPassword === "") {
    errorMsg.innerText = "All fields are required!";
    return false;
  }

  // Password length check
  if (password.length < 6) {
    errorMsg.innerText = "Password must be at least 6 characters!";
    return false;
  }

  // Match check
  if (password !== confirmPassword) {
    errorMsg.innerText = "Passwords do not match!";
    return false;
  }

  // Update password
  localStorage.setItem("password", password);

  alert("Password updated successfully!");
  window.location.href = "login.html";

  return false;
}