# Euan Beevers Photography

A static photography portfolio built with HTML, CSS and vanilla JavaScript.

## Preview locally
Open `index.html` in a browser. For the best local preview, run a simple local server from this folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example `euanbeevers-photography`).
2. Upload the contents of this folder to the repository root — `index.html`, `styles.css`, `script.js`, `photos.js`, and `assets/`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. GitHub will provide the published website URL.

## Editing the gallery
The gallery entries live in `photos.js`. Each entry has a filename, category, title and optional `series`.
The five dusk colour/edit variations are grouped into one `Dusk — alternate edits` series and open together in the lightbox.
All supplied photos are included as optimized JPEG display files in `assets/photos/` with smaller masonry thumbnails in `assets/thumbs/`.

## Notes
- The contact link is a placeholder email address (`hello@euanbeevers.com`) and should be changed to your preferred contact method before publishing.
- Google Fonts are loaded online; system serif/sans-serif fallbacks are included.
