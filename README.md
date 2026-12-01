# portfolio

Personal portfolio of Joshua Nweze. Vue 3 + Vite + vue-router.

```
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build
```

All content (profile, stack, experience, projects, case study, certifications, archive) lives in
[src/data/portfolio.js](src/data/portfolio.js). Edit that file to update the site.

The résumé link reads `VUE_APP_RESUME_LINK` (or any `VITE_*` variable) from `.env`, falling back to the
Google Drive link in the data file.
