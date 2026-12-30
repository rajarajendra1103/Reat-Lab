# ERROR_CATALOG.md — 60+ Error Laboratory Categories

The Error Laboratory covers **60+ distinct scenarios** across all **17 required categories**:

1. **Rendering** (e.g., Too many re-renders, Maximum update depth exceeded, Objects are not valid as a React child, Hydration failed / text mismatch, Returning undefined from component)
2. **Hooks** (e.g., Invalid hook call, Rendered more hooks than during the previous render, Rendered fewer hooks than expected, Stale closure in `useEffect`/`setInterval`, Missing dependency in `useEffect`, Missing cleanup causing memory leak/duplicate listener, `useContext` returning default/undefined outside Provider)
3. **Props** (e.g., Mutating props directly, Passing non-serializable or wrong prop types, Prop drilling silent undefined, Spreading unexpected DOM attributes onto native HTML elements)
4. **State** (e.g., Direct array/object state mutation, Reading state immediately after `setState` expecting updated value, Derived state stored redundantly causing sync bugs, Async state update overwriting latest value without updater function)
5. **Lists and keys** (e.g., Missing `key` prop warning, Duplicate keys across siblings, Using array index as key on reorderable/editable list, Random `Math.random()` / `crypto.randomUUID()` key on every render)
6. **Events** (e.g., Calling `onClick={handler()}` immediately during render, Missing `e.preventDefault()` on form submit causing page reload, Event bubbling triggering parent click without `stopPropagation`, Stale synthetic event assumptions)
7. **Components** (e.g., Element type is invalid: expected string or function got object/undefined, Lowercase component name treated as HTML tag, Defining child component inside parent render resetting state on every render)
8. **Routing** (e.g., Nested route missing `<Outlet />`, Static hosting refresh 404 on deep route, Relative vs absolute `<Link>` path mismatch, Dynamic `:id` param undefined or mismatched)
9. **Forms** (e.g., Controlled to uncontrolled input warning, Uncontrolled to controlled input switch, `value` without `onChange` making input read-only, Form reset not clearing controlled state)
10. **API and networking** (e.g., `TypeError: Failed to fetch`, CORS blocked by browser preflight, Unexpected token `<` in JSON parse (HTML 404/500 response), Race condition from out-of-order responses, Unhandled 4xx/5xx because `fetch` does not reject on HTTP error status)
11. **Imports and dependencies** (e.g., Module not found / case-sensitive import failure on Linux CI, Named vs default import mismatch, Circular import returning undefined, Peer dependency React version mismatch)
12. **Styling** (e.g., Dynamic Tailwind class interpolation purged in production build, CSS specificity/cascade override breaking component library styles, Unscoped global CSS leaking across pages, Horizontal overflow from fixed-width elements on mobile)
13. **Performance** (e.g., Creating inline object/function props defeating `React.memo`, Unvirtualized 5,000-row list freezing scroll, Heavy synchronous calculation running on every keystroke, Importing entire icon/utility barrel bloating initial bundle)
14. **Browser storage** (e.g., `QuotaExceededError` in `localStorage`, `JSON.parse` crash on corrupted/empty storage string, Storing non-stringified objects producing `"[object Object]"`, Reading `window.localStorage` unconditionally in SSR context)
15. **Security** (e.g., `dangerouslySetInnerHTML` XSS vector, Exposing private API keys in `VITE_*` client env vars, Relying solely on hidden UI routes for authorization, Storing sensitive auth tokens carelessly with XSS exposure)
16. **Server rendering** (e.g., `window is not defined` during SSR/SSG build, Date/locale/random mismatch causing hydration error, Using `useState`/`useEffect` inside a React Server Component, Passing non-serializable function props from Server to Client Component)
17. **Hosting and deployment** (e.g., Base path mismatch serving blank screen, Missing SPA rewrite rule causing refresh 404, Missing `.env` build variables in hosting dashboard, Cached stale `index.html` referencing old hashed chunks)
