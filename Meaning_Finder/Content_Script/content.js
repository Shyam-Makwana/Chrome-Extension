function wordSelected() {
  const selectedWord = window.getSelection().toString().trim();
  if (selectedWord.length > 0) {
    chrome.runtime.sendMessage({ text: selectedWord });
  }
}

window.addEventListener('mouseup', wordSelected);
window.addEventListener('keyup', wordSelected);
