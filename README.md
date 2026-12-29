# CSS Var Extract

CSS Var Extract turns CSS custom properties into TypeScript exports. Your editor can suggest color names, and TypeScript can flag outdated imports when you rename a variable. The browser still resolves the color, so theme overrides work as usual.

## Generate your first module

In a TypeScript app that supports CSS imports, install the [CLI](packages/css-var-extract-cli/README.md) as a development dependency.

```sh
npm install --save-dev css-var-extract-cli
```

Define a color in `src/theme.css`.

```css
:root {
    --brand-color: #3656b2;
}

[data-theme="dark"] {
    --brand-color: #a6baff;
}
```

Create `cve.config.json` next to `package.json`.

```json
{
    "files": ["src/theme.css"]
}
```

Run the generator from that directory.

```sh
npx cve generate
```

In `src/cssVar.gen.ts` you'll find this export.

```ts
export const brand_color = "var(--brand-color)"
```

Import both files in `src/main.ts`. The stylesheet supplies the colors and the generated module supplies the reference.

```ts
import "./theme.css";
import { brand_color } from "./cssVar.gen";

document.body.style.color = brand_color;
```

Set `data-theme="dark"` on `<html>` to switch colors. If you rename `--brand-color`, rerun the generator and type-check the app to find imports that need updating.

## Integrate with your project

- Add the [bundler plugin](packages/css-var-extract-plugin/README.md#configure-your-bundler) to a Vite, Rsbuild, Rspack or webpack project.
- Use the CLI to [watch your stylesheets](packages/css-var-extract-cli/README.md#watch-while-developing) or [generate before a build](packages/css-var-extract-cli/README.md#generate-before-a-build).
- Write a custom build script with the [Node.js API](packages/css-var-extract/README.md).
- Set the output path and other [configuration options](packages/css-var-extract/README.md#configuration).

The [React examples](examples/README.md) show how to use the same CSS variables in inline styles and vanilla-extract.

## Acknowledgments

The generator draws on implementation patterns from [TanStack Router](https://tanstack.com/router).
