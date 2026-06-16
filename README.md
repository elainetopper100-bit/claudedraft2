# PadelStudio — Website

Premium padel coaching website. Minimalist green aesthetic with Lando Norris–style interactions.

## File structure

```
padelstudio/
├── index.html       ← main page
├── css/
│   └── style.css    ← all styles
├── js/
│   └── main.js      ← GSAP animations & interactions
└── README.md
```

## Deploy to GitHub Pages (5 steps)

1. **Create a new GitHub repo** at github.com/new
   - Name it anything (e.g. `padelstudio`)
   - Set it to **Public**
   - Don't add a README (you have one)

2. **Upload the files**
   - Drag and drop the entire folder into the repo, or use git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/padelstudio.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repo → **Settings** → **Pages**
   - Under *Source*, select **Deploy from a branch**
   - Branch: `main` / Folder: `/ (root)`
   - Click **Save**

4. **Wait ~60 seconds**, then visit:
   ```
   https://YOUR_USERNAME.github.io/padelstudio/
   ```

5. **Custom domain** (optional)
   - In Pages settings, add your domain under *Custom domain*
   - Add a CNAME record with your DNS provider pointing to `YOUR_USERNAME.github.io`

## What's included

| Feature | How |
|---|---|
| Custom magnetic cursor | Vanilla JS + GSAP |
| Hero text line reveal | GSAP clip-path stagger |
| Sticky frosted-glass nav | ScrollTrigger |
| Parallax court SVG | GSAP scrub |
| Stat counter animation | ScrollTrigger + GSAP |
| Magnetic buttons | mousemove delta |
| Service card wipe hover | CSS transform + GSAP elastic |
| Scroll reveals | GSAP ScrollTrigger |
| Scrolling ticker | CSS animation |
| Reduced motion support | CSS `prefers-reduced-motion` |

## Customising

- **Colors** — edit the `:root` variables in `css/style.css`
- **Content** — edit text in `index.html`
- **Animations** — timing and easing in `js/main.js`
- **Fonts** — swap the Google Fonts `<link>` in `index.html`
