# css-var-extract-plugin

Generate a TypeScript module from your app's CSS custom properties when you start the dev server or build for production. The plugin supports Vite, Rspack (including Rsbuild) and webpack.

Install it in the app that runs your bundler.

```sh
npm install --save-dev css-var-extract-plugin
```

For example, define a color in `src/theme.css`.

```css
:root {
    --link-color: #3656b2;
}
```

## Configure your bundler

Add the matching plugin to your existing configuration. The `files` option takes paths to individual stylesheets. Vite resolves them from the Vite project root. Rspack and webpack use the directory where you run the build.

### Vite

In `vite.config.ts`, add the plugin before any plugin that consumes the generated module, such as vanilla-extract.

```ts
import CssVarExtractVite from "css-var-extract-plugin/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [CssVarExtractVite({ files: ["src/theme.css"] })],
});
```

### Rsbuild and Rspack

Rsbuild accepts Rspack plugins under `tools.rspack.plugins` in `rsbuild.config.ts`.

```ts
import { defineConfig } from "@rsbuild/core";
import CssVarExtractRspack from "css-var-extract-plugin/rspack";

export default defineConfig({
    tools: {
        rspack: {
            plugins: [CssVarExtractRspack({ files: ["src/theme.css"] })],
        },
    },
});
```

If you run Rspack directly, put the same `CssVarExtractRspack(...)` call in the top-level `plugins` array.

### webpack

Add the plugin to `webpack.config.mjs`. Keep your project's TypeScript and CSS loaders.

```js
import CssVarExtractWebpack from "css-var-extract-plugin/webpack";

export default {
    plugins: [CssVarExtractWebpack({ files: ["src/theme.css"] })],
};
```

## Use the generated module

Start your usual dev server or run a build. Check that `src/cssVar.gen.ts` contains `export const link_color = "var(--link-color)"`.

In `src/main.ts`, load the stylesheet and use the generated reference.

```ts
import "./theme.css";
import { link_color } from "./cssVar.gen";

document.querySelectorAll("a").forEach((link) => {
    link.style.color = link_color;
});
```

The [React examples](https://github.com/sya-ri/css-var-extract/blob/master/examples/README.md) include complete bundler configurations and a vanilla-extract example.

## Share settings with the CLI

You can move `files` and other [configuration options](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract/README.md#configuration) into `cve.config.json` at the project root and call the plugin without arguments, for example `CssVarExtractVite()`. Inline options take precedence over that file. Restart the dev server after changing the configuration.
