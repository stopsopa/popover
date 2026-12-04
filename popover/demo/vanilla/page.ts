import { demos, sourceUrl } from "../demos.ts";
import bindDrag from "../bindDrag.ts";
import interestPolyfill from "../interestPolyfill.ts";

/**
 * Renders a native JS demo page: <html data-demo="slug"> says which one.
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

const prev = demos[index - 1];
const next = demos[index + 1];

document.title = `${demo.title} (native JS)`;

const page = document.getElementById("page")!;

page.innerHTML = `
<nav class="nav">
  <h1>${index + 1}. ${demo.title}</h1>
  <span class="flavour">native JS</span>
  <a href="../../">up ..</a>
  <a href="../react/${demo.slug}.html">the same in React</a>
  <a href="${sourceUrl(`demo/vanilla/examples/${demo.slug}`)}" target="_blank">source</a>
  <span class="spacer"></span>
  ${prev ? `<a href="./${prev.slug}.html">&larr; ${index}. ${prev.title}</a>` : ""}
  ${next ? `<a href="./${next.slug}.html">${index + 2}. ${next.title} &rarr;</a>` : ""}
</nav>
<div class="intro">${demo.intro}</div>
`;

for (const example of demo.examples) {
  const section = document.createElement("section");
  section.className = "example";
  section.id = example.name;
  section.innerHTML = `
<h2></h2>
<div class="text">${example.text}</div>
<div class="columns">
  <div class="live"></div>
  ${example.code === false ? "" : `<ace-editor lang="html" readonly></ace-editor>`}
</div>`;
  section.querySelector("h2")!.textContent = example.title;
  page.append(section);

  const response = await fetch(`./examples/${demo.slug}/${example.name}.htm`);
  const html = (await response.text()).trim();

  const live = section.querySelector<HTMLElement>(".live")!;
  if (example.height) {
    live.style.minHeight = `${example.height}px`;
  }
  // unlike innerHTML, a fragment created this way runs the <script> tags of the example
  live.append(document.createRange().createContextualFragment(html));

  const editor = section.querySelector<HTMLElement & { value: string }>("ace-editor");
  if (editor) {
    editor.value = html;
  }

  bindDrag(live);
}
