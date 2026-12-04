/**
 * Transpiles TypeScript files to JavaScript RIGHT NEXT to the source (x.ts -> x.js),
 * file by file, no bundling - the output is loaded in the browser as native ES modules.
 *
 *   node scripts/transpile.ts            transpile once
 *   node scripts/transpile.ts --watch    transpile once and then on every change
 *
 * Relative "./x.ts" imports are rewritten to "./x.js" (rewriteRelativeImportExtensions).
 *
 *   lib/, lib/toast/         committed: the library is usable without any build step
 *   demo/, demo/vanilla/     gitignored: glue of the native JS demo pages
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");

const watch = process.argv.includes("--watch");

// directories with files for the browser (not recursive)
const dirs = ["lib", "lib/toast", "demo", "demo/vanilla"];

const isSource = (name: string) => name.endsWith(".ts") && !name.endsWith(".d.ts");

function run(file: string) {
  const target = path.join(root, file.replace(/\.ts$/, ".js"));
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(root, file), "utf8"), {
    fileName: file,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      verbatimModuleSyntax: true,
      rewriteRelativeImportExtensions: true,
    },
  });
  const code = `// GENERATED from ${path.basename(file)} by scripts/transpile.ts - do not edit, edit the .ts file\n${outputText}`;
  if (fs.existsSync(target) && fs.readFileSync(target, "utf8") === code) {
    return;
  }
  fs.writeFileSync(target, code);
  console.log(`transpiled: ${file} -> ${path.basename(target)}`);
}

for (const dir of dirs) {
  for (const name of fs.readdirSync(path.join(root, dir)).filter(isSource)) {
    run(path.join(dir, name));
  }
}

if (watch) {
  console.log(`watching: ${dirs.join(", ")}`);
  for (const dir of dirs) {
    fs.watch(path.join(root, dir), (_event, name) => {
      if (name && isSource(name) && fs.existsSync(path.join(root, dir, name))) {
        try {
          run(path.join(dir, name));
        } catch (e) {
          console.error(String(e));
        }
      }
    });
  }
}
