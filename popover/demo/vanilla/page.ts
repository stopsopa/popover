import { createQueryParams } from "../../queryparams/core/queryParams.ts";
import { createLocationStore, onLocationChange } from "../../queryparams/core/locationStore.ts";

import vanillaTabs from "../tabs/vanilla-tabs.esm.js";

import { demos, explanation, sourceUrl } from "../demos.ts";
import { codeConfig, codeKey, pageConfig } from "../urlState.ts";
import bindDrag from "../bindDrag.ts";
import interestPolyfill from "../interestPolyfill.ts";
import urlBar from "./urlBar.ts";

/**
 * Renders a native JS demo page: <html data-demo="slug"> says which one.
 *
 * The page is a row of tabs: "About" + one tab per example. The open tab is kept in the url (?t=2).
 *
 * Every example is a plain html file (./examples/<slug>/<name>.htm). It is fetched, injected into
 * the page exactly as it is (its <link>, <style> and <script> work) and the same text is shown in
 * the editor next to it: what you read is what runs.
 */
const slug = document.documentElement.dataset.demo;
const index = demos.findIndex((demo) => demo.slug === slug);
const demo = demos[index];

if (!demo) {
  throw new Error(`page.ts: unknown demo "${slug}"`);
}

interestPolyfill();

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
  <h1>${index + 1}. ${demo.title}</h1>
  <span class="flavour">native JS</span>
  <!-- the page without its query string: every state kept in the url back to its default -->
  <a href="./${demo.slug}.html" class="gcp-css" data-testid="reset">reset</a>
  <a href="../../" class="gcp-css secondary">up ..</a>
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

const sections = demo.examples.map((example, i) => {
  const button = document.createElement("span");
  button.textContent = `${i + 1}. ${example.title}`;
  buttons.append(button);

  const section = document.createElement("section");
  section.className = "example";
  section.id = example.name;
  section.innerHTML = `
<div class="text gcp-css">${explanation(example)}</div>
<div class="columns">
  <div class="live"></div>
  ${example.code === false ? "" : `<div class="code"><div class="cue"></div><ace-editor lang="html"></ace-editor></div>`}
</div>`;
  const panel = document.createElement("div");
  panel.append(section);
  panels.append(panel);
  return section;
});

// the tab from the url is open from the start
buttons.children[openTab()].classList.add("active");

tabs.addEventListener("vanilla-tabs:change", (event) => {
  const { parent, tab, index } = (event as CustomEvent<{ parent: Element; tab: Element; index: number }>).detail;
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
store.subscribe(() => vanillaTabs.activeByIndex(tabs, openTab()));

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

for (const [i, example] of demo.examples.entries()) {
  const section = sections[i];

  const response = await fetch(`./examples/${demo.slug}/${example.name}.htm`);
  const html = (await response.text()).trim();

  const area = section.querySelector<HTMLElement>(".live")!;
  if (example.height) {
    area.style.minHeight = `${example.height}px`;
  }

  const codeStore = createLocationStore(codeParams, i + 1);

  /** what the editor shows: the edited version from the url, or the file */
  const current = () => codeStore.getParams().html || html;

  const live = isLive(html);

  // a live example is rendered from the editor, the other ones always run the file
  render(area, live ? current() : html);

  const editor = section.querySelector<HTMLElement & { value: string }>(":scope > .columns > .code > ace-editor");
  if (editor) {
    const code = editor.parentElement!;
    const cue = code.querySelector(".cue")!;
    cue.innerHTML = `<span></span><button type="button" hidden>reset the code</button>`;
    const reset = cue.querySelector("button")!;
    cue.querySelector("span")!.textContent = live
      ? "live: edit the code, the example on the left follows"
      : "not live: this example has JavaScript, edits are not run";
    code.classList.toggle("code-live", live);

    let timer: ReturnType<typeof setTimeout>;

    function show(rerender: boolean) {
      const text = current();
      reset.hidden = text === html;
      editor!.value = text; // does nothing when it is what the editor already has
      if (live && rerender) {
        clearTimeout(timer);
        timer = setTimeout(() => render(area, text), 300);
      }
    }

    show(false);

    // editor -> url. "input" fires only for edits made by the user. null: back to the file, key removed
    editor.addEventListener("input", () => {
      codeStore.setParam("html", editor.value === html ? null : editor.value);
    });

    reset.addEventListener("click", () => codeStore.setParam("html", null));

    // url -> editor and example
    codeStore.subscribe(() => show(true));
  }
}
