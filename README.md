<<<<<<< HEAD
# Syed Abbas Iqbal K - Portfolio

Plain HTML + CSS + JS. No build step, no npm.

## Run locally
VS Code -> install "Live Server" -> right-click `index.html` -> Open with Live Server
(or in a terminal: `npx serve`).

## What to edit
| File | What |
|---|---|
| `index.html` | Hero and About text, contact details |
| `js/data.js` | Skills, experience, projects (add `repo` / `demo` links), certifications |
| `js/config.js` | Web3Forms access key (contact form) |
| `css/styles.css` | Colors are in section 1 |
| `assets/photo.jpg` | Replace with your square photo (600x600+, under 300 KB) |
| `assets/resume.pdf` | Your resume |

## Contact form
1. Go to web3forms.com, enter syedabbas.k21@gmail.com, get a free access key.
2. Paste it in `js/config.js`. Test by sending a message.

## Deploy (free)
Push to GitHub, then import the repo in Vercel (or Netlify). `vercel.json` adds security headers.
On Netlify, use a `_headers` file with the same values. Turn on 2-step verification for GitHub, Vercel/Netlify and Gmail.

## Notes
- Certifications stay hidden until you add real ones in `js/data.js`.
- Empty `repo` / `demo` links hide their buttons.
- Skill tiles show initials. To use logos, save SVGs in `assets/icons/` and set `icon` in `data.js`.
- The CSP in `vercel.json` blocks inline scripts and styles, so keep code in the .js and .css files.
=======
# Portfolio
>>>>>>> fbaf9bfd1e9bb5cba5699daca1ee42fb97b2aad5
