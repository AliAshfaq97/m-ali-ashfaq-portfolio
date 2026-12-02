# Portfolio website

Open `index.html` in a browser to view the site.

## File structure

- `src/shell.html` — shared page layout
- `src/sections/*.html` — individual page sections and content
- `assets/css/style.css` — imports the topic based styles in `assets/css/parts/`
- `assets/js/review-data.js` — review names, ratings, and text
- `assets/js/reviews.js` — review rendering and form
- `assets/js/script.js` — navigation, chat, and modals
- `assets/js/particles.js` — interactive background particles
- `assets/images/` — local images
- `index.html` — generated static page

Edit the files in `src/` and run `node scripts/build.js` to update `index.html`. No packages or server are required.
