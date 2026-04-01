window.abrirModalEdicion = function (elemento) {
    const data = elemento.dataset;

    document.getElementById('editId').value = data.id;
    document.getElementById('editTitle').value = data.title;
    document.getElementById('editTypeId').value = data.typeId;
    document.getElementById('editPriorityId').value = data.priorityId;
    document.getElementById('editStatusId').value = data.statusId;
    document.getElementById('editLocation').value = data.location;
    document.getElementById('editDescription').value = data.description;
    document.getElementById('editReportedBy').value = data.reportedBy;
    document.getElementById('editContactPhone').value = data.phone;
    document.getElementById('editRegisterDate').value = data.registerDate;

    var myModal = new bootstrap.Modal(document.getElementById('modalEditarIncidente'));
    myModal.show();
}

window.confirmarEliminar = function () {
    const titulo = document.getElementById('editTitle').value;

    if (confirm(`¿Estás seguro de que deseas eliminar el incidente: "${titulo}"?`)) {
        const form = document.getElementById('formEditarIncidente');
        form.action = '/Incident/DeleteIncident';
        form.submit();
    }
};

document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const typeSelect = document.querySelector('.filter-select');
    const searchInput = document.querySelector('.search-input');
    const incidentCards = document.querySelectorAll('.incident-card');

    let currentStatusFilter = 'all';
    let currentTypeFilter = 'all';
    let currentSearchTerm = '';

    function applyFilters() {
        incidentCards.forEach(card => {
            const cardStatus = card.getAttribute('data-status');
            const cardType = card.getAttribute('data-type');
            const cardSearchData = card.getAttribute('data-search').toLowerCase();

            const statusMatch = (currentStatusFilter === 'all' || currentStatusFilter === cardStatus);
            const typeMatch = (currentTypeFilter === 'all' || currentTypeFilter === cardType);
            const searchMatch = cardSearchData.includes(currentSearchTerm);

            if (statusMatch && typeMatch && searchMatch) {
                card.classList.remove('d-none');
            } else {
                card.classList.add('d-none');
            }
        });

        checkEmptyState();
    }

    function checkEmptyState() {
        const visibleCards = document.querySelectorAll('.incident-card:not(.d-none)').length;
        const emptyState = document.querySelector('.empty-state-container');

        if (emptyState) {
            if (visibleCards === 0) {
                emptyState.classList.remove('d-none');
            } else {
                emptyState.classList.add('d-none');
            }
        }
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentStatusFilter = this.getAttribute('data-filter');
            applyFilters();
        });
    });

    if (typeSelect) {
        typeSelect.addEventListener('change', function () {
            currentTypeFilter = this.value;
            applyFilters();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            currentSearchTerm = this.value.toLowerCase().trim();
            applyFilters();
        });
    }
});

const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.incident-card:not(.d-none) {
    animation: fadeIn 0.3s ease forwards;
}
`;
document.head.appendChild(style);