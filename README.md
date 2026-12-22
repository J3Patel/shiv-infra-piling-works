# Shiv Infra Piling Works: website

Static website for **Shiv Infra Piling Works**, Pune: solar foundation drilling, borewell, earth, piling and construction drilling.

No build step: `index.html`, `styles.css`, `main.js`, `images/` and `fonts/`.

## Preview locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000

## Publish on GitHub Pages
Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.

## Custom domain (later)
1. Add a file named `CNAME` in this folder containing only the domain, e.g. `shivinfrapiling.com`.
2. At the domain registrar, point the domain to GitHub Pages:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` record for `www`: `<github-username>.github.io`
3. In Settings → Pages, enter the domain and tick **Enforce HTTPS** once it's available.

## Content source
Text and photos come from the company profile in Figma (*SHIV INFRA PILING WORKS*).
