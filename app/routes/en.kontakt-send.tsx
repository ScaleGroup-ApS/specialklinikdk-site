// English contact-form action/confirmation route (`/en/kontakt-send`) —
// re-exports the Danish module. The no-JS confirmation page reads the active
// locale from the URL; the action is shared.
export { default, meta, action } from "./kontakt-send";
