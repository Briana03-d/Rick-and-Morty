import { loadHTML } from '../utils/helpers.js';
import { getEpisodes, getLocations } from '../services/api.js';

export async function renderLocations() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML ('./assets/js/view/locations.html');

    const container = document.getElementById('locations-container');
    const episodes = await getLocations();

    container.innerHTML = locations.map(loc => `
    <article class="card">
        <div class="card-body">
            <h3>${loc.name}</h3>
            <p><strong>Tipo:</strong> ${loc.type}</p>
            <p><strong>Dimencion:</strong> ${loc,dimension}</p>
            <p><strong>Residents:</strong>${loc.residents.length}</p>
        </div>
    </article>
`).join('');
}