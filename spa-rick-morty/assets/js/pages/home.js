import { loadHTML } from '../utils/helpers.js';
import { getCharacters } from '../services/api.js';
import { characterCard } from '../components/characterCard.js';
import { characterStore } from '../services/characterStore.js';

/**
 * Renderiza Home
 */
export async function renderHome() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML(
        './assets/js/views/home.html');

        await displayCharacters();
        initHomeEvents();
}
async function displayCharacters() {
    const container = document.getElementById(
        'characters-container'
    );

    let apiCharacters = await getCharacters();

    const deletedId = characterStore.getDeleted();
    const createdChars = characterStore.getCreated();
    const editatedChars = characterStore.getEdited();

    apiCharacters = apiCharacters.filter(c => !deletedId.includes(String(c.id)));

    apiCharacters = apiCharacters.map(c => {
        const edited = editatedChars.find(ec => ec.id == c.id);
        return edited ? edited : c;
    });

    const finalCharacters = [...createdChars, ...apiCharacters];

    if(finalCharacters.length === 0) {
        container.innerHTML = '<h3>No hay personajes disponibles.</h3>';
        return;
    }

    container.innerHTML = finalCharacters.map(c => characterCard(c)).join('');
}

async function initHomeEvents(){

    const form = document.getElementById('create-character-form');
    form.addEventListener('submit', (e) => {
        e. preventDefault();

        const newChar = {
            id: 'local-' + Date.now(),
            name: document.getElementById('form-name').value,
            species: document.getElementById('form-species').value,
            gender: document.getElementById('form-gender').value,
            status: document.getElementById('form-status').value,
            Image: document.getElementById('form-image').value,
        };

        characterStore.saveCreated(newChar);
        alert('¡personaje creado con exito!');
        displayCharacters();
        form.reset();
    });

    const container = document.getElementById('characters-container');
    container.addEventListener('click', (e) => {
        const target = e.target;
        const id = target.getAtribute('data-id');

        if (!id) return;

        if (target.classList.contains('btn-delete')) {
            const confimeDelete = confirm('¿Estas seguro de que deseas eliminar este personaje?');
            if (confimeDelete) {
                characterStore.saveDeleted(id);

                alert('Personaje eliminado correctamente.');
                displayCharacters();
            }
        }

        if (target.classList.contains('btn-edit')) {
            const newName = prompt('Nuevo Nombre: ');
            const newSpecies = prompt('Nueva Especie: ');
            const newStatus = prompt('Nuevo Estado (Alive, Dead; unknown):');

            if (newName && newSpecies && newStatus) {
                const updateChar = {
                    id: id,
                    name: newName,
                    species: newSpecies,
                    status: newStatus,

                    Image: document.querySelector(`#char-${id} img`).src
                };

                characterStore.saveEdited(updateChar);
                alert('Personaje editado con exito. ');
                displayCharacters();
            } else {
                alert('formulario de edicion incompleto, no se guardaron cambios. ');
            }
        }
    })

    const characters = await getCharacters();
    container.innerHTML = characters
        .map(character => characterCard(character))
        .join('');

}
