# @nono/ui

Vue component library on top of ui-sdk, with Tailwind v4 styles: `src/components` (one folder per component with its `.vue`, logic, types, variants and tests), `src/composables`, `src/icons` and `src/styles`.

## Conventions

- Code, comments, test names, commit messages and PR descriptions in English.
- Avoid comments. Write one only when the code would be misread without it (a browser quirk, a trade-off), in one or two lines.
- No relative imports, not even `./`: `@/` maps to `src/`, `@docs/` to `docs/`, `@test/` to `tests/`, `@openspec/` to `openspec/`. ESLint enforces it. Docs and tests consume the package by name (`@nono/ui`), like an external consumer; only tests import a component's `anatomy.ts`, from `@/`.
- Inside `src`, import from the module file (`@/composables/useTheme`), never from an `index.ts` barrel; barrels only re-export. ESLint enforces it.
- Every node a component renders gets `data-ui`: `<component>-root` on the root and `<component>-<node>` inside, named after its `ui` key in kebab case (`alert-close-button`). `data-slot` belongs to ui-sdk; never set it.
- A native attribute of the rendered element is a prop only when the component reads it to decide behavior (`href` chooses router or plain link) or it is not native there (`disabled` on `<a>`); otherwise it falls through as an attr (`target`, `rel`). Values the component sets on a node are a base layer that attrs and `ui` override, except what ui-sdk keeps and what the node's `exclude` lists.
- A callback is an emit. It is an `on*` prop only when the component uses what it returns (a promise that keeps a button pending) or needs to know whether one was passed.
- A new package export needs `package.json#exports`, the `vite.config.ts` lib entry, `aliases.ts` and, for TypeScript, `tsconfig.base.json#paths`.
- In the docs API tables, every exported type is a row of the Types table, with only name and type. An object type whose fields need their own description (items, contexts) has `type: 'interface'` and its fields in `fields`. The `<Component>Ui` type has `type: 'interface'` and one `ui` row per node with its function type, a `typeLink` to the state it receives, and the attributes ui-sdk keeps in `kept`. Other object types (slot props, plain states) are multi-line, one field per line, with `typePre: true`; reuse one const when the same shape appears twice. Function signatures stay inline.
- Work on a branch, never directly on `master`.

## Commands

- `npm run dev`: playground (`docs/playground/Playground.vue`) with live reload.
- `npm run check`: lint, format check, typecheck, tests and build. Run it before committing.
- Browser tests run in Playwright's Chromium: install it once with `npx playwright install chromium`.
