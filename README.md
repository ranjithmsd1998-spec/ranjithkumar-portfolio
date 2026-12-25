# Ranjithkumar M — Premium Developer Portfolio

A responsive React + Vite portfolio with a premium dark navy / neon-purple visual theme.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Add your own assets

1. Add your profile photo as `public/profile.jpg`.
2. In `src/App.jsx`, replace the `portrait-placeholder` block inside `.hero-visual` with:
   ```jsx
   <img className="profile-photo" src="/profile.jpg" alt="Ranjithkumar M" />
   ```
3. Add your latest resume PDF at:
   `public/Ranjithkumar_Senior_Software_Developer.pdf`
   The Download Resume links are already configured for this filename.

## Customize

- Main colors and responsive styling: `src/App.css`
- Portfolio content: `src/App.jsx`
- Page metadata: `index.html`

The project does not include a fabricated profile photo or resume. Add your own files before publishing.
