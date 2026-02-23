document.addEventListener("DOMContentLoaded", function () {

  const toggleBtn = document.getElementById("toggleTheme");
  const html = document.documentElement;

  // Mantener tema guardado
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    html.setAttribute("data-bs-theme", savedTheme);
    toggleBtn.textContent = savedTheme === "dark" ? "☀️ Modo Claro" : "🌙 Modo Oscuro";
  }

  toggleBtn.addEventListener("click", function () {
    const currentTheme = html.getAttribute("data-bs-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    html.setAttribute("data-bs-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    toggleBtn.textContent = newTheme === "dark" ? "☀️ Modo Claro" : "🌙 Modo Oscuro";
  });

});