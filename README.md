# Chrome Extensions

Two small Chrome extensions I made while learning how extensions work.

## Meaning Finder

Select any word on a web page, click the extension icon, and it shows the definition of that word. The definition comes from the free [Dictionary API](https://dictionaryapi.dev/).

How it works: a content script picks up the word you select, a background script keeps it, and the popup looks up the meaning and shows it.

## Browser Popup

Clicking the extension icon opens a popup with a two player Tic Tac Toe game, drawn with p5.js. You can swap the sketch in `popup.js` for any other p5.js sketch or content.

## How to install

Both extensions use Manifest V2, which newer versions of Chrome no longer load. To try them, use a browser that still supports Manifest V2, or update `manifest.json` to Manifest V3.

1. Clone this repo.
2. Open `chrome://extensions` in a new tab.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the `Meaning_Finder` or `Browser_Popup` folder.

## Tech used

JavaScript, HTML, Chrome Extensions API, p5.js, Dictionary API
