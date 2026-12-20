# JS Map & Filter Exercise — Student Records

## Project files
- `index.html` — page structure and search field.
- `style.css` — responsive student card layout and styling.
- `script.js` — student array, card rendering, and dynamic name filtering.

## How to run
1. Extract the ZIP file.
2. Open the `components` folder in VS Code.
3. Open `index.html` with Live Server, or double-click it to open in a browser.
4. Type a student's name in the search box. The cards update automatically.
5. Use the × button to clear the search and show all students again.

## JavaScript concepts used
- Array of student objects with `name`, `marks`, `class`, and `address`.
- `forEach()` to render each student card.
- `filter()` to find students whose names include the search text.
- `toLowerCase()` and `trim()` for case-insensitive search.
- An `input` event listener for live filtering.

## Note
This is a front-end exercise with sample student records. No database or backend is used.
