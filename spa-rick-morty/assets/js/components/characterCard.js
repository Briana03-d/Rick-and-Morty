/**
 * Character Card Component
 */

export function characterCard(character) {

    const imageSrc = character.image || 'https://rickandmortyapi.com/api/character/avatar/19.jpeg';

    return `
        <article class="card" id="char-${character.id}">
            <img
                src="${imageSrc}"
                alt="${character.name}"
                onerror="this.srce='https://rickandmortyapi.com/api/character/avatar/19.jpeg'">

            <div class="card-body">
                <h3>${character.name}</h3>
                <p>
                    <strong>Status:</strong>
                    ${character.status}
                </p>
                <p>
                    <strong>Species:</strong>
                    ${character.species}
                </p>
                <p>
                    <strong>Gender:</strong>
                    ${character.gender || 'unknown'}
                </p>
                <div style="display:flex; gap:0.5rem;">
                    <button class="btn-edit" 
                    data-id="${character.id}" 
                    style="background: #ffc107; 
                    border:none; pading:0.5rem; 
                    cursor:pointer;">Editar
                    </button>
                    <button class="btn-delete" 
                    data-id="${character.id}"
                    style="background: #dc3545;
                    color= white; border: none; padding:0.5rem;
                    cursor: pointer;">Eliminar</button>
                </div>
            </div>
        </article>
    `;
}
