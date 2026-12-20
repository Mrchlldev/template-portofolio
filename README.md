# Marcellino Ferdian Abimanyu — Portfolio

A free and open source portfolio: a monochrome, minimalist interface with a
persistent 3D particle field that changes shape on every page, scroll-driven
motion, and every piece of copy living in `lib/settings/`.

**Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS,
shadcn-style UI primitives (Radix Slot + CVA), Three.js, Lucide icons.
**Type:** Plus Jakarta Sans for the interface, JetBrains Mono for labels.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

```bash
npm run build   # production build
npm start       # serve the build
npm run typecheck
```

## Pages

| Route | What is there |
| --- | --- |
| `/` | Hero over the particle field, marquee, and the four section teasers |
| `/about` | Intro, quick facts, code card, experience timeline |
| `/skill` | Grouped tools and stacks |
| `/project` | Selected work |
| `/contact` | Email, social links and the message form |

The header, footer, theme switch and the 3D background are shared by every page
(`app/layout.tsx`).

## Customize it

All text lives in `lib/settings/`. Edit a file, refresh, done. No component
needs to change.

| File | Controls |
| --- | --- |
| `profile.ts` | Name, initials, role, tagline, location, timezone, email, availability |
| `site.ts` | Canonical URL, locale, SEO description, keywords, license, repo, social preview assets |
| `navigation.ts` | Brand, menu links, header CTA, mobile menu labels, theme labels |
| `home.ts` | Hero headline and buttons, marquee items, the four teasers on the landing page |
| `about.ts` | About page copy, facts, code snippet and experience entries |
| `skills.ts` | Skill groups and their icons |
| `projects.ts` | Project cards |
| `contact.ts` | Email labels, socials, form labels, placeholders and the mailto templates |
| `footer.ts` | Footer note, license line, back-to-top label |
| `ui.ts` | Small shared labels (skip link, breadcrumb, home) |
| `index.ts` | Re-exports everything, so components can `import { ... } from "@/lib/settings"` |

Meta tags are the one exception: edit them directly in `app/layout.tsx`
(and the per-page `metadata` exports). The social preview is
`public/og.svg`, the favicon is `public/icon.svg`.

## Design and motion

- The layout follows a Swiss editorial direction: a visible 12-column hairline
  grid, left-aligned type, folio numerals, sharp corners and rules instead of
  shadows. Monochrome only, with Plus Jakarta Sans for the interface and
  JetBrains Mono reserved for code.
- Theme tokens and every animation keyframe live in
  `app/globals.css`; `tailwind.config.ts` maps the tokens to Tailwind classes.
- Light and dark themes are CSS variables. The switch uses the View Transitions
  API for a circular reveal (with a plain fallback and
  `prefers-reduced-motion` support).
- `components/three/particle-field.tsx` is one persistent Three.js scene behind
  every page. Its shape morphs smoothly when the route changes: planet on the
  landing page, a person on About, a knot on Skill, a cube on Project and an
  orbit on Contact. It pauses nothing, follows the pointer gently and adapts to
  the active theme.
- `components/preloader.tsx` is the first-visit intro on the landing page only;
  it is remembered for the rest of the session.
- Reusable motion pieces are in `components/motion/`:
  `reveal.tsx` (AOS-style scroll reveal), `text-blur-in.tsx` (word-by-word blur),
  `tilt.tsx` (pointer tilt), `spotlight.tsx` (pointer glow) and
  `scroll-progress.tsx`.
- Hover utilities (`hover-lift`, `link-underline`, `arrow-slide`, `sheen`) are
  defined in `app/globals.css`.

## Running on Android

Next.js has no native SWC binary for Android, so this project uses the official
WASM fallback (`@next/swc-wasm-nodejs`). Two small compatibility scripts make
that work inside an Android/Termux-style Linux userspace:

- `scripts/fix-exec-path.cjs` — `process.execPath` points at the dynamic linker
  on Android, which breaks `child_process.fork()`; the script restores the real
  node binary.
- `scripts/patch-next.cjs` — Next's WASM loader wraps a bare package specifier
  in `pathToFileURL()`; the patch imports the package normally. Runs from
  `postinstall`, so it survives a fresh install.

Both are no-ops on a normal desktop setup, where the native SWC binary is used.

## Deploy

Any host that runs Next.js works (Vercel, Netlify, a Node server, Docker).
Set the real domain in `lib/settings/site.ts` first so canonical and Open Graph
URLs point at the right place.

## License

MIT. Fork it, replace `lib/settings/` with your own details, ship it.
