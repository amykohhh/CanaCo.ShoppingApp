# Cana & Co. Mobile App

A React Native shopping app for browsing Malaysian artisan bakes, Japanese drinks, and gift boxes.

The app includes product browsing and search, wishlists, cart controls, demo checkout, order confirmation, order tracking, and a profile screen.

## Tech stack

- Expo SDK 58
- React Native
- TypeScript
- Supabase JS client with AsyncStorage-backed auth sessions
- pnpm

## Code layout

- `src/features/<feature>/` contains feature screens, types, constants, and styles.
- `src/shared/` contains reusable UI, common styles, and helpers.
- `src/features/shopping/` holds shared shopping state and actions.
- `src/navigation/` maps screens and bottom tabs.

## Prerequisites

- Node.js 22
- pnpm 10
- Expo Go on a device, or an iOS Simulator / Android emulator

The repository includes a `.mise.toml` toolchain configuration. Install and select it with:

```bash
mise install
mise exec -- node --version
mise exec -- pnpm --version
```

## Install and run

```bash
pnpm install --frozen-lockfile
pnpm start
```

Use the Expo Go app to scan the QR code, or start a simulator with:

```bash
pnpm ios
pnpm android
```

## Publish a mobile website with GitHub Pages

The app can also run in a phone or desktop browser. To test it locally, run:

```bash
pnpm web
```

The GitHub Actions workflow builds and publishes the web app whenever changes
are pushed to `main`. In the repository's **Settings → Pages**, set the source
to **GitHub Actions**. After the first successful workflow, the site is
available at:

`https://amykohhh.github.io/CanaCo.ShoppingApp/`

The repository must remain public to use GitHub Pages on GitHub Free. The
website is a browser version of the app; checkout is still demo-only and no
payments are collected.

## Supabase

The Supabase client is in `src/lib/supabase.ts`. It reads the project URL and public anon key from `.env` and persists auth sessions using AsyncStorage. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in that file.

`.env` is ignored by Git and already contains this workspace’s Supabase settings. Frontend keys are public by design; enable Row Level Security and appropriate policies for every exposed table. Never put a service-role key in the mobile app.

The shopping screens currently use local demo data. Supabase auth and database reads/writes are not yet connected to those screens.

## Supabase function

The optional function under `supabase/functions/server` reads `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from its Supabase/Deno runtime. Keep the service-role key in that server-side environment only.

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm start` | Start Expo |
| `pnpm ios` | Start Expo for iOS Simulator |
| `pnpm android` | Start Expo for Android emulator |
| `pnpm web` | Start the app in a web browser |
| `pnpm build:web` | Export a production web build to `dist/` |
| `pnpm typecheck` | Run TypeScript checks |
| `pnpm format` | Format project files with oxfmt |
