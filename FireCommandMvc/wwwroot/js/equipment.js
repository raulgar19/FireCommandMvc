document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const searchInput = document.getElementById('searchInput');
    const typeSelect = document.getElementById('typeSelect');
    const equipmentCards = document.querySelectorAll('.equipment-card');
    const noResultsMessage = document.getElementById('noResultsMessage');

    const modalEditarEl = document.getElementById('modalEditarEquipamiento');
    const editModal = modalEditarEl ? new bootstrap.Modal(modalEditarEl) : null;

    let currentFilters = {
        status: 'all',
        type: 'all',
        search: ''
    };

    updateCounters();

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentFilters.status = this.getAttribute('data-status');
            applyFilters();
        });
    });

    searchInput.addEventListener('input', function (e) {
        currentFilters.search = e.target.value.toLowerCase().trim();
        applyFilters();
    });

    typeSelect.addEventListener('change', function (e) {
        currentFilters.type = e.target.value;
        applyFilters();
    });

    window.abrirModalEditar = function (data) {
        if (!modalEditarEl) return;

        document.getElementById('edit_Id').value = data.id;
        document.getElementById('edit_Name').value = data.name;
        document.getElementById('edit_TypeId').value = data.typeId;
        document.getElementById('edit_SerialNumber').value = data.serial;
        document.getElementById('edit_StationId').value = data.stationId || "";
        document.getElementById('edit_StatusId').value = data.statusId;
        document.getElementById('edit_ConditionId').value = data.conditionId;
        document.getElementById('edit_LastMaintenance').value = data.lastM;
        document.getElementById('edit_NextMaintenance').value = data.nextM;
        document.getElementById('edit_Notes').value = data.notes;

        editModal.show();
    };

    window.confirmarEliminar = function () {
        const nombre = document.getElementById('edit_Name').value;

        if (confirm(`¿Estás seguro de que deseas eliminar el equipo "${nombre}"?`)) {
            const form = document.getElementById('formEditarEquipamiento');
            form.action = '/Equipment/DeleteEquipment';
            form.submit();
        }
    };

    function applyFilters() {
        let visibleCount = 0;

        equipmentCards.forEach(card => {
            const cardName = card.getAttribute('data-name');
            const cardSerial = card.getAttribute('data-serial');
            const cardStatus = card.getAttribute('data-status');
            const cardType = card.getAttribute('data-type');

            const matchesSearch = currentFilters.search === '' ||
                cardName.includes(currentFilters.search) ||
                cardSerial.includes(currentFilters.search);

            const matchesStatus = currentFilters.status === 'all' ||
                cardStatus === currentFilters.status;

            const matchesType = currentFilters.type === 'all' ||
                cardType === currentFilters.type;

            if (matchesSearch && matchesStatus && matchesType) {
                card.classList.remove('d-none');
                card.classList.add('d-block');
                card.style.animation = 'fadeIn 0.3s ease';
                visibleCount++;
            } else {
                card.classList.remove('d-block');
                card.classList.add('d-none');
            }
        });

        if (visibleCount === 0 && equipmentCards.length > 0) {
            noResultsMessage.classList.remove('d-none');
            noResultsMessage.classList.add('d-flex');
        } else {
            noResultsMessage.classList.add('d-none');
            noResultsMessage.classList.remove('d-flex');
        }
    }

    function updateCounters() {
        let counts = { 'all': 0, '1': 0, '2': 0, '3': 0, '4': 0 };

        equipmentCards.forEach(card => {
            counts['all']++;
            const status = card.getAttribute('data-status');
            if (counts[status] !== undefined) {
                counts[status]++;
            }
        });

        filterButtons.forEach(btn => {
            const status = btn.getAttribute('data-status');
            const badge = btn.querySelector('.badge');
            if (badge && counts[status] !== undefined) {
                badge.innerText = counts[status];
            }
        });
    }
});

const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);