# React examples

Each app reads `src/theme.css` and generates `src/cssVar.gen.ts`. The heading uses `--primary` and the paragraph uses `--secondary`. Three examples set React inline styles. The fourth uses vanilla-extract to create CSS classes.

## Run an example

Clone the repository, then run these commands from its root to install the workspaces and build the local plugin with its dependencies.

```sh
npm install
npm run build -- --filter=css-var-extract-plugin...
```

Start one app from the same directory.

```sh
npm run dev --workspace=basic-vite-react
```

Open the URL printed by the dev server. To try another example, stop the server and replace `basic-vite-react` with its workspace name.

| Workspace | Bundler configuration | Where the app uses the variables |
| --- | --- | --- |
| `basic-vite-react` | [Vite](basic-vite-react/vite.config.ts) | [App.tsx](basic-vite-react/src/App.tsx) |
| `basic-rsbuild-react` | [Rsbuild with Rspack](basic-rsbuild-react/rsbuild.config.ts) | [App.tsx](basic-rsbuild-react/src/App.tsx) |
| `basic-webpack-react` | [webpack](basic-webpack-react/webpack.config.js) | [App.tsx](basic-webpack-react/src/App.tsx) |
| `with-vanilla-extract` | [Vite with vanilla-extract](with-vanilla-extract/vite.config.ts) | [styles.css.ts](with-vanilla-extract/src/styles.css.ts) |

## Change a color

In the Vite example, change `--primary` in [theme.css](basic-vite-react/src/theme.css) to `#3656b2`. The heading changes color. Open [cssVar.gen.ts](basic-vite-react/src/cssVar.gen.ts) in your checkout and look for these lines.

```ts
// :root: #3656b2
export const primary = "var(--primary)"
```

The comment records the new color. The export stays the same because the browser resolves the reference using the stylesheet loaded by [main.tsx](basic-vite-react/src/main.tsx).

In the vanilla-extract example, [styles.css.ts](with-vanilla-extract/src/styles.css.ts) passes `vars.primary` to `style`. [App.tsx](with-vanilla-extract/src/App.tsx) applies the resulting `headerStyle` class to the heading.
