# YouTube Compact Grid

A userscript that shrinks YouTube thumbnails so more videos fit per row on the homepage.

## Features

- Sets a fixed number of columns on the YouTube homepage grid
- Scales down channel avatars, title text, and metadata to match
- Locks the column count against YouTube's own JS overrides on load and navigation

## Installation

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)
2. Click **Raw** on the script file in this repo to trigger the install prompt, or create a new script and paste the contents in manually

## Configuration

Open the script and change the `COLUMNS` constant near the top to your preferred number of columns (e.g. 5, 6, 7, or 8):

```js
const COLUMNS = 4;
```

The thumbnail and text sizes will adjust automatically based on this value.

## Compatibility

Tested on YouTube's current SPA layout. The script re-applies the column lock on soft navigations, so it should persist as you browse between pages without a full reload.

## License
Zero License; do fuckall with it IDC.
