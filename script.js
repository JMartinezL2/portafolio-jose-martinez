document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");
    const welcomeMessage = document.getElementById("welcomeMessage");
    const visitCount = document.getElementById("visitCount");

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const mensajeInput = document.getElementById("mensaje");

    const skillCards = document.querySelectorAll(".skill-card");


    // ==========================================
    // FUNCIÓN 1: ACTUALIZAR TEMA
    // ==========================================

    function actualizarTema() {

        const modoOscuro =
            localStorage.getItem("modoOscuro") === "true";

        document.body.classList.toggle(
            "dark-mode",
            modoOscuro
        );

        themeToggle.textContent =
            modoOscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
    }


    // ==========================================
    // FUNCIÓN 2: REGISTRAR VISITAS
    // ==========================================

    function registrarVisita() {

        let visitas =
            Number(localStorage.getItem("visitasPortafolio")) || 0;

        visitas++;

        localStorage.setItem(
            "visitasPortafolio",
            visitas
        );

        visitCount.textContent =
            `Has visitado este portafolio ${visitas} vez${visitas === 1 ? "" : "es"}.`;

        welcomeMessage.textContent =
            "Gracias por visitar mi portafolio.";
    }


    // ==========================================
    // FUNCIÓN 3: CARGAR BORRADOR
    // ==========================================

    function cargarBorrador() {

        nombreInput.value =
            localStorage.getItem("borradorNombre") || "";

        correoInput.value =
            localStorage.getItem("borradorCorreo") || "";

        mensajeInput.value =
            localStorage.getItem("borradorMensaje") || "";
    }


    // ==========================================
    // FUNCIÓN 4: GUARDAR BORRADOR
    // ==========================================

    function guardarBorrador() {

        localStorage.setItem(
            "borradorNombre",
            nombreInput.value
        );

        localStorage.setItem(
            "borradorCorreo",
            correoInput.value
        );

        localStorage.setItem(
            "borradorMensaje",
            mensajeInput.value
        );
    }


    // ==========================================
    // EVENTO 1: CLICK
    // ==========================================

    themeToggle.addEventListener("click", function () {

        const activarModoOscuro =
            !document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "modoOscuro",
            activarModoOscuro
        );

        actualizarTema();
    });


    // ==========================================
    // EVENTOS 2 Y 3: MOUSEOVER / MOUSEOUT
    // ==========================================

    skillCards.forEach(function (card) {

        card.addEventListener("mouseover", function () {

            card.classList.add("skill-highlight");

        });


        card.addEventListener("mouseout", function () {

            card.classList.remove("skill-highlight");

        });

    });


    // ==========================================
    // EVENTO 4: INPUT
    // ==========================================

    contactForm.addEventListener(
        "input",
        guardarBorrador
    );


    // ==========================================
    // EVENTO 5: SUBMIT
    // ==========================================

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const nombre =
                nombreInput.value.trim();

            const correo =
                correoInput.value.trim();

            const mensaje =
                mensajeInput.value.trim();


            // Validación del correo
            const correoValido =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);


            // ==========================================
            // CONDICIONAL 1
            // ==========================================

            if (
                nombre === "" ||
                correo === "" ||
                mensaje === ""
            ) {

                formStatus.textContent =
                    "Por favor, completa nombre, correo y mensaje.";

                formStatus.className =
                    "form-status error";

                return;
            }


            // ==========================================
            // CONDICIONAL 2
            // ==========================================

            if (!correoValido) {

                formStatus.textContent =
                    "Ingresa un correo electrónico válido.";

                formStatus.className =
                    "form-status error";

                return;
            }


            // ==========================================
            // MENSAJE DE CONFIRMACIÓN
            // =============================A=============

            formStatus.textContent =
                `Gracias, ${nombre}. Tu mensaje fue validado correctamente.`;

            formStatus.className =
                "form-status success";


            // Limpiar borrador
            localStorage.removeItem("borradorNombre");
            localStorage.removeItem("borradorCorreo");
            localStorage.removeItem("borradorMensaje");


            // Limpiar formulario
            contactForm.reset();

        }
    );


    // ==========================================
    // INICIALIZAR FUNCIONES
    // ==========================================

    actualizarTema();
    registrarVisita();
    cargarBorrador();

});