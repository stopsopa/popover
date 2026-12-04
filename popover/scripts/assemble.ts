/**
 * Runs after "vite build". Copies to dist/ what Vite does not build, AS IT IS and at the same
 * relative paths as in the repository, so relative urls work the same locally and on GitHub Pages:
 *
 *   lib/             the library: popover.css, popover.js, toast/ (+ the .ts sources)
 *   demo/vanilla/    raw html pages, their example fragments (.htm) and transpiled .js
 *   demo/*.js|css    registry of the demos and helpers shared by the vanilla pages
 *   demo/drag/       drag.js
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");

function copy(relative: string, filter: (name: string) => boolean = () => true, recursive = true) {
  fs.cpSync(path.join(root, relative), path.join(dist, relative), {
    recursive: true,
    filter: (src) => {
      if (fs.statSync(src).isDirectory()) {
        return recursive || src === path.join(root, relative);
      }
      return filter(path.basename(src));
    },
  });
  console.log(`copied: ${relative}`);
}

const web = (name: string) => /\.(html?|js|css)$/.test(name);

copy("lib");
copy("demo/vanilla", web);
copy("demo/drag", web);
copy("demo", web, false);
