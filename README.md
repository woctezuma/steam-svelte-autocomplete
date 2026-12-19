# Steam Svelte Autocomplete

Auto-complete Steam game names with Svelte.

## Usage

```bash
npm install
npm run dev
```

To check the production build locally:

```bash
npm run build
npm run preview
```

To run the same checks as CI (linting and Svelte type/template checks):

```bash
npm run lint
npm run check
```

## Configuration

The similar-games results are fetched from a backend API. Set its base URL in [`src/config.js`](src/config.js):

```js
export const apiUrl = "https://your-backend.example.com";
```

Leave it empty to disable the feature: a message is displayed instead of results.

The game list (~5k apps) is loaded at runtime from [`public/game-list.json`](public/game-list.json).

## Deployment

The app is built with Vite into `dist/`, with relative asset URLs (`base: "./"` in [`vite.config.js`](vite.config.js)), so it works under a GitHub Pages project URL.

Deployment is automated by [`deploy.yml`](.github/workflows/deploy.yml): every push to `main` builds the app and deploys it with the official GitHub Pages actions.

One-time setup, as described in the [GitHub Pages documentation][gh-pages]:
-   in the repository *settings*, go to *Pages* and set *Build and deployment* > *Source* to **GitHub Actions**.

No `gh-pages` branch or local deploy command is needed anymore.

## References

-   data: [`steam-store-snapshots`][steam-data]
-   component: [`simple-svelte-autocomplete`][svelte-component], with [a demo][svelte-demo]

[gh-pages]: <https://docs.github.com/en/github/working-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>
[steam-data]: <https://github.com/woctezuma/steam-store-snapshots>
[svelte-component]: <https://github.com/pstanoev/simple-svelte-autocomplete>
[svelte-demo]: <http://simple-svelte-autocomplete.surge.sh/>
