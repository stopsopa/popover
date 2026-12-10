import { createQueryParams } from "../../queryparams/core/queryParams.ts";
import {
  createLocationStore,
  onLocationChange,
} from "../../queryparams/core/locationStore.ts";
import type { LocationStore } from "../../queryparams/core/locationStore.ts";

import vanillaTabs from "../tabs/vanilla-tabs.esm.js";

import { demos, explanation, github, sourceUrl } from "../demos.ts";
import {
  codeConfig,
  codeKey,
  knobsConfig,
  pageConfig,
  variantConfig,
} from "../urlState.ts";
import {
  applyKnobs,
  encodeKnobs,
  knobId,
  knobLabel,
  knobValues,
  KNOB_DEFAULT_NOTE,
} from "../knobs.ts";
import type { Knob } from "../knobs.ts";
import bindDrag from "../bindDrag.ts";
import urlBar from "./urlBar.ts";
import { techIcons, techNames } from "../techIcons.ts";

/**
 * Renders a native JS demo page: <html data-demo="slug"> says which one.
 *
 * The page is a row of tabs: "About" + one tab per example. The open tab is kept in the url (?t=2).
 *
 * Every example is a plain html file (./examples/<slug>/<name>.htm). It is fetched, injected into
 * the page exactly as it is (its <link>, <style> and <script> work) and the same text is shown in
 * the editor next to it: what you read is what runs.
 *
 * The editor has a sibling in the next sub-tab, "Use it in your project": ./examples/<slug>/<name>.use.htm, the
 * minimal version to copy, with the paths of a project (not run here). The open sub-tab is in the url (?c=1).
 */
const slug = document.documentElement.dataset.demo;
const index = demos.findIndex((demo) => demo.slug === slug);
const demo = demos[index];

if (!demo) {
  throw new Error(`page.ts: unknown demo "${slug}"`);
}

// lz-string is loaded in the html of the page from cdn as a global
declare const LZString: typeof import("lz-string");

const store = createLocationStore(createQueryParams(pageConfig));

// content of the editors, compressed: ?h2=...
const codeParams = createQueryParams(codeConfig(LZString), codeKey);

/** tab from the url, limited to the tabs which exist: 0 is "About", then the examples */
const openTab = () => Math.min(store.getParams().tab, demo.examples.length);

const prev = demos[index - 1];
const next = demos[index + 1];

document.title = `${demo.title} (native JS)`;

const page = document.getElementById("page")!;

page.innerHTML = `
<div id="url-bar"></div>
<nav class="nav">
  <span class="tech-icon" role="img" title="${techNames.vanilla}" aria-label="${techNames.vanilla}" data-testid="tech-icon">${techIcons.vanilla}</span>
  <h1>${index + 1}. ${demo.title}</h1>
  <span class="flavour">native JS</span>
  <!-- the page without its query string: every state kept in the url back to its default -->
  <a href="./${demo.slug}.html" class="gcp-css" data-testid="reset">reset</a>
  <a href="../../" class="gcp-css secondary">up ..</a>
  <a href="../../guide.html" class="gcp-css secondary" data-testid="guide">guide</a>
  <a class="gcp-css secondary" id="other-flavour">the same in React</a>
  <a href="${sourceUrl(`demo/vanilla/examples/${demo.slug}`)}" class="gcp-css secondary" target="_blank">source</a>
  <span class="spacer"></span>
  ${prev ? `<a href="./${prev.slug}.html" class="gcp-css secondary">&larr; ${index}. ${prev.title}</a>` : ""}
  ${next ? `<a href="./${next.slug}.html" class="gcp-css secondary">${index + 2}. ${next.title} &rarr;</a>` : ""}
</nav>
<div data-vanilla-tabs id="tabs">
  <div data-buttons><span>About</span></div>
  <div data-tabs><div><div class="intro gcp-css">${demo.intro}</div></div></div>
</div>
`;

urlBar(page.querySelector<HTMLElement>("#url-bar")!);

const tabs = page.querySelector<HTMLElement>("#tabs")!;
const buttons = tabs.querySelector("[data-buttons]")!;
const panels = tabs.querySelector("[data-tabs]")!;

// the link to the other flavour carries the whole state: the other page opens exactly the same
const otherFlavour = page.querySelector<HTMLAnchorElement>("#other-flavour")!;
const linkOtherFlavour = () => {
  otherFlavour.href = `../react/${demo.slug}.html${window.location.search}`;
};
onLocationChange(linkOtherFlavour);
linkOtherFlavour();

/** Example.press: the knobs as plain buttons, shown in the place of the example */
function pressHtml(n: number, knobs: Knob[]) {
  return `<div class="knobs press">${knobs
    .map(
      (knob) =>
        `<div class="knob"><span class="knob-label">${knob.label ?? knob.name}</span>${knob.values
          .map(
            (value) =>
              `<button type="button" name="knob-${n}-${knob.name}" id="${knobId(n, knob.name, value)}" value="${value}">${knobLabel(knob, value)}</button>`,
          )
          .join("")}${knob.omitDefault ? `<small class="knob-note">${KNOB_DEFAULT_NOTE}</small>` : ""}</div>`,
    )
    .join("")}</div>`;
}

/** radios of the knobs of an example (gcp-css), the same markup as react/Page.tsx renders */
function knobsHtml(n: number, knobs: Knob[]) {
  return `<div class="gcp-css knobs">${knobs
    .map(
      (knob) =>
        `<div class="knob"><span class="knob-label">${knob.label ?? knob.name}</span>${knob.values
          .map(
            (value) =>
              `<div class="radio-wrapper"><input type="radio" name="knob-${n}-${knob.name}" id="${knobId(n, knob.name, value)}" value="${value}" /><label for="${knobId(n, knob.name, value)}">${knobLabel(knob, value)}</label></div>`,
          )
          .join("")}${knob.omitDefault ? `<small class="knob-note">${KNOB_DEFAULT_NOTE}</small>` : ""}</div>`,
    )
    .join("")}</div>`;
}

const sections = demo.examples.map((example, i) => {
  const button = document.createElement("span");
  button.textContent = `${i + 1}. ${example.title}`;
  buttons.append(button);

  const section = document.createElement("section");
  section.className = "example";
  section.id = example.name;
  section.innerHTML = `
<div class="text gcp-css">${explanation(example)}</div>
${
  example.variant
    ? `<div class="gcp-css variant checkbox-wrapper">
  <input type="checkbox" id="variant-${i + 1}" />
  <label for="variant-${i + 1}">${example.variant.label}</label>
</div>`
    : ""
}
${example.knobs && !example.press ? knobsHtml(i + 1, example.knobs) : ""}
<div class="columns">
  ${
    example.knobs && example.press
      ? `<div class="live">${pressHtml(i + 1, example.knobs)}<div class="run"></div></div>`
      : `<div class="live"></div>`
  }
  ${
    example.code === false
      ? ""
      : `<div data-vanilla-tabs class="code-tabs">
    <div data-buttons><span>Code of this demo</span><span>Use it in your project</span></div>
    <div data-tabs>
      <div><div class="code" data-code="demo"><div class="cue"></div><ace-editor lang="html"></ace-editor></div></div>
      <div><div class="code" data-code="use"><div class="cue"></div><ace-editor lang="html"></ace-editor></div></div>
    </div>
  </div>`
  }
</div>`;
  const panel = document.createElement("div");
  panel.append(section);
  panels.append(panel);
  return section;
});

// the tab from the url is open from the start, the same for the sub-tabs of the code
buttons.children[openTab()].classList.add("active");
const codeTabs = () => tabs.querySelectorAll<HTMLElement>(".code-tabs");
codeTabs().forEach((element) => {
  element
    .querySelector("[data-buttons]")!
    .children[store.getParams().code].classList.add("active");
});

tabs.addEventListener("vanilla-tabs:change", (event) => {
  const { parent, tab, index } = (
    event as CustomEvent<{ parent: Element; tab: Element; index: number }>
  ).detail;
  if (parent.matches(".code-tabs")) {
    store.setParam("code", index); // every example shows the same sub-tab
    return;
  }
  if (parent !== tabs) return;
  // a popover is rendered in the top layer: it would stay on the screen after its tab is hidden
  tabs.querySelectorAll<HTMLElement>(":popover-open").forEach((popover) => {
    if (!tab.contains(popover)) popover.hidePopover();
  });
  // user opened a tab -> url
  store.setParam("tab", index);
});

vanillaTabs.autoenable();

// url -> tab (back / forward of the browser)
store.subscribe(() => {
  vanillaTabs.activeByIndex(tabs, openTab());
  codeTabs().forEach((element) =>
    vanillaTabs.activeByIndex(element, store.getParams().code),
  );
});

/**
 * An example is "live" when it is purely declarative: html + css, no code of its own. The only
 * script allowed is the loader of the library (<script src>), which binds itself once per page, so
 * injecting it again is harmless. For such example the editor is the source of truth: every edit
 * replaces the rendered example with the new html.
 *
 * Examples with an inline <script> are not live: running their code again on every keystroke would
 * bind their listeners (document, timers ...) many times. They are still editable, nothing happens.
 */
const isLive = (html: string) => !/<script(?![^>]*\bsrc=)/i.test(html);

function render(live: HTMLElement, html: string) {
  // unlike innerHTML, a fragment created this way runs the <script> tags of the example.
  // replaceChildren: open popovers and listeners of the previous version go away with its elements
  live.replaceChildren(document.createRange().createContextualFragment(html));
  bindDrag(live);
}

type CodeStore = LocationStore<{
  html: string;
  tsx: string;
  useHtml: string;
  useTsx: string;
}>;

/**
 * One editor (.code: cue + <ace-editor>) <-> its param in the url. The param is empty when the code is not
 * edited: the original is shown. change: called (debounced) with the new code after an edit, back or forward
 */
function bindEditor(
  code: HTMLElement,
  codeStore: CodeStore,
  param: "html" | "useHtml",
  /** the file (it can change: a variant of the example) */
  original: () => string,
  {
    live,
    cue,
    change,
  }: { live: boolean; cue: string; change?: (text: string) => void },
) {
  const editor = code.querySelector<HTMLElement & { value: string }>(
    ":scope > ace-editor",
  )!;
  const cueElement = code.querySelector(".cue")!;
  cueElement.innerHTML = `<span>${cue}</span><button type="button" hidden>reset the code</button>`;
  const reset = cueElement.querySelector("button")!;
  code.classList.toggle("code-live", live);

  const current = () => codeStore.getParams()[param] || original();

  let timer: ReturnType<typeof setTimeout>;

  function show(rerender: boolean) {
    const text = current();
    reset.hidden = text === original();
    editor.value = text; // does nothing when it is what the editor already has
    if (change && rerender) {
      clearTimeout(timer);
      timer = setTimeout(() => change(text), 300);
    }
  }

  show(false);

  // editor -> url. "input" fires only for edits made by the user. null: back to the original, key removed
  editor.addEventListener("input", () => {
    codeStore.setParam(
      param,
      editor.value === original() ? null : editor.value,
    );
  });

  reset.addEventListener("click", () => codeStore.setParam(param, null));

  // url -> editor (and example)
  codeStore.subscribe(() => show(true));

  // the original changed (variant): the editor and the example follow
  return () => show(true);
}

for (const [i, example] of demo.examples.entries()) {
  const section = sections[i];

  const load = async (file: string) =>
    (await (await fetch(`./examples/${demo.slug}/${file}.htm`)).text()).trim();

  const files = [await load(example.name)];
  if (example.variant) {
    files.push(await load(`${example.name}.${example.variant.name}`));
  }

  // the checkbox above the example: its variant on / off, kept in the url (?s2=1)
  const variantStore = createLocationStore(
    createQueryParams(variantConfig, codeKey),
    i + 1,
  );

  // the radios above the example: values written into its code, kept in the url (?k2=left,3000)
  const knobStore = createLocationStore(
    createQueryParams(knobsConfig, codeKey),
    i + 1,
  );
  const knobs = () =>
    knobValues(example.knobs || [], knobStore.getParams().knobs);

  /** the file: the example or its variant, with the values of the knobs written in */
  const original = () =>
    applyKnobs(
      files[example.variant && variantStore.getParams().variant ? 1 : 0],
      knobs(),
      example.knobs,
    );
  const html = files[0];

  // Example.press: the buttons stay, the snippet is run next to them
  const area = section.querySelector<HTMLElement>(
    example.press ? ".live > .run" : ".live",
  )!;
  if (example.height) {
    area.style.minHeight = `${example.height}px`;
  }

  const codeStore = createLocationStore(codeParams, i + 1);

  /** what the editor shows: the edited version from the url, or the file */
  const current = () => codeStore.getParams().html || original();

  const live = isLive(html);

  // a live example is rendered from the editor, the other ones always run the file
  // Example.press: nothing runs before a button is pressed
  if (!example.press) render(area, live ? current() : original());

  const demoCode = section.querySelector<HTMLElement>(
    ":scope > .columns > .code-tabs [data-code='demo']",
  );
  if (demoCode) {
    const refresh = bindEditor(demoCode, codeStore, "html", original, {
      live,
      cue: example.press
        ? "the whole code of the button pressed on the left, nothing more is needed"
        : live
        ? "live: edit the code, the example on the left follows"
        : "not live: this example has JavaScript, edits are not run",
      // a live example follows the editor
      change: live ? (text) => render(area, text) : undefined,
    });

    const checkbox = section.querySelector<HTMLInputElement>(
      ":scope > .variant input",
    );
    if (checkbox) {
      const sync = () => (checkbox.checked = variantStore.getParams().variant);
      sync();
      // checkbox -> url. Edits of the code belong to the other variant: dropped
      checkbox.addEventListener("change", () => {
        codeStore.setParam("html", null);
        variantStore.setParam("variant", checkbox.checked);
      });
      // url -> checkbox, editor, example (also back / forward)
      variantStore.subscribe(() => {
        sync();
        refresh(); // a live example is rendered by the editor
        if (!live) render(area, original());
      });
    }

    if (example.knobs) {
      const box = section.querySelector<HTMLElement>(".knobs")!;
      // radios, or buttons of Example.press
      const controls = [
        ...box.querySelectorAll<HTMLInputElement | HTMLButtonElement>(
          "input, button",
        ),
      ];
      const sync = () => {
        const values = knobs();
        for (const control of controls) {
          const chosen =
            String(values[control.name.replace(`knob-${i + 1}-`, "")]) ===
            control.value;
          if (control instanceof HTMLInputElement) control.checked = chosen;
          else control.setAttribute("aria-pressed", String(chosen));
        }
      };
      sync();
      // control -> url. Edits of the code were made for other values: dropped
      const choose = (control: HTMLInputElement | HTMLButtonElement) => {
        const name = control.name.replace(`knob-${i + 1}-`, "");
        const knob = example.knobs!.find((k) => k.name === name)!;
        const value = knob.values.find((v) => String(v) === control.value)!;
        codeStore.setParam("html", null);
        knobStore.setParam(
          "knobs",
          encodeKnobs(example.knobs!, { ...knobs(), [name]: value }),
        );
      };
      if (example.press) {
        // every press runs the code shown, also of the button pressed already
        box.addEventListener("click", (e) => {
          const button = (e.target as Element).closest("button");
          if (!button) return;
          choose(button);
          sync();
          refresh();
          render(area, original());
        });
      } else {
        box.addEventListener("change", (e) =>
          choose(e.target as HTMLInputElement),
        );
      }
      // url -> controls, editor, example (also back / forward, which do not press anything)
      knobStore.subscribe(() => {
        sync();
        refresh();
        if (!live && !example.press) render(area, original());
      });
    }

    const use = await fetch(`./examples/${demo.slug}/${example.name}.use.htm`);
    const useCode = section.querySelector<HTMLElement>(
      ":scope > .columns > .code-tabs [data-code='use']",
    )!;
    const useHtml = (await use.text()).trim();
    bindEditor(useCode, codeStore, "useHtml", () => useHtml, {
      live: false,
      cue: `not run here: the minimal version for your page. Copy the files it loads from the
        <a href="${github}/tree/main/popover/skills/popover" target="_blank">popover skill</a> to ./popover/`,
    });
  }
}
