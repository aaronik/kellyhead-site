'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const required = ['Kelly Head', 'Restoration Specialist', 'id="about"', 'id="focus"', 'id="gallery"', 'id="contact"', 'mailto:khead043@gmail.com', 'rel="icon" type="image/svg+xml" href="/favicon.svg"'];
const missing = required.filter(text => !html.includes(text));
const assets = [...html.matchAll(/(?:src|data-full)="(assets\/[^"#]+)"/g)].map(match => match[1]);
const missingAssets = [...new Set(assets)].filter(file => !fs.existsSync(path.join(root, file)));
for (const file of ['favicon.svg', 'favicon.ico']) {
  if (!fs.existsSync(path.join(root, 'public', file))) missingAssets.push(`public/${file}`);
}
const photos = fs.readdirSync(path.join(root, 'assets/photos')).filter(file => file.endsWith('.webp')).sort();
const gallery = [...html.matchAll(/data-full="assets\/photos\/([^"#]+)"/g)].map(match => match[1]).sort();
const missingFromGallery = photos.filter(photo => !gallery.includes(photo));
const duplicates = gallery.filter((photo, index) => gallery.indexOf(photo) !== index);
const countMatches = html.includes(`<p class="gallery-note">${photos.length} photographs shared by Kelly`);
if (missing.length || missingAssets.length || !photos.length || gallery.length !== photos.length || missingFromGallery.length || duplicates.length || !countMatches) {
  console.error('Missing content:', missing, '\nMissing assets:', missingAssets, '\nPhotos:', photos.length, '\nGallery entries:', gallery.length, '\nNot in gallery:', missingFromGallery, '\nDuplicates:', duplicates, '\nDisplayed count matches:', countMatches);
  process.exit(1);
}
console.log(`Passed: content, navigation, contact, and all ${gallery.length} Kelly photos in the gallery.`);
