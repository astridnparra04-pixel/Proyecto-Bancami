console.log("JS funcionando");
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const errorMessage = document.getElementById("error");

  const emailValido = "astridn.parra04@gmail.com";
  const passwordValido = "123456";

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === emailValido && password === passwordValido) {

      localStorage.setItem("auth", "true");
      window.location.href = "Public/dashboard.html";

    } else {
      errorMessage.textContent = "Correo o contraseña incorrectos";
    }

  });

});