# Victoria Wang — Selected Work

Static portfolio built from the public Firebase site's selected work, including published copy and images. The new version is independent of the existing Firebase owner editor and can be edited through the static source files.

- `index.html`: page structure, biography, research and contacts
- `style.css`: design and responsive layout
- `portfolio-projects.js`: project copy and workflows
- `main.js`: rendered project cards, detail panels, and accessible image viewer
- `assets/`: public portfolio screenshots and portrait

Run locally with `python3 -m http.server 8000`.

## Deployment

Connect this repository to the existing Vercel portfolio project using the `main` production branch. It is a static website (Other preset, root directory `./`, no build command or environment variables required). The existing portfolio domain is https://victoria-fieldbook-studio.vercel.app.

The Purple Leopards card links to the separate [public demo repository](https://github.com/victoriabw/purple-leopards-demo). The bundled fictional demo is a fallback until its production URL is confirmed. This repository contains no private couples app database or authentication configuration.

