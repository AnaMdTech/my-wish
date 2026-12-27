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

The anniversary motion film uses the photos in `public/photos/anniversary/`:

- `IMG_20261226_193035_448.jpg`
- `IMG_20261226_193047_723.JPG`

The anniversary cinema automatically loads these videos from the same folder:

- `VID_20261226_193019_422.mp4`
- `VID_20261226_193050_639.mp4`
- `IMG_7659.MOV`

The anniversary video upload button is for previewing local files; it does not
publish those files. Files placed under `public/` are included in the production site.
If an anniversary video cannot be played, the cinema uses the anniversary photo motion
film; missing photos are shown as designed placeholders.

## Build and deploy

```sh
npm run build
npx vercel
npx vercel --prod
```

Sign in to Vercel when prompted. The production URL is accessible to anyone
with the link, including the photos and videos added to `public/`.
