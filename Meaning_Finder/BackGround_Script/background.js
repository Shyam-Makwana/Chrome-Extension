// Service workers can stop at any time, so the selected word is kept in session storage.
chrome.runtime.onMessage.addListener((request) => {
  if (request && typeof request.text === 'string') {
    chrome.storage.session.set({ word: request.text });
  }
});
