/**
 * Runs after "vite build". Copies to dist/ what Vite does not build, AS IT IS and at the same
 * relative paths as in the repository, so relative urls work the same locally and on GitHub Pages:
 *
 *   skills/popover-api/   the skill: SKILL.md, popover.css, popover.js, toast.js, toast.css (+ .ts, .d.ts)
 *   demo/vanilla/    raw html pages, their example fragments (.htm) and transpiled .js
 *   demo/*.js|css    registry of the demos and helpers shared by the vanilla pages
 *   demo/drag/       drag.js
 *   queryparams/     url state library (https://github.com/stopsopa/queryParams), its .js files
 *   demo/tabs/       vanilla-tabs (https://github.com/stopsopa/tabs)
 *   gcp-css.css      look of the frame of the pages (navigation, texts)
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

copy("skills/popover-api");
copy("gcp-css.css");
copy("queryparams", web);
copy("demo/tabs", web);
copy("demo/vanilla", web);
copy("demo/drag", web);
copy("demo", web, false);
