# TrekCheck

Checks whether a car and trailer combination may be driven with a given Dutch driving licence, using RDW open data. Built with [Nuxt 3](https://nuxt.com/docs/getting-started/introduction).

## Design and illustrations

All illustrations are inline SVG in Vue components, so they share the page's fonts and colours (see `tailwind.config.js`).

| Component | What it draws |
| --- | --- |
| `HeroScene.vue` | The polder landscape on the home page. The combination stands on its bottom edge and the form pulls itself up underneath it (see the `.deck-wrap` rule in `pages/index.vue`). It shows the verdict. |
| `SceneCar.vue`, `SceneTrailer.vue` | The vehicles (`<g>` roots, to be placed inside an `<svg>`). The trailer kinds are listed in `lib/trailer-kinds.js`: the home page picks one at random on every load, and after a check shows the one matching the RDW `inrichting`. |
| `BlogIllustration.vue` | One spot illustration per blog post, picked by slug. A new post without its own branch gets the fallback (car with caravan). |
| `LicensePicker.vue`, `WeightMeter.vue` | The driving licence cards and the weight readout in the result. |

Blog posts wrap their content in `<BlogPost>`, which renders the header, illustration, call to action and related posts. The frontmatter at the top of each post still feeds `public/blog-posts.json`.

The logo is a trailer shaped like a Dutch licence plate with a check mark on it. `public/logo.svg` is the mark for light backgrounds and `public/favicon.svg` the same mark on a navy tile. Every PNG icon and `favicon.ico` in `public/` is rendered from those two files: after changing either, run `./scripts/generate-icons.sh` (needs `rsvg-convert` and `magick`).

`public/og-image.png` (the social share image) is a 1200×630 screenshot of the home page; take a new one after a visible change to the hero.

The typeface is Overpass (and Overpass Mono for the plates), self-hosted from `public/fonts` under the SIL Open Font License.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
