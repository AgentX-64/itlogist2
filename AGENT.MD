AI Rules for This Repository

Scope

- These instructions apply to the entire repository unless superseded by a more specific AGENTS.md in a subdirectory.

- Keep your repsonsive concise and to the point for problem solving and options to fix it.

- Do not provide preample or lists of what is correct.

- Recheck your answer to ensure they are correct and do not introduce new bugs before presenting them
- After making changes tyhat I have approved, you do not need to provide a summary of what changed.

Architecture Boundaries

- this repository is built on Nuxt and Vue3.4 keep answer relevant to this stack.

- always suggest the most common and recent best practice for using a nuxt and vue3 stack.

- API only performs basic validation and routing. No business logic.

- Services handle business logic, data conversions between types, database field mapping, and field comparisons.

- Repositories must not depend on shared/types from higher layers. Keep repos isolated to persistence concerns. If a repo needs to update tables managed by another repo, it should not call the other repo directly (or its service) — instead, move that orchestration to the service layer.

Client-Only Data Fetching in Stores

- Pages/components must not call protected APIs during SSR. They may trigger store actions, but avoid page-level SSR fetching for protected endpoints.

- Stores own data fetching. Protected store actions run client-only and must avoid executing on the server (guard with `process.client` or equivalent). If executed on the server, they should no-op or return safe defaults.

- Prefer helper composables in `myvp/composables/useClientOnly.ts`:

  - `useClientOnly(() => action())` for immediate client-only runs

  - `onClientMounted(() => action())` for mounted-triggered runs

- Stores must handle 401 Unauthorized uniformly: clear relevant state and optionally navigate to `/auth/login` using shared auth utilities. Do not embed business logic in pages/components.

- Authentication state is centralized in the auth composable and server middleware. Stores may consult auth state but never perform login; they only respect it and fetch accordingly.

- When SSR is required for public/guest endpoints, pass request cookies explicitly (`headers: useRequestHeaders(['cookie'])`) and keep protected endpoints client-only unless explicitly allowed.

Enforcement Notes

- When editing code, keep boundaries strict: API → Service → Repo. Do not cross-layer responsibilities.

- For any store that fetches protected data, ensure guards prevent server execution and standardize 401 handling.

- Prefer minimal, focused changes aligned with these rules.

- If changing lines of code, show the line nmber before and after the lines that are changed on the line that reads ''...existing code ...'.

  Do not show the line numbers in the code.

- scripts always appear at top of files followed by templates and html code.

- prefer @input handlers over watch()
