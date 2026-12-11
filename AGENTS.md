# Cana & Co. Mobile App

This is an Expo SDK 58 React Native app. `App.tsx` is the Expo entry point and renders `src/MobileApp.tsx`.

## Structure

- `src/features/<feature>/` owns its screens, types, constants, and styles.
- `src/shared/` contains reusable UI, shared styles, and common utilities.
- `src/features/shopping/` coordinates cart, catalog, orders, and profile state.
- `src/navigation/` maps the current screen and owns the bottom-tab definitions.

## Development

- Start Expo with `pnpm start`.
- Launch a simulator with `pnpm ios` or `pnpm android`.
- Check types with `pnpm typecheck`.

## Project conventions

- Build native UI with React Native components and `StyleSheet`; do not use DOM elements, browser APIs, or web CSS.
- Product images live in `public/images/` and are mapped in `src/features/catalog/images.ts`.
- Supabase is initialized in `src/lib/supabase.ts`. Use `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`; never expose the service-role key in the app.
- The shopping screens currently use local demo data. Do not assume database tables or policies exist.
