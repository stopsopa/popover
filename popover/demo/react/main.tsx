import { StrictMode } from "react";
import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";

import { demos } from "../demos.ts";
import Page from "./Page.tsx";

// toasts of every page (demo: toast.html): the provider once, around everything, defaults of all toasts as props
import "../../skills/popover-api/toast.css";
import { ToasterContextProvider } from "../../skills/popover-api/ToasterContextProvider.tsx";

/**
 * One entry for all React demo pages: <html data-demo="slug"> says which one.
 * Every example is loaded twice: as a component and as text (?raw) - what you read is what runs.
 * Its <name>.use.tsx only as text.
 */
const components = import.meta.glob<{ default: ComponentType }>([
  "./examples/*/*.tsx",
  "!./examples/*/*.use.tsx",
]);
const sources = import.meta.glob<string>(
  ["./examples/*/*.tsx", "!./examples/*/*.use.tsx"],
  {
    query: "?raw",
    import: "default",
  },
);
// "Use it in your project": text only, never run (its imports are the paths of a project)
const uses = import.meta.glob<string>("./examples/*/*.use.tsx", {
  query: "?raw",
  import: "default",
});

const slug = document.documentElement.dataset.demo;
const demo = demos.find((demo) => demo.slug === slug);

if (!demo) {
  throw new Error(`main.tsx: unknown demo "${slug}"`);
}

document.title = `${demo.title} (React)`;

const examples = await Promise.all(
  demo.examples.map(async (example) => {
    const file = `./examples/${demo.slug}/${example.name}.tsx`;
    return {
      Component: (await components[file]()).default,
      source: await sources[file](),
      use:
        example.code === false
          ? ""
          : await uses[file.replace(/\.tsx$/, ".use.tsx")](),
      variant: example.variant
        ? await (async () => {
            const variant = file.replace(
              /\.tsx$/,
              `.${example.variant!.name}.tsx`,
            );
            return {
              Component: (await components[variant]()).default,
              source: await sources[variant](),
            };
          })()
        : undefined,
    };
  }),
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToasterContextProvider position="top-right" theme="light">
      <Page demo={demo} examples={examples} />
    </ToasterContextProvider>
  </StrictMode>,
);
