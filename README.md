# Birthday & Anniversary Keepsake

## Run locally

```sh
npm install
npm run dev
```

## Add the photos and videos

Birthday photos go in `public/photos/birthday/`:

- `memory-01.jpg`
- `memory-02.jpg`
- `memory-03.jpg`
- `memory-04.jpg`

Anniversary photos go in `public/photos/anniversary/` with the same filenames.
The birthday carousel and anniversary motion film use separate photo sets.

Place the anniversary videos in the project's `public/` folder:

- `anniversary1.mp4`
- `anniversary2.mp4`
- `anniversary3.mp4`

The anniversary video upload button is for previewing local files; it does not
publish those files. Files placed under `public/` are included in the production site.
Until the photos are added, the page displays designed photo placeholders.

## Build and deploy

```sh
npm run build
npx vercel
npx vercel --prod
```

Sign in to Vercel when prompted. The production URL is accessible to anyone
with the link, including the photos and videos added to `public/`.
