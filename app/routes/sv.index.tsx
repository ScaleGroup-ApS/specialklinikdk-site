// Swedish home (`/sv`). React Router needs a distinct module file per route,
// so this re-exports the Danish home route — the component, loader and meta all
// read the active locale from the URL (see app/lib/i18n.ts), so one
// implementation serves all languages.
export { default, loader, meta } from "./index";
