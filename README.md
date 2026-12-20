# arch - tech

Architecture & interior design portfolio of **Esraa Saleh**. Static site, no build step.

## Structure
- `index.html` — the whole site
- `assets/style.css` — styles
- `assets/img/` — enhanced images (video stills, presentation slides, portfolio pages)
- `assets/video/project-video.mp4` — compressed project video (720p)
- `.nojekyll` — tells GitHub Pages to serve files as-is

## Publish on GitHub Pages
```bash
cd arch-tech
git init -b main
git add .
git commit -m "Initial portfolio site"
git remote add origin https://github.com/<your-username>/arch-tech.git
git push -u origin main
```
Then on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.
The site will be live at `https://<your-username>.github.io/arch-tech/` .

## Editing
Captions and project text live in `index.html`. Add an image by dropping it in `assets/img/` and copying a `<figure>` block.
