const formulario = document.querySelector(".formulario");
const campoFecha = document.querySelector("#fecha");

const fechaActual = new Date();

const fechaMinima = fechaActual.toISOString().split("T")[0];

campoFecha.min = fechaMinima;
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener los datos
    const nombre = document.querySelector("#nombre").value;
    const telefono = document.querySelector("#telefono").value;
    const edad = document.querySelector("#edad").value;
    const fecha = document.querySelector("#fecha").value;
    const personas = document.querySelector("#personas").value;
    const experiencia = document.querySelector("#experiencia").value;

    // Crear mensaje
    const mensaje = `
¡Hola! Quiero reservar una clase de surf.

Nombre: ${nombre}
WhatsApp: ${telefono}
Edad: ${edad}
Fecha preferida: ${fecha}
Cantidad de personas: ${personas}
Experiencia: ${experiencia}
`;

    // Preparar enlace de WhatsApp
    const numero = "5491145678920";

    const enlace = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
const confirmacion = document.querySelector("#mensaje-confirmacion");

confirmacion.textContent = "¡Perfecto! Estamos preparando tu solicitud de reserva.";
    // Abrir WhatsApp
    window.open(enlace, "_blank");

});