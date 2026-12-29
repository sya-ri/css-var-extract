# css-var-extract-cli

Run `cve` to generate TypeScript exports from the CSS custom properties in your stylesheets. You can run it once in a build or keep it watching while you edit CSS.

## Generate a module

Install the CLI in your project.

```sh
npm install --save-dev css-var-extract-cli
```

For example, start with `src/theme.css`.

```css
:root {
    --link-color: #3656b2;
}
```

Create `cve.config.json` in the directory where you run `cve`. List the individual CSS files you want to read.

```json
{
    "files": ["src/theme.css"]
}
```

```sh
npx cve generate
```

The command writes `src/cssVar.gen.ts`. It includes the following lines.

```ts
// :root: #3656b2
export const link_color = "var(--link-color)"
```

Import `link_color` from `./cssVar.gen` in a module under `src`. Load `theme.css` in the app too, so the browser can resolve `var(--link-color)`.

## Watch while developing

```sh
npx cve watch
```

The watcher generates the module on startup and updates it when you save a listed stylesheet or edit `cve.config.json`. Leave it running and start your dev server in a second terminal. Stop the watcher with Ctrl+C.

## Generate before a build

Add `prebuild` to the `scripts` in `package.json`. Keep your existing `build` command. For example, a Vite app can use these scripts.

```json
{
    "scripts": {
        "prebuild": "cve generate",
        "build": "vite build"
    }
}
```

Now `npm run build` regenerates the module before Vite runs.

## Run without a config file

Both commands create `cve.config.json` if it's missing. The default file list is empty, so a first run without any settings writes a warning in the generated module.

Use `--nocreate` to skip creating the config file. This POSIX shell example passes settings as JSON through `CVE_CONFIG`, which overrides settings in an existing file.

```sh
CVE_CONFIG='{"files":["src/theme.css"],"output":"src/colors.ts"}' npx cve generate --nocreate
```

This writes `src/colors.ts`. The output directory must already exist. See the [configuration reference](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract/README.md#configuration) for all options.
