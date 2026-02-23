document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formTransferencia");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // evita recargar

        let cuenta = document.getElementById("cuenta").value.trim();
        let monto = document.getElementById("monto").value.trim();
        let concepto = document.getElementById("concepto").value.trim();

        // Validaciones
        if (cuenta === "" || monto === "" || concepto === "") {
            alert("❌ Error: Todos los campos son obligatorios.");
            return;
        }

        if (monto <= 0) {
            alert("❌ Error: El monto debe ser mayor a 0.");
            return;
        }

        if (cuenta.length < 6) {
            alert("❌ Error: Número de cuenta inválido.");
            return;
        }

        // Éxito
        alert("✅ Transferencia realizada con éxito.");

        form.reset();
    });

});