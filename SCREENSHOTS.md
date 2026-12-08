# Adding portfolio screenshots

Project image folders are under `public/images/projects/`:

- `frame/desktop.webp`
- `mood/desktop.webp`
- `auraan/desktop.webp`
- `creovis/desktop.webp`

Capture the actual deployed website (not a mockup), export as WebP, and upload it to the matching folder using GitHub's **Add file → Upload files**. Recommended desktop capture: around 1440 × 1000 px and under 500 KB. Optional mobile screenshot: `mobile.webp`, around 390 × 844 px and under 300 KB. Remove private data, browser chrome and debug overlays before uploading.

The portfolio reads the desktop image automatically. Keep the filename unchanged when replacing an image. Until a screenshot is present, the project card uses its built-in CSS artwork. To add another project, create a folder, upload `desktop.webp`, and add its path as `screenshot` in `src/data/portfolio.js`.

See also `public/images/projects/README.md`.
