const CREATED_KEY = 'rm_character_created';
const DELATED_KEY = 'rm_character_deleted';
const EDITED_KEY = 'rm_character_edited';

export const characterStore = {
    getCreated() {
        return JSON.parse(localStorage.getItem(CREATED_KEY)) || [];
    },
    saveCreated(characters) {
        const current = this.getCreated();
        current.push(character);
        localStorage.setItem(CREATED_KEY, JSON.stringify(current));
    },
    getDeleted() {
        return JSON.parse(localStorage.getItem(DELATED_KEY)) || [];
    },
    saveDeleted(id) {
        const current = this.getDeleted();
        if (!current.includes(id)) current.push(id);
        localStorage.setItem(DELATED_KEY, JSON.stringify(current));
    },
    getEdited() {
        return JSON.parse(localStorage.getItem(EDITED_KEY)) || [];
    },
    saveEdited(updatedchar) {
        const current = this.getEdited();
        const index = current.findIndex(c => c.id == updatedchar.id);
        if (index !== -1) current[index] = updatedchar;
        else current.push(updatedchar);
        localStorage.setItem(EDITED_KEY, JSON.stringify(current));
    }
};