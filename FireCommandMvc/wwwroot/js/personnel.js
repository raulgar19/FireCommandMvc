document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const searchInput = document.getElementById('searchInput');
    const rankSelect = document.getElementById('rankSelect');
    const personnelCards = document.querySelectorAll('.personnel-card');
    const noResultsMessage = document.getElementById('noResultsMessage');

    const modalEditarEl = document.getElementById('modalEditarPersonal');
    const editModal = modalEditarEl ? new bootstrap.Modal(modalEditarEl) : null;

    let currentFilters = { status: 'all', rank: 'all', search: '' };

    function applyFilters() {
        let visibleCount = 0;
        personnelCards.forEach(card => {
            const matchesSearch = currentFilters.search === '' ||
                card.getAttribute('data-name').includes(currentFilters.search) ||
                card.getAttribute('data-badge').includes(currentFilters.search);
            const matchesStatus = currentFilters.status === 'all' || card.getAttribute('data-status') === currentFilters.status;
            const matchesRank = currentFilters.rank === 'all' || card.getAttribute('data-rank') === currentFilters.rank;

            if (matchesSearch && matchesStatus && matchesRank) {
                card.classList.remove('d-none');
                visibleCount++;
            } else {
                card.classList.add('d-none');
            }
        });
        noResultsMessage.classList.toggle('d-none', visibleCount > 0);
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilters.status = this.getAttribute('data-status');
            applyFilters();
        });
    });

    searchInput.addEventListener('input', e => { currentFilters.search = e.target.value.toLowerCase().trim(); applyFilters(); });
    rankSelect.addEventListener('change', e => { currentFilters.rank = e.target.value; applyFilters(); });

    window.abrirModalEditar = function (data) {
        document.getElementById('edit_Id').value = data.id;
        document.getElementById('edit_FullName').value = data.fullName;
        document.getElementById('edit_BadgeNumber').value = data.badge;
        document.getElementById('edit_RankId').value = data.rankId;
        document.getElementById('edit_SpecId').value = data.specId;
        document.getElementById('edit_StationId').value = data.stationId || "";
        document.getElementById('edit_StatusId').value = data.statusId;
        document.getElementById('edit_Phone').value = data.phone;
        document.getElementById('edit_Email').value = data.email;
        document.getElementById('edit_JoinDate').value = data.joinDate;
        editModal.show();
    };

    window.confirmarEliminar = function () {
        const nombre = document.getElementById('edit_FullName').value;
        if (confirm(`¿Eliminar a ${nombre} del sistema?`)) {
            const form = document.getElementById('formEditarPersonal');
            form.action = '/Personnel/DeletePersonnel';
            form.submit();
        }
    };
});