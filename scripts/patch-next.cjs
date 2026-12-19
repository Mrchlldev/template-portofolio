// Compatibility patch for running Next.js on Android.
//
// 1. Next's WASM fallback loader wraps a bare package specifier in
//    pathToFileURL(), which turns "@next/swc-wasm-nodejs" into a nonexistent
//    file URL. Import the bare specifier instead when no explicit path is given.
//
// This script is idempotent and runs from `postinstall`, so a fresh
// `npm install` keeps the patch.

const fs = require("fs");
const path = require("path");

const target = path.join(
  __dirname,
  "..",
  "node_modules",
  "next",
  "dist",
  "build",
  "swc",
  "index.js",
);

const from =
  "const importedRawBindings = await import((0, _url.pathToFileURL)(pkgPath).toString());";
const to =
  "const importedRawBindings = await import(importPath ? (0, _url.pathToFileURL)(pkgPath).toString() : pkg);";

if (!fs.existsSync(target)) {
  console.warn("[patch-next] next is not installed yet, skipping");
  process.exit(0);
}

const source = fs.readFileSync(target, "utf8");

if (source.includes(to)) {
  console.log("[patch-next] wasm loader already patched");
} else if (source.includes(from)) {
  fs.writeFileSync(target, source.replace(from, to));
  console.log("[patch-next] patched Next wasm loader for Android");
} else {
  console.warn("[patch-next] pattern not found; Next version may have changed");
}
