/**
 * Transpiles TypeScript files to JavaScript RIGHT NEXT to the source (x.ts -> x.js),
 * file by file, no bundling - the output is loaded in the browser as native ES modules.
 *
 *   node scripts/transpile.ts            transpile once
 *   node scripts/transpile.ts --watch    transpile once and then on every change
 *   node scripts/transpile.ts --check    exit 1 when the committed files of the skill are missing or out of date (CI)
 *
 * Relative "./x.ts" imports are rewritten to "./x.js" (rewriteRelativeImportExtensions).
 *
 *   skills/popover-api/   x.js + x.d.ts, COMMITTED: the skill is installed straight from the repository
 *                         (npx skills add ...), its files have to be usable without any build step.
 *                         (skills/ is a symlink to ../skills)
 *   demo/, demo/vanilla/  x.js only, gitignored: glue of the native JS demo pages
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");

const watch = process.argv.includes("--watch");
const check = process.argv.includes("--check");

const skill = "skills/popover-api";

// directories with files for the browser (not recursive). --check: only what is committed
const dirs = check ? [skill] : [skill, "demo", "demo/vanilla"];

const isSource = (name: string) => name.endsWith(".ts") && !name.endsWith(".d.ts");

const header = (file: string) =>
  `// GENERATED from ${path.basename(file)} by popover/scripts/transpile.ts - do not edit, edit the .ts file\n`;

/** writes the file when its content changed. --check: only reports it. false = out of date */
function write(file: string, content: string): boolean {
  const target = path.join(root, file);
  if (fs.existsSync(target) && fs.readFileSync(target, "utf8") === content) {
    return true;
  }
  if (check) {
    console.error(`out of date: ${file}`);
    return false;
  }
  fs.writeFileSync(target, content);
  console.log(`generated: ${file}`);
  return true;
}

function run(file: string): boolean {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(root, file), "utf8"), {
    fileName: file,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      verbatimModuleSyntax: true,
      rewriteRelativeImportExtensions: true,
    },
  });
  return write(file.replace(/\.ts$/, ".js"), header(file) + outputText);
}

/** x.d.ts next to x.js of the skill: types for projects using the .js files */
function declarations(): boolean {
  const files = fs
    .readdirSync(path.join(root, skill))
    .filter(isSource)
    .map((name) => path.join(root, skill, name));

  const output = new Map<string, string>();

  const program = ts.createProgram(files, {
    declaration: true,
    emitDeclarationOnly: true,
    target: ts.ScriptTarget.ES2023,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowImportingTsExtensions: true,
    rewriteRelativeImportExtensions: true,
    lib: ["lib.es2023.d.ts", "lib.dom.d.ts"],
    strict: true,
    skipLibCheck: true,
  });

  const result = program.emit(undefined, (fileName, text) => {
    // the compiler gives the real path (../skills/...): name it as the source, through the symlink
    const file = path.join(skill, path.basename(fileName));
    output.set(file, header(file.replace(/\.d\.ts$/, ".ts")) + text);
  });

  const errors = [...ts.getPreEmitDiagnostics(program), ...result.diagnostics];
  if (errors.length > 0) {
    console.error(
      ts.formatDiagnostics(errors, {
        getCanonicalFileName: (f) => f,
        getCurrentDirectory: () => root,
        getNewLine: () => "\n",
      }),
    );
    process.exit(1);
  }

  return [...output].map(([file, content]) => write(file, content)).every(Boolean);
}

const sources = dirs.flatMap((dir) =>
  fs
    .readdirSync(path.join(root, dir))
    .filter(isSource)
    .map((name) => path.join(dir, name)),
);

const results = [...sources.map(run), declarations()];

if (results.includes(false)) {
  console.error(`\nrun: npm run transpile (in popover/) and commit the files of ${skill}`);
  process.exit(1);
}

if (watch) {
  console.log(`watching: ${dirs.join(", ")}`);
  for (const dir of dirs) {
    fs.watch(path.join(root, dir), (_event, name) => {
      if (name && isSource(name) && fs.existsSync(path.join(root, dir, name))) {
        try {
          run(path.join(dir, name));
          if (dir === skill) declarations();
        } catch (e) {
          console.error(String(e));
        }
      }
    });
  }
}
