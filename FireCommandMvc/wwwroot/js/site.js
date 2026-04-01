document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.sidebar-dark .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(nav => nav.classList.remove('active-orange'));
            this.classList.add('active-orange');
        });
    });

    const btnAlert = document.getElementById('btnAlertMode');

    if (localStorage.getItem('fireCommandAlertMode') === 'active') {
        document.body.classList.add('alert-mode-active');
    }

    if (btnAlert) {
        btnAlert.addEventListener('click', function () {
            document.body.classList.toggle('alert-mode-active');

            const estaActivada = document.body.classList.contains('alert-mode-active');

            if (estaActivada) {
                localStorage.setItem('fireCommandAlertMode', 'active');
            } else {
                localStorage.removeItem('fireCommandAlertMode');
            }

            const formData = new FormData();
            formData.append('activar', estaActivada);

            fetch('/TelegramBot/EnviarAlertaMovil', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        console.log("🚀 ¡Alerta de Telegram enviada! Estado: " + (estaActivada ? "ACTIVADA" : "DESACTIVADA"));
                    } else {
                        console.error("❌ Falló el envío de la alerta de Telegram.");
                    }
                })
                .catch(error => console.error("Error de red al llamar al controlador:", error));
        });
    }
});