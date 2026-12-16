# BelanjaPintar

**Belanja lebih cerdas. Pengeluaran lebih terkendali.**

BelanjaPintar is a cross-platform Smart Shopping Assistant (Android, iOS, Web) built with [Expo](https://expo.dev), Expo Router, and TypeScript.

## Project References

- [`AGENTS.md`](./AGENTS.md) — Engineering, product, security, and Expo SDK guidelines.
- [`design.md`](./design.md) — UI/UX design system, tokens, navigation structure, and MVP screen guidelines (load only for UI/UX tasks).

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npx expo start
   ```

3. Run platform targets or verification checks:

   ```bash
   npm run android
   npm run ios
   npm run web
   npm run lint
   npx tsc --noEmit
   npx expo-doctor
   ```

Routes live in [`src/app`](./src/app) using Expo Router file-based routing. Keep non-route code (components, hooks, constants, logic) outside `src/app`.
