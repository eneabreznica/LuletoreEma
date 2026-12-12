const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

if (togglePassword) {
  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePassword.textContent = "Fshih";
    } else {
      passwordInput.type = "password";
      togglePassword.textContent = "Shfaq";
    }
  });
}