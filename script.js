alert("Bienvenido a mi sitio web");
function contactar() {
    window.open("https://wa.me/598092015106", "_blank");
}
function validarFormulario() {

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let mensaje = document.getElementById("mensaje").value;

    if (nombre === "" || email === "" || mensaje === "") {
        alert("Por favor completá todos los campos.");
        return false;
    }

    let asunto = "Consulta técnica de " + nombre;
    let cuerpo =
        "Email: " + email + "\n\n" +
        "Mensaje:\n" + mensaje;

    window.location.href =
        "mailto:jmacrome@gmail.com" +
        "?subject=" + encodeURIComponent(asunto) +
        "&body=" + encodeURIComponent(cuerpo);

    return false;
}
