# Viet Local Closet AI

Mobile-friendly web app for recommending Vietnamese local womenswear brands by style, age, work type, fit preference, closet gaps, and user feedback.

## Run Locally

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

## Build

```bash
npm run build
```

The production bundle is written to `dist/`.

## Deploy

Vercel and Netlify configs are included:

- Vercel build command: `npm run build`
- Vercel output directory: `dist`
- Netlify publish directory: `dist`

## Notes

Brand imagery is sourced from official brand/catalog pages where available. SUBTLE & SIMPLE uses a labeled Vietcetera feature image because a current official storefront image source could not be verified.
