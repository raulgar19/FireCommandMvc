document.addEventListener('DOMContentLoaded', function () {

    const chatForm = document.getElementById('chatForm');
    const inputContent = document.getElementById('messageInput');
    const inputChannelId = document.getElementById('inputChannelId');
    const chatBody = document.getElementById('chatMessages');
    const headerTitle = document.getElementById('headerTitle');
    const headerIcon = document.getElementById('headerIcon');
    const channels = document.querySelectorAll('.channel-item');

    function renderMessages(channelId) {
        chatBody.innerHTML = '';

        const filteredMessages = serverMessages.filter(m => (m.ChannelId || m.channelId) == channelId);

        if (filteredMessages.length === 0) {
            chatBody.className = "chat-body flex-grow-1 d-flex flex-column align-items-center justify-content-center text-light opacity-50";
            chatBody.innerHTML = `<i class="bi bi-chat-square-quote fs-1 mb-3"></i><p>No hay mensajes en este canal</p>`;
        } else {
            chatBody.className = "chat-body flex-grow-1 p-3 overflow-auto";

            filteredMessages.forEach(msg => {
                appendMessageToUI(msg, false);
            });

            chatBody.scrollTop = chatBody.scrollHeight;
        }
    }

    function appendMessageToUI(msg, isMine) {
        const msgDiv = document.createElement('div');
        msgDiv.className = isMine ? "d-flex justify-content-end mb-3" : "d-flex justify-content-start mb-3";

        const bubbleClass = isMine ? "msg-sent" : "msg-received";

        let timeString = "00:00";
        const dateVal = msg.SentAt || msg.sentAt || msg.Timestamp || msg.timestamp;
        if (dateVal) {
            timeString = new Date(dateVal).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        const content = msg.Content || msg.content || "";

        msgDiv.innerHTML = `
            <div class="msg-bubble ${bubbleClass}">
                <span>${content}</span>
                <span class="msg-time">${timeString}</span>
            </div>
        `;

        chatBody.appendChild(msgDiv);
    }

    channels.forEach(channel => {
        channel.addEventListener('click', function (e) {
            e.preventDefault();
            channels.forEach(c => c.classList.remove('active'));
            this.classList.add('active');

            const channelId = this.getAttribute('data-id');
            const channelName = this.getAttribute('data-name');
            const iconClass = this.getAttribute('data-icon');

            inputChannelId.value = channelId;
            headerTitle.textContent = channelName;
            headerIcon.className = `bi ${iconClass} text-light`;

            renderMessages(channelId);
        });
    });

    if (chatForm) {
        chatForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const val = inputContent.value.trim();
            const cId = inputChannelId.value;

            if (!val) return;
            if (!cId) {
                alert("Selecciona un canal primero");
                return;
            }

            const formData = new FormData(chatForm);

            try {
                const response = await fetch('/Communication/SendMessage', {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) throw new Error("Error en el servidor");

                const result = await response.json();

                if (result.success) {
                    const newMsg = result.message;

                    if (chatBody.querySelector('.bi-chat-square-quote')) {
                        chatBody.className = "chat-body flex-grow-1 p-3 overflow-auto";
                        chatBody.innerHTML = '';
                    }

                    appendMessageToUI(newMsg, true);
                    chatBody.scrollTop = chatBody.scrollHeight;

                    serverMessages.push({
                        ChannelId: newMsg.channelId,
                        Content: newMsg.content,
                        SentAt: newMsg.sentAt
                    });

                    inputContent.value = '';
                }

            } catch (error) {
                console.error(error);
                alert("Error al enviar mensaje");
            }
        });
    }

    if (channels.length > 0) {
        channels[0].click();
    }

    const signalStrengthEl = document.getElementById('signalStrength');

    if (signalStrengthEl) {
        setInterval(() => {
            const randomSignal = Math.floor(Math.random() * (100 - 70 + 1)) + 70;

            signalStrengthEl.textContent = randomSignal + '%';

            if (randomSignal >= 90) {
                signalStrengthEl.className = "fw-bold text-success";
            } else if (randomSignal >= 80) {
                signalStrengthEl.className = "fw-bold text-warning";
            } else {
                signalStrengthEl.className = "fw-bold text-danger";
            }
        }, 3000);
    }
});