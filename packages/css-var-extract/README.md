# css-var-extract

Use this Node.js library to generate TypeScript references to CSS custom properties from a build script. For a ready-made build step, use the [CLI](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract-cli/README.md) or [bundler plugin](https://github.com/sya-ri/css-var-extract/blob/master/packages/css-var-extract-plugin/README.md).

```sh
npm install --save-dev css-var-extract
```

## Write a TypeScript module

Suppose `src/theme.css` contains a spacing variable.

```css
:root {
    --space-sm: 0.5rem;
}
```

Save this script as `generate.mjs` in your project root.

```js
import { configSchema, generator } from "css-var-extract";

const config = configSchema.parse({
    files: ["src/theme.css"],
    output: "src/spacing.ts",
});

await generator(config);
```

Run `node generate.mjs`. The generated `src/spacing.ts` includes these lines.

```ts
// :root: 0.5rem
export const space_sm = "var(--space-sm)"
```

Use `space_sm` wherever a CSS value is accepted. Your app still needs to load `theme.css`.

## Generate code in memory

If your build already has the CSS as a string, pass it to `extractCssVars`. The result groups declarations by property name and then by selector. `generateCode` returns the exports and comments as a string, without the file header or footer.

```js
import { extractCssVars, generateCode } from "css-var-extract";

const vars = extractCssVars(":root { --space-sm: 0.5rem; }");
console.log(vars["--space-sm"][":root"]); // 0.5rem
console.log(generateCode(vars));
```

## Configuration

`configSchema.parse(options)` validates the options and fills in defaults. TypeScript callers can import the `Config` type for the resolved settings.

To share settings with the CLI or plugin, create `cve.config.json` in the project root.

```json
{
    "files": ["src/theme.css"]
}
```

Use `getConfig` to read that file and override the output path in your script.

```js
import { generator, getConfig } from "css-var-extract";

const config = getConfig(true, { output: "src/spacing.ts" });
await generator(config);
```

`getConfig(noCreate, inlineConfig, configDirectory)` looks for `cve.config.json` in the working directory by default. Pass a directory as the third argument to resolve both the config file and relative input and output paths from there. Pass `true` as the first argument to skip creating a missing config file.

Each option comes from the first source that sets it, in this order.

1. `CVE_CONFIG`, a JSON object in the environment
2. Inline options passed to `getConfig` or the plugin
3. `cve.config.json`
4. The defaults below

An inline `files` array replaces the entire list from `cve.config.json`.

| Option | Default | Purpose |
| --- | --- | --- |
| `files` | `[]` | List paths to individual CSS files. Globs and directories aren't expanded. |
| `output` | `"./src/cssVar.gen.ts"` | File to overwrite on each run. Its parent directory must exist. |
| `fileHeader` | Prettier, ESLint, TypeScript and IDE directives | Strings to insert before the generated file notice. |
| `fileFooter` | `["/* prettier-ignore-end */"]` | Strings to append after the exports. |
| `disableLogging` | `false` | Suppress generation logs when set to `true`. |
| `emoji` | `true` | Include emoji in generation logs. |

If the file list is empty or no declarations match, `generator` writes a warning to the output file. When a property appears in several files, the last file that defines it supplies the comments. The browser decides which value applies at runtime.

## Export names

The generator removes the leading `--` and replaces each hyphen with an underscore. Choose names that produce valid, distinct TypeScript identifiers. For example, `--space-sm` and `--space_sm` would both export `space_sm`, and `--2xl` would produce an invalid identifier.
