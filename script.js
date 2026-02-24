const form = document.getElementById("registroForm");
const mensajeExito = document.getElementById("mensajeExito");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Siempre bloqueamos envío por defecto

    let valido = true;
    mensajeExito.textContent = "";

    const campos = form.querySelectorAll("input, select, textarea");

    campos.forEach(campo => {
        const error = campo.parentElement.querySelector(".error");

        if (error) {
            error.textContent = "";
        }

        campo.classList.remove("error-input");

        // Validación HTML5
        if (!campo.checkValidity()) {
            valido = false;
            campo.classList.add("error-input");

            if (campo.validity.valueMissing) {
                error.textContent = "Este campo es obligatorio.";
            } else if (campo.validity.patternMismatch) {
                error.textContent = "Formato no válido.";
            } else if (campo.validity.rangeOverflow || campo.validity.rangeUnderflow) {
                error.textContent = "Valor fuera del rango permitido.";
            } else if (campo.validity.tooShort) {
                error.textContent = "Texto demasiado corto.";
            }
        }
    });

    // Validación personalizada adicional

    const edad = document.getElementById("edad").value;
    const entrada = document.getElementById("entrada").value;

    // Regla personalizada: VIP solo mayores de 21
    if (entrada === "vip" && edad < 21) {
        valido = false;
        document.getElementById("edad").classList.add("error-input");
        document.getElementById("edad")
            .parentElement.querySelector(".error")
            .textContent = "Para entrada VIP debes tener al menos 21 años.";
    }

    // Fecha no puede ser anterior a hoy
    const fechaSeleccionada = new Date(document.getElementById("fecha").value);
    const hoy = new Date();
    hoy.setHours(0,0,0,0);

    if (fechaSeleccionada < hoy) {
        valido = false;
        document.getElementById("fecha").classList.add("error-input");
        document.getElementById("fecha")
            .parentElement.querySelector(".error")
            .textContent = "No puedes seleccionar una fecha pasada.";
    }

    if (valido) {
        mensajeExito.textContent = "Formulario enviado correctamente ✔";
        form.reset();
    }
});