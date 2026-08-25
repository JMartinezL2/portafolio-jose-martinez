document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const welcomeMessage = document.getElementById("welcomeMessage");
    const visitCount = document.getElementById("visitCount");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const mensajeInput = document.getElementById("mensaje");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const mensajeInput = document.getElementById("mensaje");
    const skillCards = document.querySelectorAll(".skill-card");
    const visitCount = document.getElementById("visitCount");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const mensajeInput = document.getElementById("mensaje");

    function actualizarTema() {
        const modoOscuro = localStorage.getItem("modoOscuro") === "true";
        document.body.classList.toggle("dark-mode", modoOscuro);
        themeToggle.textContent = modoOscuro ? "Modo claro" : "Modo oscuro";
    }

    function registrarVisita() {
        let visitas = Number(localStorage.getItem("visitasPortafolio")) || 0;
        visitas += 1;
        localStorage.setItem("visitasPortafolio", visitas);
        visitCount.textContent = `Has visitado este portafolio ${visitas} vez${visitas === 1 ? "" : "es"}.`;
        welcomeMessage.textContent = "Gracias por visitar mi portafolio.";
    }

    function cargarBorrador() {
        nombreInput.value = localStorage.getItem("borradorNombre") || "";
        correoInput.value = localStorage.getItem("borradorCorreo") || "";
        mensajeInput.value = localStorage.getItem("borradorMensaje") || "";
    }

    function guardarBorrador() {
        localStorage.setItem("borradorNombre", nombreInput.value);
        localStorage.setItem("borradorCorreo", correoInput.value);
        localStorage.setItem("borradorMensaje", mensajeInput.value);
    }

    themeToggle.addEventListener("click", function () {
        const activarModoOscuro = !document.body.classList.contains("dark-mode");
        localStorage.setItem("modoOscuro", activarModoOscuro);
        actualizarTema();
    });

    skillCards.forEach(function (card) {
        card.addEventListener("mouseover", function () {
            card.classList.add("skill-highlight");
        });

        card.addEventListener("mouseout", function () {
            card.classList.remove("skill-highlight");
        });
    });

    contactForm.addEventListener("input", guardarBorrador);

    function actualizarTema() {
        const modoOscuro = localStorage.getItem("modoOscuro") === "true";
        document.body.classList.toggle("dark-mode", modoOscuro);
        themeToggle.textContent = modoOscuro ? "Modo claro" : "Modo oscuro";
    }

    function cargarBorrador() {
        nombreInput.value = localStorage.getItem("borradorNombre") || "";
        correoInput.value = localStorage.getItem("borradorCorreo") || "";
        mensajeInput.value = localStorage.getItem("borradorMensaje") || "";
    }

    function guardarBorrador() {
        localStorage.setItem("borradorNombre", nombreInput.value);
        localStorage.setItem("borradorCorreo", correoInput.value);
        localStorage.setItem("borradorMensaje", mensajeInput.value);
    }

    themeToggle.addEventListener("click", function () {
        const activarModoOscuro = !document.body.classList.contains("dark-mode");
        localStorage.setItem("modoOscuro", activarModoOscuro);
        actualizarTema();
    });

    contactForm.addEventListener("input", guardarBorrador);

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre = nombreInput.value.trim();
        const correo = correoInput.value.trim();
        const mensaje = mensajeInput.value.trim();

        if (nombre === "" || correo === "" || mensaje === "") {
            formStatus.textContent = "Por favor, completa nombre, correo y mensaje.";
            formStatus.className = "form-status error";
            return;
        }

        formStatus.textContent = `Gracias, ${nombre}. Tu mensaje fue validado correctamente.`;
        formStatus.className = "form-status success";
        localStorage.removeItem("borradorNombre");
        localStorage.removeItem("borradorCorreo");
        localStorage.removeItem("borradorMensaje");
    });

    actualizarTema();
    registrarVisita();
    cargarBorrador();
});
