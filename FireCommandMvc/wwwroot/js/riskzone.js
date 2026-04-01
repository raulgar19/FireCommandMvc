document.addEventListener('DOMContentLoaded', function () {
    const API_KEY = window.openWeatherApiKey || '';

    const themeColors = {
        'all': { color: '#ff7f50', shadow: 'rgba(255, 127, 80, 0.4)' },
        'critical': { color: '#ff4757', shadow: 'rgba(255, 71, 87, 0.4)' },
        'high': { color: '#ffa502', shadow: 'rgba(255, 165, 2, 0.4)' },
        'medium': { color: '#2ed573', shadow: 'rgba(46, 213, 115, 0.4)' },
        'low': { color: '#1e90ff', shadow: 'rgba(30, 144, 255, 0.4)' }
    };

    function getRiskProperties(riskLevelId) {
        switch (riskLevelId) {
            case 1: return { color: "#ff4757", filterKey: 'critical' };
            case 2: return { color: "#ffa502", filterKey: 'high' };
            case 3: return { color: "#2ed573", filterKey: 'medium' };
            case 4: return { color: "#1e90ff", filterKey: 'low' };
            default: return { color: "#bdc3c7", filterKey: 'all' };
        }
    }

    async function fetchWeather(lat, lng, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (!API_KEY) {
            container.innerHTML = '<small class="text-warning">Falta API Key</small>';
            return;
        }

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric&lang=es`);
            if (!response.ok) throw new Error(`Error API: ${response.status}`);
            const data = await response.json();

            const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
            const temp = Math.round(data.main.temp);
            const windSpeed = Math.round(data.wind.speed * 3.6);
            const windDeg = data.wind.deg;

            container.innerHTML = `
                <div class="d-flex align-items-center justify-content-between mt-2 p-2 rounded" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.1);">
                    <div class="d-flex align-items-center">
                        <img src="${iconUrl}" width="40" height="40" alt="Clima">
                        <div class="ms-1 text-start">
                            <div class="fw-bold text-white" style="font-size: 1.2rem;">${temp}°C</div>
                            <div class="small text-muted" style="line-height: 1; text-transform: capitalize;">${data.weather[0].description}</div>
                        </div>
                    </div>
                    <div class="text-end ms-3">
                        <div class="text-white small mb-1"><i class="bi bi-droplet me-1 text-info"></i>${data.main.humidity}%</div>
                        <div class="text-white small">
                            <i class="bi bi-arrow-up text-theme" style="display:inline-block; transform: rotate(${windDeg}deg);"></i>
                            ${windSpeed} km/h
                        </div>
                    </div>
                </div>
            `;
        } catch (error) {
            container.innerHTML = '<small class="text-danger">Clima no disponible</small>';
            console.error("Weather Error:", error);
        }
    }

    var mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    var map = L.map('map', {
        zoomControl: false,
        attributionControl: false,
        center: [39.9, -4.0],
        zoom: 6
    });

    const baseLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
    });
    baseLayer.addTo(map);

    const layerControl = L.control.layers({
        "Mapa Base": baseLayer
    }, {}, { position: 'topright' });

    layerControl.addTo(map);

    const zoneLayers = [];

    if (typeof riskZonesData !== 'undefined' && riskZonesData.length > 0) {
        riskZonesData.forEach(zone => {
            const props = getRiskProperties(zone.RiskLevelId);
            const weatherContainerId = `weather-box-${zone.Id}`;

            const popupContent = `
                <div style="min-width: 220px;">
                    <h6 class="fw-bold mb-1" style="color: ${props.color}">${zone.Name}</h6>
                    <p class="mb-2 text-muted small border-bottom border-secondary pb-2">${zone.Description || 'Sin descripción'}</p>
                    <div id="${weatherContainerId}" class="mt-2 text-center">
                        <div class="spinner-border spinner-border-sm text-secondary" role="status"></div>
                        <small class="text-muted ms-2">Cargando...</small>
                    </div>
                </div>
            `;

            const circle = L.circle([zone.Latitude, zone.Longitude], {
                color: props.color,
                fillColor: props.color,
                fillOpacity: 0.3,
                radius: zone.Radius || 500
            }).bindPopup(popupContent);

            circle.on('popupopen', () => fetchWeather(zone.Latitude, zone.Longitude, weatherContainerId));

            circle.addTo(map);
            zoneLayers.push({ circle: circle, filterKey: props.filterKey });
        });
    }

    if (typeof stationsData !== 'undefined' && stationsData.length > 0) {
        const stationIcon = L.divIcon({
            className: 'custom-station-icon',
            html: `<div style="background-color: #e67e22; color: white; border-radius: 50%; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border: 2px solid #2c3e50; box-shadow: 0 0 12px rgba(230, 126, 34, 0.9);">
                       <i class="bi bi-building fs-6"></i>
                   </div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17],
            popupAnchor: [0, -17]
        });

        const stationsLayerGroup = L.layerGroup().addTo(map);

        stationsData.forEach(station => {
            if (station.Latitude && station.Longitude && station.Latitude !== 0) {
                const popupContent = `
                    <div style="min-width: 220px; background-color: transparent;">
                        <div class="d-flex align-items-center mb-2">
                            <div class="rounded px-2 py-1 me-2" style="background-color: rgba(230, 126, 34, 0.2);">
                                <i class="bi bi-truck-front-fill" style="color: #e67e22;"></i>
                            </div>
                            <h6 class="fw-bold mb-0" style="color: #e67e22 !important;">${station.Name}</h6>
                        </div>
                        <p class="mb-1 text-muted small border-bottom border-secondary pb-2">
                            <i class="bi bi-geo-alt me-1"></i>${station.Address || 'Dirección no registrada'}
                        </p>
                        <div class="mt-2 text-center">
                            <span class="badge" style="background-color: #1c212c; border: 1px solid #e67e22; color: #e67e22;">
                                Base Operativa
                            </span>
                        </div>
                    </div>
                `;

                L.marker([station.Latitude, station.Longitude], { icon: stationIcon })
                    .bindPopup(popupContent)
                    .addTo(stationsLayerGroup);
            }
        });

        layerControl.addOverlay(stationsLayerGroup, "🚒 Parques de Bomberos");
    }

    const windDataUrl = 'https://onaci.github.io/leaflet-velocity/wind-global.json';

    fetch(windDataUrl)
        .then(response => {
            if (!response.ok) throw new Error("Error descargando wind-global.json");
            return response.json();
        })
        .then(data => {
            if (!L.velocityLayer) {
                console.error("Leaflet Velocity no cargado.");
                return;
            }

            const velocityLayer = L.velocityLayer({
                displayValues: false,
                displayOptions: {
                    velocityType: 'Global Wind',
                    position: 'bottomleft',
                    emptyString: 'No hay datos',
                    angleConvention: 'bearingCW',
                    displayEmptyString: 'No wind data',
                    speedUnit: 'k/h'
                },
                data: data,
                maxVelocity: 15,
                velocityScale: 0.005
            });

            velocityLayer.addTo(map);
            layerControl.addOverlay(velocityLayer, "💨 Corrientes de Aire");
        })
        .catch(err => {
            console.error("Error capa de viento:", err);
        });

    const filterButtons = document.querySelectorAll('.btn-filter');
    const sidebarCards = document.querySelectorAll('.zone-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterType = this.getAttribute('data-filter');
            const theme = themeColors[filterType] || themeColors['all'];

            document.documentElement.style.setProperty('--theme-color', theme.color);
            document.documentElement.style.setProperty('--theme-shadow', theme.shadow);

            zoneLayers.forEach(layer => {
                const show = (filterType === 'all' || layer.filterKey === filterType);
                if (show) {
                    if (!map.hasLayer(layer.circle)) map.addLayer(layer.circle);
                } else {
                    if (map.hasLayer(layer.circle)) map.removeLayer(layer.circle);
                }
            });

            sidebarCards.forEach(card => {
                const cardKey = card.getAttribute('data-filter-key');
                const show = (filterType === 'all' || cardKey === filterType);
                card.classList.toggle('d-block', show);
                card.classList.toggle('d-none', !show);
            });
        });
    });

    sidebarCards.forEach(card => {
        card.addEventListener('click', function (e) {
            if (e.target.closest('button') || e.target.closest('form')) return;

            const lat = parseFloat(this.getAttribute('data-lat').replace(',', '.'));
            const lng = parseFloat(this.getAttribute('data-lng').replace(',', '.'));

            if (!isNaN(lat) && !isNaN(lng)) {
                map.flyTo([lat, lng], 14, { duration: 1.5 });
            }
        });
    });

    document.getElementById('zoom-in')?.addEventListener('click', () => map.zoomIn());
    document.getElementById('zoom-out')?.addEventListener('click', () => map.zoomOut());

    setTimeout(() => map.invalidateSize(), 100);
});