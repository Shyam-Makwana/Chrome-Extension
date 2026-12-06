# Chrome Extensions

Two small Chrome extensions I made while learning how extensions work. Both use Manifest V3, so they load in current versions of Chrome.

## Meaning Finder

Select any word on a web page, click the extension icon, and it shows the definition of that word. The definition comes from the free [Dictionary API](https://dictionaryapi.dev/).

It works on every site, so there is nothing to set up after installing. If a word has no definition, or the dictionary cannot be reached, the popup tells you so. The popup follows your system light or dark theme.

How it works: a content script picks up the word you select, a background service worker keeps it, and the popup looks up the meaning and shows it.

<p>
  <img src="screenshots/meaning-finder-light.png" alt="Meaning Finder popup in light mode" width="300">
  <img src="screenshots/meaning-finder-dark.png" alt="Meaning Finder popup in dark mode" width="300">
</p>

Note: pages that were already open before you installed the extension need a refresh before it can pick up your selection.

## Browser Popup

Clicking the extension icon opens a popup with a two player Tic Tac Toe game, drawn with p5.js. Players take turns clicking a square, and after a win or a tie you click anywhere to start a new game. You can swap the sketch in `popup.js` for any other p5.js sketch or content.

<p>
  <img src="screenshots/tic-tac-toe-midgame.png" alt="Tic Tac Toe game in progress" width="300">
  <img src="screenshots/tic-tac-toe-win.png" alt="Tic Tac Toe winner screen" width="300">
</p>

## How to install

1. Clone this repo.
2. Open `chrome://extensions` in a new tab.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the `Meaning_Finder` or `Browser_Popup` folder.

That is all. Pin the extension from the puzzle icon in the toolbar so its icon is easy to click.

## Tech used

JavaScript, HTML, CSS, Chrome Extensions API (Manifest V3), p5.js, Dictionary API
