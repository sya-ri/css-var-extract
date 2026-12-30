# css-var-extract

## 2.0.0

### Major Changes

- f95c515: The exported `configSchema` now uses Zod 4. If you extend the schema or handle its errors, update those calls for Zod 4. Existing `cve.config.json` files and the generated TypeScript exports keep the same format.

## 1.2.0

### Minor Changes

- 57c0ed2: feat: Add logging
- e811f32: Support `CVE_CONFIG` environment variable

### Patch Changes

- 4fb839c: fix: nocreate option was ignored and file was always created

## 1.1.1

### Patch Changes

- aa1472b: Fix including line break

## 1.1.0

### Minor Changes

- 8eae9a3: Extract non :root variables
