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

## Configuration

The similar-games results are fetched from a backend API. Set its base URL in [`src/config.js`](src/config.js):

```js
export const apiUrl = "https://your-backend.example.com";
```

Leave it empty to disable the feature: a message is displayed instead of results.

The game list (~5k apps) is loaded at runtime from [`public/game-list.json`](public/game-list.json).

## Deployment

The app is built with Vite into `dist/`, with relative asset URLs (`base: "./"` in [`vite.config.js`](vite.config.js)), so it works under a GitHub Pages project URL.

Read the short documentation about [Github Pages][gh-pages]. Namely, you will have to:
-   create a branch `gh-pages`,
-   set it for deployment in the *settings* of your repository via Github's website.

Then:
```bash
npm run deploy
```

## References

-   data: [`steam-store-snapshots`][steam-data]
-   component: [`simple-svelte-autocomplete`][svelte-component], with [a demo][svelte-demo]

[gh-pages]: <https://docs.github.com/en/github/working-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>
[steam-data]: <https://github.com/woctezuma/steam-store-snapshots>
[svelte-component]: <https://github.com/pstanoev/simple-svelte-autocomplete>
[svelte-demo]: <http://simple-svelte-autocomplete.surge.sh/>
