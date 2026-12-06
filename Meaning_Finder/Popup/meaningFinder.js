const API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

function show(id, text) {
    document.getElementById(id).textContent = text;
}

async function getMeaning(word) {
    let response;
    try {
        response = await fetch(API + encodeURIComponent(word));
    } catch (err) {
        show('notfound', 'Could not reach the dictionary. Check your connection and try again.');
        return;
    }
    if (response.status === 404) {
        show('notfound', `No definition found for "${word}".`);
        return;
    }
    if (!response.ok) {
        show('notfound', 'The dictionary is not responding right now. Please try again later.');
        return;
    }
    const data = await response.json().catch(() => null);
    const definition = Array.isArray(data) && data[0]?.meanings?.[0]?.definitions?.[0]?.definition;
    if (!definition) {
        show('notfound', `No definition found for "${word}".`);
        return;
    }
    show('word', `Definition of ${word}`);
    show('meaning', definition);
}

chrome.storage.session.get('word').then(({ word }) => {
    if (!word) {
        show('notfound', 'Select a word on any page, then click this icon again.');
        return;
    }
    getMeaning(word);
});
