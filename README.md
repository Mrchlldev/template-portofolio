# Marcellino Ferdian Abimanyu — Portfolio

A modern, 3D-flavoured portfolio site: a dark editorial layout with a
WebGL ID card in the hero.

**Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn-style UI
primitives (Radix Slot + CVA), Three.js, Lucide icons.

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

## Where things live

| What | Where |
| --- | --- |
| All copy, projects, skills, experience | `lib/content.ts` |
| Theme tokens & custom utilities | `app/globals.css`, `tailwind.config.ts` |
| 3D ID card (Three.js) | `components/id-card-3d.tsx` |
| Sections | `components/hero.tsx`, `about.tsx`, `skills.tsx`, `projects.tsx`, `experience.tsx`, `contact.tsx` |
| shadcn-style primitives | `components/ui/` |

## Content note

The reference site (`mrchlaja.cv`) could not be reached when this was built, so
the copy in `lib/content.ts` is a placeholder written around the name
**Marcellino Ferdian Abimanyu**. Replace it with the real bio, projects and
links. Social links and project URLs currently point at `#` or the platform
home pages.

## Running on Android

Next.js has no native SWC binary for Android, so this project uses the official
WASM fallback (`@next/swc-wasm-nodejs`). Two small compatibility scripts make
that work inside the Android/Termux-style Linux userspace:

- `scripts/fix-exec-path.cjs` — `process.execPath` points at the dynamic linker
  on Android, which breaks `child_process.fork()`; the script restores the real
  node binary.
- `scripts/patch-next.cjs` — Next's WASM loader wraps a bare package specifier
  in `pathToFileURL()`; the patch imports the package normally. Runs from
  `postinstall`, so it survives a fresh install.

Both are no-ops on a normal desktop setup, where the native SWC binary is used.
