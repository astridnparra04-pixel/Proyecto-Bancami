document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("formConfig");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // evita que se envíe

    const modal = new bootstrap.Modal(
      document.getElementById("actualizacionModal")
    );

    modal.show();
  });

});