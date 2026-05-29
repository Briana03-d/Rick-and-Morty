import { loadHTML } from '../utils/helpers.js';
import { getEpisodes } from '../services/api.js';
import { episodesData } from '../services/episodesmock.js';

export async function renderEpisodes() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML ('./assets/js/view/episodes.html');

    const container = document.getElementById('episodes-container');
    const episodes = await getEpisodes();

    container.innerHTML = episodes.map(ep => `
    <article class="card">
        <div class="card-body">
            <h3>${ep.name}</h3>
            <p><strong>Emision:</strong> ${ep.air_date}</p>
            <p><strong>Personajes:</strong> ${ep.character.length}</p>
        </div>
    </article>
`).join('');
}

