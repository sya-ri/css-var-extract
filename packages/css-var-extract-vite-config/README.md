# css-var-extract-vite-config

This package provides the Vite library build used by the CSS Var Extract workspaces. To generate TypeScript references from your app's CSS, use [css-var-extract-plugin/vite](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract-plugin/README.md#vite).

The [CLI build](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract-cli/vite.config.ts) uses a single entry point.

```ts
import { viteConfig } from "css-var-extract-vite-config";

export default viteConfig({
    srcDir: "./src",
    entry: "./src/index.ts",
});
```

`srcDir` identifies the sources for declaration generation. `entry` accepts a file path or an array of paths, as in the [plugin build](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract-plugin/vite.config.ts). The build writes ES modules and declarations to `dist/esm` and CommonJS files and declarations to `dist/cjs`.
