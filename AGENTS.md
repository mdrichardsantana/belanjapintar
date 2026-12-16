# BelanjaPintar — Agent Instructions

> **Purpose:** Compact, always-on project rules for Antigravity and coding agents. Keep this file short. Detailed UI/UX guidance lives in [`design.md`](./design.md) and should be read **only** for UI/UX tasks.

## 1. Product Context

- **Product:** BelanjaPintar — Smart Shopping Assistant.
- **Tagline:** Belanja lebih cerdas. Pengeluaran lebih terkendali.
- **Market and language:** Indonesia first; user-facing copy is Bahasa Indonesia.
- **Platforms:** Android, iOS, and Web from one shared Expo/React Native codebase. Prioritize mobile-first patterns, performance, and cross-platform compatibility.
- **Product direction:** Help people plan everyday shopping, manage lists, control budgets, record actual prices, and review shopping history.
- **MVP is an assistant, not a marketplace.** Do not add product sales, checkout, payments, live supermarket inventory, or unverified live prices.

## 2. Source of Truth and Token Efficiency

1. Treat the current PRD and this repository's implementation as the product and technical sources of truth. Do not recreate or expand requirements without a reason.
2. Read [`design.md`](./design.md) **only** when creating, changing, or reviewing UI/UX. Do not load it for backend-only, tooling, or documentation tasks.
3. Inspect the relevant files before editing. Prefer targeted reads over scanning the entire repository repeatedly.
4. Reuse existing dependencies, components, patterns, and utilities. Do not add a package when the current stack already solves the need.
5. Keep responses concise: report changed files, commands actually run, test results, blockers, and the next action. Do not restate this file or the full PRD.
6. Work only on the requested task and its necessary dependencies. Do not implement future-release features unless explicitly requested.

## 3. Expo SDK & Documentation Rules (Do Not Trust Training Data)

Expo ships breaking changes every SDK release. APIs you remember may be renamed, moved, or removed. Before writing code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in [`package.json`](./package.json).
2. Check the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, check `https://docs.expo.dev/llms.txt` — the index of Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page needed; never answer from memory.

## 4. Technical Baseline & Expo Rules

- **Stack:** React Native + Expo, TypeScript (`strict: true`), Expo Router, and Supabase.
- **Navigation & Routing:** Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils, services, features) outside `src/app/`. Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`. Docs: `https://docs.expo.dev/router/introduction.md`
- **Architecture:** Prefer feature-oriented organization and reusable UI components. Keep presentation, business logic, data access, and validation separated.
- **Cross-platform:** Maintain Android, iOS, and Web compatibility. Check platform-specific behavior when using native APIs.
- **Continuous Native Generation:** `ios/` and `android/` are generated on demand (not committed). Never create or edit them by hand — configure native behavior in [`app.json`](./app.json) and config plugins.
- **Native Modules & Dev Builds:** Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build (`npx expo run:ios|android` locally, or `eas build --profile development`).
- **Dependencies & Package Manager:** Use `npm` (`package-lock.json`) and existing scripts; do not switch package managers without approval. Always use `npx expo install <package>` instead of `npm/yarn/pnpm/bun add` so SDK-compatible versions are resolved. Prefer recommended Expo modules over third-party libraries, and check available skills before adding dependencies. Docs: `https://docs.expo.dev/versions/latest/index.md`
- **EAS (Builds & Updates):** Use EAS to build, sign, and submit in the cloud (`eas build`, `eas submit`, `eas update`) — run via `npx eas-cli@latest <command>`. Docs: `https://docs.expo.dev/eas/index.md`
- **Type Safety:** Avoid `any`; use explicit types and narrow unknown data at boundaries. Do not suppress TypeScript, lint, or test errors merely to make checks pass.

## 5. Standard Commands

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run `npx expo lint` and `npx tsc --noEmit` before declaring any task done. (If `bun.lock` is ever present, use `bunx` instead of `npx`.)

## 6. Product and Data Rules

- Primary currency is **IDR (Indonesian Rupiah)**. Store monetary amounts as integer Rupiah values; avoid floating-point money calculations.
- Format displayed currency consistently with the Indonesian locale, e.g. `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })`.
- MVP product prices are entered by the user. Never invent prices or label manually entered/stored prices as live market prices.
- Estimated subtotal = quantity × estimated unit price.
- Actual subtotal = purchased quantity × actual unit price; unpurchased items are excluded from actual spend.
- Validate quantities as greater than zero and prices as non-negative.
- A completed shopping list belongs in the user's shopping history.
- Keep user data isolated by authenticated ownership. Enforce authorization in Supabase Row Level Security (RLS), not only in the UI.
- Never expose Supabase secret/service-role keys, database passwords, or other private credentials in client code, source control, logs, or screenshots. Client apps may use only the intended publishable/anon key with RLS correctly configured.

## 7. Security and Reliability

- Treat all user input and remote data as untrusted; validate at application boundaries and enforce constraints in the database where appropriate.
- Do not weaken RLS or bypass authentication to make a feature work.
- Do not put secrets in `EXPO_PUBLIC_*` variables. Values with this prefix are public in client bundles.
- Preserve existing working configuration. Avoid destructive edits, broad rewrites, and unrelated formatting churn.
- Ask before deleting user data, migrations, files, or established configuration, and before performing irreversible operations.
- Provide clear loading, empty, success, and error states for user-facing flows.

## 8. Working Method

For each task:

1. **Inspect:** identify the relevant files, existing patterns, and current project state.
2. **Plan:** for multi-file or architectural work, provide a short plan and acceptance criteria before editing.
3. **Implement:** make the smallest coherent change; keep scope explicit.
4. **Verify:** run the most relevant typecheck, lint, tests, and/or Expo checks available in the project.
5. **Report:** list files changed, commands run with real results, any unverified items, and known blockers.

Never claim a command, test, build, migration, or deployment succeeded unless it was actually executed and its result checked.

## 9. MVP Scope Guardrails

**In scope:** authentication foundation, dashboard summary, shopping lists, shopping items, categories, budget, estimated and actual totals, completion, and shopping history.

**Out of scope unless explicitly approved:** marketplace, checkout/payment, real-time store-price integrations, barcode scanning, receipt OCR, AI shopping assistant, family collaboration, loyalty points, and subscriptions.

## 10. Definition of Done

A change is done only when:

- It meets the requested acceptance criteria.
- Types and validation are correct; no avoidable `any` or disabled checks were introduced.
- Relevant checks (`npx expo lint`, `npx tsc --noEmit`, and applicable tests/Expo checks) were run and their actual outcomes reported.
- Existing behavior outside the task remains intact to the extent verified.
- No secrets or private user data were added to the repository.
- Any required documentation or configuration examples are updated.
