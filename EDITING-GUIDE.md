# Editing your website

The editable site in this folder is the current version. Your live site has not been deployed.

- Edit page text and experience roles/dates in `index.html`.
- Edit project titles, descriptions, and links in `app.js`.
- Edit the final rules in `styles.css` for layout and typography.
- Edit `SITE_SETTINGS.email` in `enhancements.js` for the contact address.
- Replace `assets/sion-king-resume.pdf` to update your résumé.

## Halo photos

Put your original photo files in `assets/`. Add them to `haloPhotos` in `enhancements.js`, for example:

```js
haloPhotos: [
  { src: 'assets/halo-1.jpg', alt: 'Halo helmet prototype' },
  { src: 'assets/halo-2.jpg', alt: 'Halo sensors and wiring' }
]
```

The gallery displays photos without cropping or stretching. Previous/next photo controls appear when there are at least two photos. Until supplied, it uses the existing lower-resolution source photo. Social Media & Happiness and Graduate Admissions always use their original ASCII artwork.

## Preview and deploy

Run `node preview.cjs` from this folder, then open http://localhost:8800. No build is needed. When ready, deploy `index.html`, `styles.css`, `app.js`, `enhancements.js`, and the complete `assets` folder together to your existing host. Keep a backup of your current live website.

## Website colors

The website now uses black only. There is no color toggle, and saved color preferences are ignored.

## Nerd corner and travel photos

The About words manga, games, and horror movies lead to the hidden nerd corner. Spain and London lead to the travel gallery. Edit favorites and photo lists in `personal-data.js`. To add travel photos, place files in `assets/` and add entries such as `{ src: 'assets/spain-1.jpg', caption: 'Your caption' }` to the Spain or London array. Photo arrows appear for destinations with at least two images.

Verity is the first project and includes two supplied images. Project descriptions are in `app.js`; photo lists are in `enhancements.js`. The complete `assets` folder includes the favorite thumbnails; sources are recorded in `ASSET-SOURCES.md`. Deploy `personal.js` and `personal-data.js` alongside the other site scripts.

## November 2026 refinements

Both Email and say hello use mailto links and open the visitor's configured email handler. The visitor must have one configured; the website cannot force a particular chooser.

Home logo and Lain animations pause when their pages or the browser document are hidden, and honor reduced-motion preferences. Images use lazy loading and asynchronous decoding. Travel thumbnails are reused between slides. The final CSS rules control current spacing and focus styling.
