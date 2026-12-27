# `import.meta.env` inlines private env vars in astro, but not in vite

```sh
npm install
npm run build:astro
npm run build:vite
npm run check
```

Both commands build the same file, `src/pages/index.ts`, with the same `.env` file (which only includes
fake values). `vite.config.js` sets `envPrefix` to `PUBLIC_`, so both use the same prefix for public
variables.

The value of `SECRET_TOKEN` is included in the server bundle built with `astro`, but not in the one
built with `vite`.
