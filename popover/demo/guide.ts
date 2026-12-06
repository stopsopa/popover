import { createQueryParams } from "../queryparams/core/queryParams.ts";
import { createLocationStore } from "../queryparams/core/locationStore.ts";

import vanillaTabs from "./tabs/vanilla-tabs.esm.js";

import { icon, preview } from "./animations/preview.ts";
import { demos, github } from "./demos.ts";
import { glossary, patterns, useCases } from "./useCases.ts";
import { guideConfig, pageConfig, PREVIEW_POS, SPEED } from "./urlState.ts";
import urlBar from "./vanilla/urlBar.ts";

/**
 * The guide page (../guide.html): tabs Glossary | UI components | Use cases, texts from ./useCases.ts.
 * In the url: the open tab (?t=1), the flavour the demo links open (?f=react), the animation playing in the
 * preview of "UI components" and its speed (?an=toast&sp=0.4).
 */
const store = createLocationStore(
  createQueryParams({ ...pageConfig, ...guideConfig }),
);

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** "slug" or "slug/name" -> title shown in the list of demos of a term */
function title(target: string) {
  const [slug, name] = target.split("/");
  const demo = demos.find((demo) => demo.slug === slug);
  const example = demo?.examples.find((example) => example.name === name);
  return escape(example ? example.title : demo ? demo.title : target);
}

/**
 * the two small skills of a UI component: the name in a read-only input (to copy it, selected on focus) and an
 * icon linking to its directory on GitHub (with its SKILL.md)
 */
const skills = (skill?: string) =>
  skill
    ? (["vanilla", "react"] as const)
        .map((tech) => {
          const name = `popover-${tech}-${skill}`;
          return `<div class="skill"><input type="text" readonly value="${name}" size="${name.length}" aria-label="name of the skill" data-testid="skill-name-${tech}-${skill}" /><a href="${github}/tree/main/_skills/${tech}/${name}" target="_blank" title="${name} on GitHub" aria-label="${name} on GitHub" data-testid="skill-${tech}-${skill}"></a></div>`;
        })
        .join("")
    : "-";

const tabs = ["Glossary", "UI components", "Use cases"];

const page = document.getElementById("page")!;

page.innerHTML = `
<div id="url-bar"></div>
<nav class="nav">
  <h1>Glossary, UI components, use cases</h1>
  <a href="./guide.html" class="gcp-css" data-testid="reset">reset</a>
  <a href="./" class="gcp-css secondary">up ..</a>
  <span class="spacer"></span>
  <div class="gcp-css guide-flavour">
    <span>demo links open:</span>
    <div class="radio-wrapper">
      <input type="radio" id="flavour-vanilla" name="flavour" value="vanilla" />
      <label for="flavour-vanilla">native JS</label>
    </div>
    <div class="radio-wrapper">
      <input type="radio" id="flavour-react" name="flavour" value="react" />
      <label for="flavour-react">React</label>
    </div>
  </div>
</nav>
<div data-vanilla-tabs id="tabs">
  <div data-buttons>${tabs.map((tab) => `<span>${tab}</span>`).join("")}</div>
  <div data-tabs>
    <div class="guide gcp-css">
      <p>
        Names of the native features (HTML, CSS, DOM) used by the demos and of the pieces of this project. MDN:
        the documentation, caniuse: which browsers support it, demo: where it is shown.
      </p>
      ${glossary
        .map(
          (group) => `
      <h2>${escape(group.title)}</h2>
      <table class="compare">
        <tbody>
          ${group.terms
            .map(
              (term) => `
          <tr>
            <td><strong>${escape(term.term)}</strong><br /><small>${escape(term.kind)}</small></td>
            <td>${escape(term.text)}</td>
            <td class="links">
              ${term.mdn ? `<a href="${term.mdn}" target="_blank">MDN</a>` : ""}
              ${term.source ? `<a href="${term.source}" target="_blank">GitHub</a>` : ""}
              ${term.caniuse ? `<a href="https://caniuse.com/${term.caniuse}" target="_blank">caniuse</a>` : ""}
              ${(term.demos || []).map((target) => `<a data-to="${target}">demo: ${title(target)}</a>`).join("")}
            </td>
          </tr>`,
            )
            .join("")}
        </tbody>
      </table>`,
        )
        .join("")}
    </div>
    <div class="guide gcp-css">
      <p>
        The names people use for UI components (in design systems, issue trackers, job ads) and which pieces of
        these demos build them. The last column: a small agent skill for that one component, one for plain HTML / JS
        and one for React (the big <code>popover</code> skill has all of them in one file). Press the icon next to a name to see what the component does (press it again to close), then arrow up / down to go through the rows.
      </p>
      <table class="compare">
        <thead>
          <tr><th>component</th><th>also called</th><th>what it is</th><th>built with</th><th>skill</th></tr>
        </thead>
        <tbody>
          ${patterns
            .map(
              (pattern) => `
          <tr>
            <td class="has-anim"><strong>${escape(pattern.name)}</strong>${icon(pattern.name)}</td>
            <td>${pattern.aka.map(escape).join(", ")}</td>
            <td>${pattern.text}</td>
            <td>${pattern.how}</td>
            <td class="skills">${skills(pattern.skill)}</td>
          </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <div class="guide gcp-css">
      <p>
        Imagined situations and how to solve them. A link opens the example on its tab, most of them with
        "Use it in your project" open: what to load and the minimal code.
      </p>
      ${useCases
        .map(
          (useCase, i) => `
      <section class="use-case">
        <h2>${i + 1}. ${escape(useCase.title)}</h2>
        <p><em>${useCase.situation}</em></p>
        <p>${useCase.solution}</p>
      </section>`,
        )
        .join("")}
    </div>
  </div>
</div>
`;

urlBar(page.querySelector<HTMLElement>("#url-bar")!);

// the popover playing the animation of the pressed icon (./animations/README.md), its state in the url
const renderPreview = preview({
  get: () => store.getParams(),
  set: (update) => store.setParams(update),
  speed: SPEED,
  home: PREVIEW_POS,
});

/** a[data-to="slug/name"] (+ data-use) -> url of that tab of the demo in the chosen flavour */
function links() {
  const { flavour } = store.getParams();
  page.querySelectorAll<HTMLAnchorElement>("a[data-to]").forEach((link) => {
    const [slug, name] = link.dataset.to!.split("/");
    const demo = demos.find((demo) => demo.slug === slug);
    const index = name
      ? (demo?.examples.findIndex((example) => example.name === name) ?? -1)
      : -1;
    const broken = !demo || (name !== undefined && index === -1);
    link.classList.toggle("broken", broken);
    if (broken) {
      link.removeAttribute("href");
      link.title = `no such demo: ${link.dataset.to}`;
      return;
    }
    const search = new URLSearchParams();
    if (index >= 0) search.set("t", String(index + 1)); // tab 0 is "About"
    if (link.hasAttribute("data-use")) search.set("c", "1"); // "Use it in your project"
    link.href = `./demo/${flavour}/${slug}.html${search.size ? `?${search}` : ""}`;
  });
}

const tabsElement = page.querySelector<HTMLElement>("#tabs")!;
const openTab = () => Math.min(store.getParams().tab, tabs.length - 1);
tabsElement
  .querySelector("[data-buttons]")!
  .children[openTab()].classList.add("active");

tabsElement.addEventListener("vanilla-tabs:change", (event) => {
  const { parent, index } = (
    event as CustomEvent<{ parent: Element; index: number }>
  ).detail;
  // the preview belongs to the tab "UI components": leaving the tab closes it
  if (parent === tabsElement) {
    store.setParams(index === 1 ? { tab: index } : { tab: index, anim: "" });
  }
});

// name of a skill: the whole text selected on focus / click, ready to copy
page.addEventListener("focusin", (event) => {
  const input = event.target as HTMLElement;
  if (input.matches("td.skills input")) (input as HTMLInputElement).select();
});

page.querySelector(".guide-flavour")!.addEventListener("change", (event) => {
  store.setParam(
    "flavour",
    (event.target as HTMLInputElement).value as "vanilla" | "react",
  );
});

function render() {
  page.querySelector<HTMLInputElement>(
    `#flavour-${store.getParams().flavour}`,
  )!.checked = true;
  vanillaTabs.activeByIndex(tabsElement, openTab());
  links();
  renderPreview();
}

vanillaTabs.autoenable();
store.subscribe(render);
render();
