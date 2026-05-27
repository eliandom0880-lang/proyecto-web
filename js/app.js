const formulario = document.getElementById("formulario");

const nombre = document.getElementById("nombre");

const correo = document.getElementById("correo");

const password = document.getElementById("password");

const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    console.log("Formulario enviado");

    if (nombre.value === "" || correo.value === "" || password.value === "") {

        mensaje.innerHTML = "Todos los campos son obligatorios";

        mensaje.classList.add("error");

        return;
    }

    if (!correo.value.includes("@")) {

        mensaje.innerHTML = "Correo inválido";

        return;
    }

    if (password.value.length < 6) {

        mensaje.innerHTML = "La contraseña debe tener mínimo 6 caracteres";

        return;
    }

    mensaje.innerHTML = "Formulario enviado correctamente";

    mensaje.classList.remove("error");

    mensaje.classList.add("success");

    localStorage.setItem("nombre", nombre.value);

});