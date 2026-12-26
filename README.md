# Kelly Head

A responsive, photo-led static site for Kelly Head, restoration specialist. The copy is based on Kelly's September 2026 emails, including her nature photographs and the forwarded KKRN program description. This is a first draft; Kelly should approve the wording, photo selection, and public contact address before sharing widely.

## Development

```sh
npm install
npm start           # http://127.0.0.1:3000
npm test
npm run build       # outputs build/
```

## Deployment

This uses the same GitHub Pages scheme as `shastasong_remake` and `duanemillermusic.com`: the source lives on `main`, and `gh-pages --dotfiles -d build` publishes the built static site on the `gh-pages` branch.

```sh
npm run release     # build, deploy to gh-pages, remove local build/
```

The repository is [`aaronik/kellyhead-site`](https://github.com/aaronik/kellyhead-site). Pages deploys from **gh-pages → / (root)**. The custom domain `kellyhead.com` is configured in `public/CNAME` and included in each build.

Kelly’s photos are stored as optimized WebP copies in `assets/photos/`. To add a photo, convert the original to WebP, add a gallery entry with descriptive alt text in `index.html`, and update the gallery count. `npm test` verifies that each photo appears exactly once in the gallery and that the displayed count matches.
