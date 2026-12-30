---
"css-var-extract": major
---

The exported `configSchema` now uses Zod 4. If you extend the schema or handle its errors, update those calls for Zod 4. Existing `cve.config.json` files and the generated TypeScript exports keep the same format.
