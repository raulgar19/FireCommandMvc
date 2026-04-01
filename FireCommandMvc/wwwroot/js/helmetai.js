document.addEventListener('DOMContentLoaded', function () {
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const clockElement = document.getElementById('liveClock');
        if (clockElement) {
            clockElement.innerText = timeString;
        }
    }

    setInterval(updateClock, 1000);
    updateClock();

    const videoElem = document.getElementById('helmetVideo');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const badge = document.getElementById('connectionBadge');

    const peer = new Peer('centro-mando');

    peer.on('open', (id) => {
        console.log('📡 Centro de Mando listo. ID de recepción: ' + id);
    });

    peer.on('error', (err) => {
        console.error('Error en PeerJS:', err);
        if (badge) badge.innerHTML = '<i class="bi bi-exclamation-triangle me-2"></i>Error Conexión';
    });

    peer.on('call', (call) => {
        console.log("📲 Recibiendo señal de vídeo del casco...");

        call.answer();

        call.on('stream', (remoteStream) => {
            if (loadingOverlay) loadingOverlay.style.display = 'none';

            if (badge) {
                badge.className = 'status-badge badge-info-neon';
                badge.innerHTML = '<i class="bi bi-wifi me-2"></i>Señal en Vivo';
            }

            if (videoElem) {
                videoElem.srcObject = remoteStream;
            }
        });

        call.on('close', () => {
            console.log("📴 Señal perdida");
            if (loadingOverlay) loadingOverlay.style.display = 'block';

            if (badge) {
                badge.className = 'status-badge badge-danger-neon';
                badge.innerHTML = '<i class="bi bi-wifi-off me-2"></i>Desconectado';
            }

            if (videoElem) videoElem.srcObject = null;
        });
    });
});