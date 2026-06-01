const formulario = document.getElementById("formularioMatricula");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Matrícula enviada com sucesso!");

    formulario.reset();
});