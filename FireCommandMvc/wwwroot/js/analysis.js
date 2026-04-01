document.addEventListener('DOMContentLoaded', function () {

    Chart.defaults.color = '#64748b';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.05)';
    Chart.defaults.font.family = 'system-ui, -apple-system, sans-serif';

    const rawData = typeof chartData !== 'undefined' ? chartData : { incidents: [], types: [] };
    const incidents = rawData.incidents || [];
    const types = rawData.types || [];

    const typeCounter = {};
    const typeNamesMap = {};

    types.forEach(t => {
        typeCounter[t.id] = 0;
        typeNamesMap[t.id] = t.name;
    });

    const pCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    const dCounts = [0, 0, 0, 0, 0, 0, 0];

    const monthLabels = [];
    const trendData = [0, 0, 0, 0, 0, 0];
    const today = new Date();

    for (let i = 5; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        let monthName = d.toLocaleString('es-ES', { month: 'short' });
        monthLabels.push(monthName.charAt(0).toUpperCase() + monthName.slice(1));
    }

    incidents.forEach(inc => {
        if (pCounts[inc.priorityId] !== undefined) pCounts[inc.priorityId]++;

        if (typeCounter[inc.typeId] !== undefined) {
            typeCounter[inc.typeId]++;
        }

        const dateStr = inc.registerDate || inc.RegisterDate || inc.reportedTime || inc.date;
        const date = new Date(dateStr || new Date());

        dCounts[date.getDay()]++;

        const monthDiff = (today.getMonth() - date.getMonth()) +
            (12 * (today.getFullYear() - date.getFullYear()));

        if (monthDiff >= 0 && monthDiff < 6) {
            trendData[5 - monthDiff]++;
        }
    });

    const typeLabels = types.map(t => t.name);
    const typeValues = types.map(t => typeCounter[t.id]);

    const typeColors = [
        '#ff7f50',
        '#ffc107',
        '#a55eea',
        '#2ed573',
        '#3dd5f3',
        '#95a5a6'
    ];

    const ctx1 = document.getElementById('chartTendencia').getContext('2d');
    const gradientTrend = ctx1.createLinearGradient(0, 0, 0, 300);
    gradientTrend.addColorStop(0, 'rgba(255, 127, 80, 0.5)');
    gradientTrend.addColorStop(1, 'rgba(255, 127, 80, 0.0)');

    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: monthLabels,
            datasets: [{
                label: 'Incidentes',
                data: trendData,
                borderColor: '#ff7f50',
                backgroundColor: gradientTrend,
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { display: false }, tooltip: { enabled: true, mode: 'index', intersect: false } },
            scales: {
                y: { beginAtZero: true, border: { display: false }, grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });

    const ctx2 = document.getElementById('chartTipo').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: typeLabels,
            datasets: [{
                data: typeValues,
                backgroundColor: typeColors,
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 10, padding: 20, usePointStyle: true, color: '#64748b' }
                }
            }
        }
    });

    const ctx3 = document.getElementById('chartPrioridad').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['Crítico', 'Alto', 'Medio', 'Bajo'],
            datasets: [{
                label: 'Incidentes',
                data: [pCounts[1], pCounts[2], pCounts[3], pCounts[4]],
                backgroundColor: ['#ff4757', '#ff7f50', '#ffc107', '#2ed573'],
                borderRadius: 4,
                barThickness: 25
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
                x: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false } },
                y: { grid: { display: false }, border: { display: false } }
            }
        }
    });

    const ctx4 = document.getElementById('chartDia').getContext('2d');
    new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
            datasets: [{
                label: 'Incidentes',
                data: dCounts,
                backgroundColor: '#00d2ff',
                borderRadius: 4,
                barThickness: 20
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false } },
                x: { grid: { display: false }, border: { display: false } }
            }
        }
    });
});