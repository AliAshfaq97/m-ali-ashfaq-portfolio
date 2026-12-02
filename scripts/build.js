const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const sections = ['home', 'about', 'services', 'portfolio', 'contact', 'reviews-page'];
let html = fs.readFileSync(path.join(root, 'src', 'shell.html'), 'utf8');

for (const section of sections) {
    const marker = `<!-- SECTION:${section} -->`;
    if (html.split(marker).length !== 2) {
        throw new Error(`Expected one marker for ${section}`);
    }

    const source = fs.readFileSync(path.join(root, 'src', 'sections', `${section}.html`), 'utf8');
    const compact = source.split(/\r?\n/).map(line => line.trim()).filter(Boolean).join(' ');
    html = html.replace(marker, compact);
}

fs.writeFileSync(path.join(root, 'index.html'), html.replace(/\r\n/g, '\n'), 'utf8');
console.log('Built index.html from src/sections.');
