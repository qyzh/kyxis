# Copilot Instructions for `qyzh/kyxis`

## Build, lint, and run

Use the scripts from `package.json` / `README.md`:

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
```

pnpm is the package manager (see `pnpm-workspace.yaml` and `packageManager` in `package.json`). Bun and npm are not used.

There is currently no automated test suite configured in this repository, so there is no single-test command yet.

## High-level architecture

- This is a single-route Next.js App Router site (no API routes), statically exported (`output: "export"` into `./out`) and deployed to Cloudflare Workers via `wrangler.jsonc` (`pnpm deploy`). The page is rendered from `app/page.tsx`.
- `app/layout.tsx` owns global metadata, `data-theme` on `<html>`, and font injection for all three themes: `JetBrains_Mono` (`--font-jetbrains-mono`), `EB_Garamond` (`--font-garamond`), `Silkscreen` (`--font-silkscreen`).
- Data flow is intentionally simple and centralized: `lib/content.ts` (`site`, `themes`, `ThemeId`) → `app/page.tsx` → `app/components/Landing.tsx`, which composes `Backdrop` (animated theme scene), `ChapterCarousel`, and the scene factories in `app/components/scenes/`.
- Styling is Tailwind v4 plus CSS variables in `app/globals.css`. Each theme (`space`, `library`, `d2`) has a `:root[data-theme="…"]` colour block and a `[data-card-theme="…"]` card block; colours are `@property`-registered so switching `data-theme` crossfades the page. Font stacks are mapped in `@theme inline`.

## Key repository conventions

- Treat `lib/content.ts` as the single source of truth for chapters (`site.chapters`, appended at the end, numbering is automatic) and per-theme copy (`themes`: ornament, worldLabel, codePrefix, cta); UI components should consume it rather than duplicating values.
- Preserve the themed visual language by reusing the existing token set (`--bg`, `--ink`, `--accent`, `--card-*` per theme block) instead of introducing unrelated palettes. Adding a theme means: a new `ThemeId`, a `lib/content.ts` entry, `:root[data-theme=…]` and `[data-card-theme=…]` blocks in `app/globals.css`, and a scene factory in `app/components/scenes/`.
- Keep imports using the `@/` path alias (configured in `tsconfig.json`) for root-based module paths.
- `Landing.tsx` is the client composition root (state, backdrop wiring, copy handling); scene files are pure factories typed by `SceneDef`/`SceneFactory` in `app/components/scenes/dither.ts`. Keep business/data logic in `lib/content.ts` and the scene factories, and SEO metadata in `app/layout.tsx`.
