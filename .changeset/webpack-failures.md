---
"css-var-extract-plugin": major
---

Use Node.js 20.19 or later in the 20.x line, or Node.js 22.12 or later. Production webpack builds now generate the module before compilation and return a failing exit code if generation or compilation fails. The Rspack entry point also imports its plugin type from `@rspack/core`.
