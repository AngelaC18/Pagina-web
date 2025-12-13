document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    if (email.trim() !== "") {
        message.textContent = "Correo recibido. Procesando inicio de sesión...";
    }
});
