# Cana & Co. Shopping App

A responsive React shopping prototype for browsing and ordering Malaysian artisan bakes, Japanese drinks, and gift boxes.

The app includes:

- Product browsing and category filtering
- Product search
- Wishlist
- Shopping cart and quantity controls
- Delivery or collection checkout
- Order confirmation and order tracking
- Mobile and desktop layouts

## Tech stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- pnpm

## Prerequisites

- Node.js 22
- pnpm 10
- Git

For Node and pnpm management, this repository includes a `.mise.toml` file:

```text
node = "22"
npm:pnpm = "10.34.3"
```

Install `mise`, then select the pinned toolchain:

```bash
mise install
mise exec -- node --version
mise exec -- pnpm --version
```

Alternatively, install Node.js 22 and pnpm 10 manually.

## Clone and install

```bash
git clone https://github.com/amykohhh/CanaCo.ShoppingApp.git
cd CanaCo.ShoppingApp
pnpm install --frozen-lockfile
```

If `pnpm` is not available:

```bash
npm install -g pnpm@10.34.3
```

To avoid Corepack signature or configuration issues, pnpm can also be run through `npx`:

```bash
npx --yes pnpm@10.34.3 install --frozen-lockfile
```

## Run the development server

```bash
pnpm dev
```

Open the URL printed by Vite. By default, this project is configured to use port `8443`.

If port `8443` is already in use, stop the process using that port or set a different one:

```bash
PORT=5173 pnpm dev
```

The development server supports hot reload.

## Build for production

```bash
pnpm build
```

A successful build creates the production-ready static files in `dist/`.

With pnpm through `npx`:

```bash
npx --yes pnpm@10.34.3 build
```

## Preview a production build

```bash
pnpm preview
```

Open the URL printed by Vite. This serves the `dist/` directory locally and is useful for verifying the production build before deployment.

## Deploy

Upload the contents of `dist/` to any static web host, for example Netlify, Cloudflare Pages, GitHub Pages, or Vercel.

The host must:

- Serve `index.html` for the application entry
- Serve files from `dist/` with their original paths
- Use HTTPS if deploying the Google Fonts import

For a custom deployment base path, set `FIGMA_PUBLIC_URL` when running the build:

```bash
FIGMA_PUBLIC_URL=/your-subdirectory pnpm build
```

## Environment variables

The current frontend is self-contained and does not require environment variables for browsing, cart, wishlist, checkout, or order-tracking screens.

The Vite configuration also supports:

| Variable | Purpose |
| --- | --- |
| `PORT` | Development and preview server port |
| `FIGMA_PUBLIC_URL` | Public base path for deployment |
| `FIGMA_DEV_SERVER_HOST` | Host interface for development or preview |

Example:

```bash
PORT=5173 FIGMA_DEV_SERVER_HOST=127.0.0.1 pnpm dev
```

## Optional Supabase function

The `supabase/` directory contains a health-check Hono function. It is not required to run the current frontend.

The function reads `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from its Supabase/Deno runtime environment. Never expose the service-role key in frontend code or commit it to the repository.

To deploy it with Supabase CLI:

```bash
npx supabase login
npx supabase link --project-ref ekqsparhthtwqredhbre
npx supabase functions deploy server
```

The health endpoint will be available at:

```text
/make-server-5c69e490/health
```

## macOS native-binding troubleshooting

If Vite reports that a native Rolldown binding is missing, clean the installed dependencies and reinstall with pnpm:

```bash
rm -rf node_modules dist
npx --yes pnpm@10.34.3 install --frozen-lockfile
npx --yes pnpm@10.34.3 build
```

For an Apple Silicon Mac, this package may need to be available explicitly:

```bash
npx --yes pnpm@10.34.3 add -D @rolldown/binding-darwin-arm64
npx --yes pnpm@10.34.3 build
```

For an Intel Mac, use:

```bash
npx --yes pnpm@10.34.3 add -D @rolldown/binding-darwin-x64
npx --yes pnpm@10.34.3 build
```

Do not run both architecture-specific packages unless a universal build requires it.

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build in `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm format` | Format project files with oxfmt |
