
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTOS DE LA PAGINA
    const pantallaInicio = document.getElementById("pantallaInicio");
    const paginaPrincipal = document.getElementById("paginaPrincipal");
    const corazon = document.getElementById("corazon");

    // COMPROBAR QUE EXISTAN LOS ELEMENTOS
    if (!pantallaInicio || !paginaPrincipal || !corazon) {
        console.error("No se encontraron los elementos de inicio.");
        return;
    }

    let iniciado = false;

    // AL PULSAR EL CORAZON
    corazon.addEventListener("click", function () {

        if (iniciado) return;

        iniciado = true;
        corazon.disabled = true;

        // DESAPARECE LA PANTALLA INICIAL
        pantallaInicio.style.opacity = "0";

        setTimeout(function () {

            pantallaInicio.style.display = "none";

            // MOSTRAR LA PAGINA PRINCIPAL
            paginaPrincipal.classList.remove("oculto");

            // VOLVER AL INICIO DE LA PAGINA
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 900);

    });

});
